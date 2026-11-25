/**
 * 02 — PROPAGATION  ·  Side A  ·  Play
 * The most active chapter. The scroll becomes a DJ's hand on the record.
 */
import { chapters } from '../../content/chapters';
import { propagation } from '../../content/copy';
import { photos, sequences, tracks, videos } from '../../content/media';
import { useExperience } from '../../engine/store';
import { ChapterLayout, TrackHeader } from '../ui/ChapterLayout';
import { ImageSequence } from '../ui/ImageSequence';
import { Turntable } from '../ui/Turntable';
import './chapters.css';

const chapter = chapters[1];

export function Propagation() {
  const sound = useExperience((s) => s.sound);
  return (
    <ChapterLayout chapter={chapter} tone="depth" previousTone="void" className="propagation">
      <TrackHeader chapter={chapter} kicker={propagation.kicker} />

      <div className="propagation__pin">
        <div className="propagation__sticky wrap">
          <div className="propagation__text">
            <h2 className="t-headline">{propagation.title}</h2>
            <p className="t-body t-dim">{propagation.body}</p>
            <dl className="propagation__how">
              {propagation.instructions.map(([a, b]) => (
                <div key={a}>
                  <dt className="t-label">{a}</dt>
                  <dd className="t-dim">{b}</dd>
                </div>
              ))}
            </dl>
            {!sound && <p className="t-label propagation__silent">{propagation.silentNote}</p>}
          </div>
          <Turntable video={videos.tdDark} fallback={photos.disc} trackNumber="02" trackName={tracks.propagation.title} />
        </div>
      </div>

      <ImageSequence frames={sequences.disc.frames} alt={sequences.disc.alt} label={sequences.disc.label} className="propagation__sequence">
        <div className="propagation__seq-title wrap">
          <h3 className="t-title">{propagation.sequenceTitle}</h3>
          <p className="t-dim">{propagation.sequenceBody}</p>
        </div>
      </ImageSequence>
    </ChapterLayout>
  );
}
