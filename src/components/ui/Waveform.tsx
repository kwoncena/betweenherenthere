/**
 * WAVEFORM — makes otherwise invisible sound visible.
 * With sound on, it draws the real audio signal. In silence it draws a
 * "ghost" waveform from your scrolling, so the interaction still reads.
 */
import { useEffect, useRef } from 'react';
import { AudioEngine } from '../../engine/AudioEngine';
import { useScrollFrame } from '../../engine/ScrollEngine';

interface Props {
  bars?: number;
  /** 0–1 playhead position to draw. */
  playhead?: () => number;
  className?: string;
  color?: string;
}

export function Waveform({ bars = 96, playhead, className = '', color = '#87BEE8' }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const heights = useRef<number[]>(Array.from({ length: bars }, () => 0.1));
  // A fixed "shape" so the ghost waveform looks like a track overview.
  const shape = useRef<number[]>(
    Array.from({ length: bars }, (_, i) => 0.25 + 0.55 * Math.abs(Math.sin(i * 0.37) * Math.cos(i * 0.11)) + 0.2 * Math.random()),
  );

  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const resize = () => {
      const r = c.getBoundingClientRect();
      c.width = Math.round(r.width * devicePixelRatio);
      c.height = Math.round(r.height * devicePixelRatio);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(c);
    return () => ro.disconnect();
  }, []);

  useScrollFrame((f) => {
    const c = canvas.current;
    if (!c || !c.width) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    const data = AudioEngine.waveform();
    const w = c.width;
    const h = c.height;
    const gap = w / bars;
    const head = playhead ? playhead() : 0;

    for (let i = 0; i < bars; i++) {
      let target: number;
      if (data) {
        const s = data[Math.floor((i / bars) * data.length)];
        target = 0.12 + Math.abs(s - 128) / 60 + shape.current[i] * 0.25;
      } else {
        const wobble = Math.sin(f.time / 260 + i * 0.6) * 0.5 + 0.5;
        target = shape.current[i] * (0.35 + f.energy * 0.9) + wobble * f.energy * 0.4;
      }
      heights.current[i] += (Math.min(1, target) - heights.current[i]) * 0.25;
    }

    ctx.clearRect(0, 0, w, h);
    const bw = Math.max(1, gap * 0.38);
    for (let i = 0; i < bars; i++) {
      const bh = Math.max(2, heights.current[i] * h * 0.9);
      ctx.globalAlpha = i / bars <= head ? 1 : 0.3;
      ctx.fillStyle = color;
      ctx.fillRect(i * gap + (gap - bw) / 2, (h - bh) / 2, bw, bh);
    }
    if (playhead) {
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#EFF2F4';
      ctx.fillRect(Math.round(head * w), 0, Math.max(1, devicePixelRatio), h);
    }
  });

  return <canvas ref={canvas} className={`waveform ${className}`} aria-hidden="true" />;
}
