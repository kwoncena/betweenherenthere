/**
 * ARCHIVE / CREDITS / ARTIST
 * The complete documentation, the video studies, credits and links.
 */
import { credits, manifesto, meta } from '../../content/copy';
import { allPhotos, videos } from '../../content/media';
import { ChapterLayout, FigureCaption } from '../ui/ChapterLayout';
import { ImageArchive } from '../ui/ImageArchive';
import './chapters.css';

export function Archive() {
  const links = [
    { label: 'Parsons thesis page', href: meta.parsonsUrl },
    { label: 'Portfolio', href: meta.portfolioUrl },
    { label: 'Instagram', href: meta.instagramUrl },
    { label: 'Email', href: meta.email ? `mailto:${meta.email}` : '' },
  ].filter((l) => l.href);

  return (
    <ChapterLayout id="archive" tone="void" className="archive-chapter" label="Archive, credits and artist">
      <header className="track-header wrap">
        <span className="t-label">Archive / Credits / Artist</span>
        <span className="t-label t-dim">Documentation · Studies · Thesis resources</span>
      </header>

      <section className="wrap" aria-labelledby="archive-docs">
        <h2 id="archive-docs" className="t-headline archive-chapter__title">Exhibition archive</h2>
        <ImageArchive photos={allPhotos} />
      </section>

      <section className="wrap archive-chapter__videos" aria-labelledby="archive-studies">
        <h3 id="archive-studies" className="t-label">Moving image studies</h3>
        <div className="archive-chapter__video-grid">
          {Object.values(videos).map((v) => (
            <figure key={v.src}>
              <video src={v.src} poster={v.poster} muted loop playsInline controls preload="none"
                className={v.src.includes('/td-') ? 'is-circle' : ''} />
              <FigureCaption title={v.label} meta={v.note} />
            </figure>
          ))}
        </div>
      </section>

      <section className="wrap grid archive-chapter__credits" aria-labelledby="credits">
        <div className="archive-chapter__manifesto">
          <p className="t-label t-dim">{manifesto.kicker}</p>
          <p className="t-title">{manifesto.line1}</p>
          <p className="t-title t-accent archive-chapter__accent">{manifesto.line2}</p>
          <ul>
            {manifesto.pairs.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </div>
        <div>
          <h3 id="credits" className="t-label t-dim">Credits</h3>
          <dl className="archive-chapter__dl">
            {credits.lines.map(([k, v]) => (
              <div key={k}><dt className="t-label t-dim">{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
          {credits.thanks && <p className="t-dim">{credits.thanks}</p>}
        </div>
        <div>
          <h3 className="t-label t-dim">Artist</h3>
          <p>{credits.bio}</p>
          <ul className="archive-chapter__links">
            {links.map((l) => (
              <li key={l.label}><a href={l.href} target="_blank" rel="noreferrer">{l.label} ↗</a></li>
            ))}
          </ul>
        </div>
      </section>

      <footer className="wrap archive-chapter__footer">
        <span className="t-label">{meta.title}</span>
        <span className="t-label t-dim">{meta.artist} · {meta.program} · {meta.year}</span>
      </footer>
    </ChapterLayout>
  );
}
