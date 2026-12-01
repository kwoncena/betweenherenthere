/**
 * ARCHIVE / CREDITS / ARTIST
 * The complete documentation, the video studies, credits and links.
 */
import { credits, manifesto, meta, statement } from '../../content/copy';
import { allPhotos, recordings, videos } from '../../content/media';
import { ChapterLayout, FigureCaption } from '../ui/ChapterLayout';
import { ImageArchive } from '../ui/ImageArchive';
import { SoundArchive } from '../ui/SoundArchive';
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

      <section className="wrap grid archive-chapter__statement" aria-labelledby="statement">
        <div className="archive-chapter__statement-head">
          <p className="t-label t-dim">Thesis statement</p>
          <h2 id="statement" className="t-title">{statement.title}</h2>
          <p className="t-dim">{statement.subtitle}</p>
          <dl className="archive-chapter__dl">
            <div><dt className="t-label t-dim">Artist</dt><dd>{meta.artist}</dd></div>
            <div><dt className="t-label t-dim">Thesis faculty</dt><dd>{statement.faculty}</dd></div>
            <div><dt className="t-label t-dim">Categories</dt><dd>{statement.categories.join(' · ')}</dd></div>
          </dl>
        </div>
        <div className="archive-chapter__statement-body">
          {statement.paragraphs.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
          <p className="t-accent archive-chapter__statement-q">{statement.question}</p>
          <p>{statement.coda}</p>
        </div>
      </section>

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

      <section className="wrap archive-chapter__sounds" aria-labelledby="archive-sound">
        <h3 id="archive-sound" className="t-label">Sound — recordings by {meta.artist}</h3>
        <SoundArchive recordings={recordings} />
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
