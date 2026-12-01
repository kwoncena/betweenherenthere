/**
 * INSTALLATION ON / OFF — real photographs of both states, not a simulation.
 * Shows how an ordinary piece of hardware becomes something seemingly immaterial.
 */
import { useState } from 'react';
import type { Photo } from '../../content/media';

interface Props {
  off: Photo;
  on: Photo;
  title: string;
  offText: string;
  onText: string;
}

export function InstallationToggle({ off, on, title, offText, onText }: Props) {
  const [active, setActive] = useState(true);
  return (
    <figure className="itoggle">
      <div className="itoggle__frame">
        <img src={off.src} srcSet={`${off.srcSmall} 1000w, ${off.src} 2400w`} sizes="(max-width: 760px) 100vw, 66vw" alt={off.alt} className={!active ? 'is-on' : ''} loading="lazy" />
        <img src={on.src} srcSet={`${on.srcSmall} 1000w, ${on.src} 2400w`} sizes="(max-width: 760px) 100vw, 66vw" alt={on.alt} className={active ? 'is-on' : ''} loading="lazy" />
      </div>
      <figcaption className="itoggle__bar">
        <span className="t-label">{title}</span>
        <div className="itoggle__switch" role="radiogroup" aria-label="Installation state">
          <button role="radio" aria-checked={!active} className={!active ? 'is-on' : ''} onClick={() => setActive(false)}>Off</button>
          <button role="radio" aria-checked={active} className={active ? 'is-on' : ''} onClick={() => setActive(true)}>On</button>
        </div>
        <span className="itoggle__text" aria-live="polite">{active ? onText : offText}</span>
        <span className="t-label t-dim">{active ? on.file : off.file}</span>
      </figcaption>
    </figure>
  );
}
