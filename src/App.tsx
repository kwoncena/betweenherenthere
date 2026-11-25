/**
 * THE EXHIBITION — one continuous, chapter-based experience.
 *
 *   00 Threshold  →  Side A: 01 Emergence · 02 Propagation · 03 Reflection
 *                 →  Side B: 04 Refraction · 05 Materialization · 06 Dissolution
 *                 →  Archive / Credits / Artist
 */
import { Archive } from './components/chapters/Archive';
import { Dissolution } from './components/chapters/Dissolution';
import { Emergence } from './components/chapters/Emergence';
import { Materialization } from './components/chapters/Materialization';
import { Propagation } from './components/chapters/Propagation';
import { Reflection } from './components/chapters/Reflection';
import { Refraction } from './components/chapters/Refraction';
import { ExperienceGate } from './components/global/ExperienceGate';
import { Hud } from './components/global/Hud';
import { RotationalIndex } from './components/global/RotationalIndex';
import { chapters } from './content/chapters';
import { AudioEngine } from './engine/AudioEngine';
import { useScrollFrame } from './engine/ScrollEngine';
import { experience, useExperience } from './engine/store';

/**
 * The conductor: once per frame it works out which chapter you're in,
 * tells the audio engine which record to play, and passes your movement on.
 */
function Conductor() {
  useScrollFrame((frame) => {
    const line = window.innerHeight * 0.45;
    let current = 'threshold';
    document.querySelectorAll<HTMLElement>('[data-chapter]').forEach((el) => {
      if (el.getBoundingClientRect().top <= line) current = el.dataset.chapter!;
    });
    if (current !== experience.get().activeChapter) experience.set({ activeChapter: current });

    const chapter = chapters.find((c) => c.id === current) ?? chapters[0];
    AudioEngine.setTrack(chapter.track);
    const intensity = experience.get().reducedMotion ? 0 : chapter.intensity;
    AudioEngine.update(frame, intensity);
  });
  return null;
}

export default function App() {
  const indexOpen = useExperience((s) => s.indexOpen);
  return (
    <>
      <ExperienceGate />
      <Conductor />
      <Hud />
      <RotationalIndex />
      <main aria-hidden={indexOpen || undefined}>
        <h1 className="visually-hidden">Between Here and There — Cara Kwon</h1>
        <Emergence />
        <Propagation />
        <Reflection />
        <Refraction />
        <Materialization />
        <Dissolution />
        <Archive />
      </main>
    </>
  );
}
