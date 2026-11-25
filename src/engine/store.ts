/**
 * EXPERIENCE STORE — the shared state of the visit.
 * (Did they enter? With sound? Which chapter are they in? Is the index open?)
 *
 * It's a tiny version of what libraries like Zustand do: any component can
 * read it with `useExperience()`, and it re-renders only when the state changes.
 */
import { useSyncExternalStore } from 'react';

export interface ExperienceState {
  entered: boolean;
  sound: boolean;
  reducedMotion: boolean;
  activeChapter: string; // chapter id, or 'threshold' / 'archive'
  indexOpen: boolean;
}

const prefersReducedMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let state: ExperienceState = {
  entered: false,
  sound: false,
  reducedMotion: prefersReducedMotion,
  activeChapter: 'threshold',
  indexOpen: false,
};

const listeners = new Set<() => void>();

export const experience = {
  get: () => state,
  set(patch: Partial<ExperienceState>) {
    const next = { ...state, ...patch };
    if (Object.keys(patch).every((k) => state[k as keyof ExperienceState] === next[k as keyof ExperienceState])) return;
    state = next;
    document.documentElement.classList.toggle('reduce-motion', state.reducedMotion);
    listeners.forEach((l) => l());
  },
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
};

if (typeof document !== 'undefined') {
  document.documentElement.classList.toggle('reduce-motion', state.reducedMotion);
}

export function useExperience<T>(select: (s: ExperienceState) => T): T {
  return useSyncExternalStore(experience.subscribe, () => select(experience.get()));
}
