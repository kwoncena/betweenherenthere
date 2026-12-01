/**
 * CHAPTERS — the "tracklist" of the website.
 *
 * Side A is the experience (sensory, emotional).
 * Side B is the investigation (research, process).
 *
 * `tone` controls the atmosphere of each chapter:
 * darkness → emergence → intensity → clarity → materiality → darkness.
 */
import type { TrackKey } from './media';

export type Tone = 'void' | 'depth' | 'cobalt' | 'mist' | 'silver';

export interface Chapter {
  id: string;
  number: string;
  title: string;
  side: 'A' | 'B';
  sideLabel: string;
  subtitle: string;
  verb: string;
  tone: Tone;
  track: TrackKey;
  /** 0–1: how much motion this chapter is allowed to use (see "interaction intensity"). */
  intensity: number;
}

export const chapters: Chapter[] = [
  { id: 'emergence', number: '01', title: 'Emergence', side: 'A', sideLabel: 'The Experience',
    subtitle: 'Introduction & artwork', verb: 'Encounter', tone: 'void', track: 'emergence', intensity: 0.4 },
  { id: 'propagation', number: '02', title: 'Propagation', side: 'A', sideLabel: 'The Experience',
    subtitle: 'Sound, motion & interaction', verb: 'Play', tone: 'depth', track: 'propagation', intensity: 1 },
  { id: 'reflection', number: '03', title: 'Reflection', side: 'A', sideLabel: 'The Experience',
    subtitle: 'Mirror, perception & presence', verb: 'Observe', tone: 'cobalt', track: 'propagation', intensity: 0.7 },
  { id: 'refraction', number: '04', title: 'Refraction', side: 'B', sideLabel: 'The Investigation',
    subtitle: 'Concept & visual research', verb: 'Investigate', tone: 'mist', track: 'emergence', intensity: 0.5 },
  { id: 'materialization', number: '05', title: 'Materialization', side: 'B', sideLabel: 'The Investigation',
    subtitle: 'Process, technology & exhibition', verb: 'Understand', tone: 'silver', track: 'emergence', intensity: 0.2 },
  { id: 'dissolution', number: '06', title: 'Dissolution', side: 'B', sideLabel: 'The Investigation',
    subtitle: 'Reflection & publication', verb: 'Reflect', tone: 'void', track: 'dissolution', intensity: 0.1 },
];

export const archiveChapter = { id: 'archive', title: 'Archive / Credits / Artist' };

export const chapterIndex = (id: string) => chapters.findIndex((c) => c.id === id);
