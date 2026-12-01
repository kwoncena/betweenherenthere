/**
 * REFLECTION CANVAS — the convex mirror, simulated.
 *
 * Analogy: the left circle is the hologram (the "here"); the right circle is the
 * convex mirror across the corner (the "there"). You are the observer standing
 * on the floor line. Move left or right and the mirror's version of the image
 * slides, shrinks and bends — the original stays almost still.
 *
 * The mirror is drawn with a small WebGL shader (a fisheye/barrel distortion,
 * flipped like a real reflection, with a little colour fringing at the edges).
 * If WebGL isn't available, it falls back to a simple flipped, scaled image.
 */
import { useEffect, useRef, useState } from 'react';
import { media } from '../../content/media';
import { clamp01, elementProgress, lerp, useScrollFrame } from '../../engine/ScrollEngine';
import { experience } from '../../engine/store';
import './ReflectionCanvas.css';

const SOURCES = [
  { id: 'burst', src: media('reflection/source-burst.jpg'), label: 'IMG_4697' },
  { id: 'rose', src: media('reflection/source-rose.jpg'), label: 'IMG_4707' },
  { id: 'star', src: media('reflection/source-star.jpg'), label: 'IMG_4679' },
];

const VERT = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() { v_uv = a_pos * 0.5 + 0.5; gl_Position = vec4(a_pos, 0.0, 1.0); }`;

const FRAG = `
precision mediump float;
varying vec2 v_uv;
uniform sampler2D u_tex;
uniform float u_observer;   // -1 (left) .. 1 (right)
uniform float u_distance;   // 0 (near) .. 1 (far)
uniform float u_time;

vec3 room(vec2 p) {
  // The dim blue room around the reflected image.
  float glow = exp(-dot(p, p) * 1.6);
  return mix(vec3(0.02, 0.03, 0.07), vec3(0.06, 0.12, 0.32), glow * 0.7);
}

vec3 sampleImage(vec2 q) {
  vec2 uv = clamp(q * 0.5 + 0.5, 0.0, 1.0);
  vec3 img = texture2D(u_tex, vec2(uv.x, 1.0 - uv.y)).rgb;
  // The photo is a circle of light: fade it softly into the room so no square edge shows.
  float inside = smoothstep(1.0, 0.78, length(q));
  return mix(room(q * 0.6), img, inside);
}

void main() {
  vec2 p = v_uv * 2.0 - 1.0;            // -1..1 inside the square
  float r = length(p);
  if (r > 1.0) { gl_FragColor = vec4(0.0); return; }

  // Convex mirror: everything is pushed outward toward the edge (barrel distortion)
  // and the image is smaller the further away you stand.
  float k = 0.55 + 0.25 * u_distance;
  float zoom = 1.35 + 0.9 * u_distance;
  vec2 offset = vec2(u_observer * 1.1, -0.05 + 0.04 * sin(u_time * 0.4));
  vec2 base = vec2(-p.x, p.y);          // mirrors flip left and right

  vec3 col;
  float fr = 0.018 * r * r;             // colour fringing grows toward the rim
  col.r = sampleImage((base * (1.0 + k * r * r) * zoom) * (1.0 + fr) + offset).r;
  col.g = sampleImage((base * (1.0 + k * r * r) * zoom) + offset).g;
  col.b = sampleImage((base * (1.0 + k * r * r) * zoom) * (1.0 - fr) + offset).b;

  // Slight cool tint and darker edges, like the curved glass in the room.
  col *= vec3(0.86, 0.92, 1.08);
  col *= smoothstep(1.02, 0.55, r) * 0.85 + 0.15;
  // A thin highlight sweeping along the glass as you move.
  float sheen = smoothstep(0.08, 0.0, abs(p.x * 0.6 + p.y * 0.8 - u_observer * 0.5 - 0.35)) * 0.12;
  col += sheen * (1.0 - r * 0.6);
  // Edge rim
  col += vec3(0.25, 0.35, 0.6) * smoothstep(0.93, 1.0, r) * 0.6;

  gl_FragColor = vec4(col, 1.0);
}`;

/** Plain words for where the visitor is standing and what the mirror is doing about it. */
function describe(x: number, d: number): string {
  const side = x < -0.33 ? 'left of centre' : x > 0.33 ? 'right of centre' : 'centred';
  const depth = d < 0.33 ? 'close to the wall' : d > 0.66 ? 'far back' : 'mid-room';
  const mirror = Math.abs(x) > 0.33
    ? 'slides and bends away from you'
    : d < 0.33 ? 'swells toward the rim' : d > 0.66 ? 'shrinks into the glass' : 'almost settles';
  return `You are ${side}, ${depth}. Here, the image is unchanged. There, the reflection ${mirror}.`;
}

type ReflectionCanvasProps = {
  instruction: string;
  instructionTouch: string;
  hereLabel: string;
  thereLabel: string;
  observerLabel: string;
};

export function ReflectionCanvas({ instruction, instructionTouch, hereLabel, thereLabel, observerLabel }: ReflectionCanvasProps) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [sourceIdx, setSourceIdx] = useState(0);
  const [webgl, setWebgl] = useState(true);
  const target = useRef({ x: 0, d: 0.35, touched: false });
  const current = useRef({ x: 0, d: 0.35 });
  const gl = useRef<{ ctx: WebGLRenderingContext; uObs: WebGLUniformLocation | null; uDist: WebGLUniformLocation | null; uTime: WebGLUniformLocation | null; tex: WebGLTexture | null } | null>(null);
  const observer = useRef<HTMLDivElement>(null);
  const sourceImg = useRef<HTMLImageElement>(null);
  const lineA = useRef<SVGLineElement>(null);
  const lineB = useRef<SVGLineElement>(null);
  const readout = useRef<HTMLParagraphElement>(null);
  const lastReadout = useRef('');

  // Set up WebGL once.
  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const ctx = c.getContext('webgl', { premultipliedAlpha: false, antialias: true });
    if (!ctx) {
      setWebgl(false);
      return;
    }
    const compile = (type: number, src: string) => {
      const s = ctx.createShader(type)!;
      ctx.shaderSource(s, src);
      ctx.compileShader(s);
      return s;
    };
    const prog = ctx.createProgram()!;
    ctx.attachShader(prog, compile(ctx.VERTEX_SHADER, VERT));
    ctx.attachShader(prog, compile(ctx.FRAGMENT_SHADER, FRAG));
    ctx.linkProgram(prog);
    if (!ctx.getProgramParameter(prog, ctx.LINK_STATUS)) {
      setWebgl(false);
      return;
    }
    ctx.useProgram(prog);
    const buf = ctx.createBuffer();
    ctx.bindBuffer(ctx.ARRAY_BUFFER, buf);
    ctx.bufferData(ctx.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), ctx.STATIC_DRAW);
    const loc = ctx.getAttribLocation(prog, 'a_pos');
    ctx.enableVertexAttribArray(loc);
    ctx.vertexAttribPointer(loc, 2, ctx.FLOAT, false, 0, 0);
    const tex = ctx.createTexture();
    ctx.bindTexture(ctx.TEXTURE_2D, tex);
    ctx.texParameteri(ctx.TEXTURE_2D, ctx.TEXTURE_WRAP_S, ctx.CLAMP_TO_EDGE);
    ctx.texParameteri(ctx.TEXTURE_2D, ctx.TEXTURE_WRAP_T, ctx.CLAMP_TO_EDGE);
    ctx.texParameteri(ctx.TEXTURE_2D, ctx.TEXTURE_MIN_FILTER, ctx.LINEAR);
    gl.current = {
      ctx,
      tex,
      uObs: ctx.getUniformLocation(prog, 'u_observer'),
      uDist: ctx.getUniformLocation(prog, 'u_distance'),
      uTime: ctx.getUniformLocation(prog, 'u_time'),
    };
    const resize = () => {
      const r = c.getBoundingClientRect();
      c.width = Math.round(r.width * Math.min(2, devicePixelRatio));
      c.height = Math.round(r.height * Math.min(2, devicePixelRatio));
      ctx.viewport(0, 0, c.width, c.height);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(c);
    return () => ro.disconnect();
  }, []);

  // Load the chosen source photograph into the mirror.
  useEffect(() => {
    const g = gl.current;
    if (!g) return;
    const img = new Image();
    img.onload = () => {
      g.ctx.bindTexture(g.ctx.TEXTURE_2D, g.tex);
      g.ctx.texImage2D(g.ctx.TEXTURE_2D, 0, g.ctx.RGB, g.ctx.RGB, g.ctx.UNSIGNED_BYTE, img);
    };
    img.src = SOURCES[sourceIdx].src;
  }, [sourceIdx, webgl]);

  // Pointer / touch → observer position.
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const move = (clientX: number, clientY: number) => {
      const r = el.getBoundingClientRect();
      target.current.x = clamp01((clientX - r.left) / r.width) * 2 - 1;
      target.current.d = clamp01((clientY - r.top) / r.height);
      target.current.touched = true;
    };
    const onPointer = (e: PointerEvent) => move(e.clientX, e.clientY);
    el.addEventListener('pointermove', onPointer);
    el.addEventListener('pointerdown', onPointer);
    return () => {
      el.removeEventListener('pointermove', onPointer);
      el.removeEventListener('pointerdown', onPointer);
    };
  }, []);

  useScrollFrame((f) => {
    const el = wrap.current;
    if (!el) return;
    const reduced = experience.get().reducedMotion;
    // Without a pointer (e.g. on a phone that's just scrolling), scroll moves the observer.
    if (!target.current.touched) target.current.x = (elementProgress(el) - 0.5) * 1.6;
    const ease = reduced ? 1 : 0.08;
    current.current.x = lerp(current.current.x, target.current.x, ease);
    current.current.d = lerp(current.current.d, target.current.d, ease);
    const { x, d } = current.current;

    if (observer.current) observer.current.style.left = `${50 + x * 40}%`;
    if (lineA.current && lineB.current) {
      const ox = 50 + x * 40;
      lineA.current.setAttribute('x1', String(ox));
      lineB.current.setAttribute('x1', String(ox));
    }
    // Say it in words too, only when the description actually changes.
    const words = describe(x, d);
    if (readout.current && words !== lastReadout.current) {
      lastReadout.current = words;
      readout.current.textContent = words;
    }

    // The source barely moves: slight parallax opposite to the observer.
    if (sourceImg.current) sourceImg.current.style.transform = `translateX(${-x * 6}px) scale(${1 + (1 - d) * 0.03})`;

    const g = gl.current;
    if (g && webgl) {
      g.ctx.uniform1f(g.uObs, x);
      g.ctx.uniform1f(g.uDist, d);
      g.ctx.uniform1f(g.uTime, reduced ? 0 : f.time / 1000);
      g.ctx.drawArrays(g.ctx.TRIANGLE_STRIP, 0, 4);
    }
  });

  const src = SOURCES[sourceIdx];

  return (
    <div className="reflect">
      <div ref={wrap} className="reflect__stage" role="img"
        aria-label="Interactive comparison of the hologram image on the wall and its distorted reflection in a convex mirror. Move the pointer to change where you stand; only the reflection changes.">
        <div className="reflect__pair">
          <figure className="reflect__item reflect__item--source">
            <div className="reflect__circle">
              <img ref={sourceImg} src={src.src} alt="" />
            </div>
            <figcaption className="t-label">{hereLabel}</figcaption>
          </figure>
          <figure className="reflect__item reflect__item--mirror">
            <div className="reflect__circle reflect__circle--mirror">
              {webgl ? <canvas ref={canvas} /> : <img src={src.src} alt="" className="reflect__fallback" />}
            </div>
            <figcaption className="t-label">{thereLabel}</figcaption>
          </figure>
        </div>
        <svg className="reflect__lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <line ref={lineA} x1="50" y1="92" x2="25" y2="48" />
          <line ref={lineB} x1="50" y1="92" x2="75" y2="48" />
        </svg>
        <div ref={observer} className="reflect__observer" aria-hidden="true">
          <span />
          <span className="t-label">{observerLabel}</span>
        </div>
      </div>

      <p ref={readout} className="wrap t-accent reflect__readout">{describe(0, 0.35)}</p>

      <div className="reflect__controls wrap">
        <p className="t-label t-dim reflect__hint">
          <span className="reflect__hint-pointer">{instruction}</span>
          <span className="reflect__hint-touch">{instructionTouch}</span>
        </p>
        <div className="reflect__sources" role="group" aria-label="Choose source image">
          {SOURCES.map((s, i) => (
            <button key={s.id} className={`t-label ${i === sourceIdx ? 'is-on' : ''}`} onClick={() => setSourceIdx(i)} aria-pressed={i === sourceIdx}>
              {String(i + 1).padStart(2, '0')} · {s.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
