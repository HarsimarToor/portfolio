import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="nf bp">
      <header className="cs-head" style={{ maxWidth: 'none', width: '100%' }}>
        <Link href="/" className="display" style={{ fontSize: 18 }}>
          SIMAR<span className="accent">.</span>
        </Link>
        <span className="mono" style={{ fontSize: 12, color: 'var(--blue-soft)' }}>404 Not Found</span>
      </header>
      <div className="nf__body">
        <div className="nf__num" aria-hidden="true">
          404
          <span className="tag tag--blue" style={{ left: 0, top: -28 }}>h1 · content: missing</span>
        </div>
        <h1>
          This page never made it <em className="accent">past the blueprint.</em>
        </h1>
        <p>The link might be broken, or the page was moved. Everything that did get built is one click away.</p>
        <div style={{ marginTop: 28, display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link className="btn btn--light" href="/">← Back home</Link>
          <Link className="btn btn--ghost" href="/#work">See my work</Link>
        </div>
      </div>
    </main>
  );
}
