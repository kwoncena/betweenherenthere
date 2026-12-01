/**
 * SCROLL ENGINE — measures how the visitor moves.
 *
 * Analogy: it's like a DJ's hand on the record. We don't take control of the
 * scrolling (the page still scrolls normally); we just watch the hand and report
 * its position, speed, direction and whether it has gone still.
 *
 * Everything that animates with scroll subscribes here instead of adding its
 * own scroll listener, so the page does the maths once per frame.
 */
import { useEffect, useRef } from 'react';

export interface ScrollFrame {
  /** Pixels scrolled from the top. */
  y: number;
  /** 0 → 1 across the whole page. */
  progress: number;
  /** Smoothed speed in pixels per millisecond (signed: + down, − up). */
  velocity: number;
  /** Speed normalised to 0 → 1 (0 = still, 1 = fast flick). */
  energy: number;
  direction: 1 | -1;
  /** Milliseconds since the visitor last moved. */
  stillFor: number;
  /** Time step since the last frame, in ms. */
  dt: number;
  time: number;
}

type FrameListener = (frame: ScrollFrame) => void;

class ScrollEngineImpl {
  private listeners = new Set<FrameListener>();
  private raf = 0;
  private lastY = 0;
  private lastT = 0;
  private lastMove = 0;
  frame: ScrollFrame = { y: 0, progress: 0, velocity: 0, energy: 0, direction: 1, stillFor: 0, dt: 16, time: 0 };

  subscribe(fn: FrameListener) {
    this.listeners.add(fn);
    if (!this.raf) this.start();
    return () => {
      this.listeners.delete(fn);
    };
  }

  private start() {
    this.lastY = window.scrollY;
    this.lastT = performance.now();
    this.lastMove = this.lastT;
    const tick = (t: number) => {
      const dt = Math.min(64, Math.max(1, t - this.lastT));
      const y = window.scrollY;
      const raw = (y - this.lastY) / dt;
      if (Math.abs(y - this.lastY) > 0.5) this.lastMove = t;

      // Smooth the velocity so the sound and visuals glide instead of jitter.
      const smoothing = raw === 0 ? 0.08 : 0.25;
      const velocity = this.frame.velocity + (raw - this.frame.velocity) * smoothing;
      const max = document.documentElement.scrollHeight - window.innerHeight;

      this.frame = {
        y,
        progress: max > 0 ? y / max : 0,
        velocity: Math.abs(velocity) < 0.001 ? 0 : velocity,
        energy: Math.min(1, Math.abs(velocity) / 3),
        direction: Math.abs(raw) > 0.02 ? (raw > 0 ? 1 : -1) : this.frame.direction,
        stillFor: t - this.lastMove,
        dt,
        time: t,
      };
      this.lastY = y;
      this.lastT = t;
      this.listeners.forEach((l) => l(this.frame));
      this.raf = requestAnimationFrame(tick);
    };
    this.raf = requestAnimationFrame(tick);
  }
}

export const ScrollEngine = new ScrollEngineImpl();

/** Run a callback every animation frame with the latest scroll measurements. */
export function useScrollFrame(callback: FrameListener) {
  const ref = useRef(callback);
  ref.current = callback;
  useEffect(() => ScrollEngine.subscribe((f) => ref.current(f)), []);
}

/**
 * How far an element has travelled through the viewport.
 * 0 = its top has just reached the bottom of the screen; 1 = its bottom has left the top.
 * For sticky "pinned" sections, use `pinnedProgress` instead.
 */
export function elementProgress(el: HTMLElement) {
  const r = el.getBoundingClientRect();
  const total = r.height + window.innerHeight;
  return clamp01((window.innerHeight - r.top) / total);
}

/** 0 → 1 while a tall section is pinned (its top at the top of the screen until its bottom arrives). */
export function pinnedProgress(el: HTMLElement) {
  const r = el.getBoundingClientRect();
  const distance = r.height - window.innerHeight;
  return distance > 0 ? clamp01(-r.top / distance) : 0;
}

export const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
