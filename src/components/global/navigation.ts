import { experience } from '../../engine/store';

/** Scroll to a chapter by id ('top' = the very beginning). */
export function goTo(id: string) {
  experience.set({ indexOpen: false });
  const behavior: ScrollBehavior = experience.get().reducedMotion ? 'auto' : 'smooth';
  if (id === 'top') {
    window.scrollTo({ top: 0, behavior });
    return;
  }
  document.getElementById(id)?.scrollIntoView({ behavior, block: 'start' });
}
