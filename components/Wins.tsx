'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { wins } from '@/lib/data';

export default function Wins() {
  const [zoom, setZoom] = useState<{ src: string; alt: string } | null>(null);

  useEffect(() => {
    if (!zoom) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setZoom(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoom]);

  return (
    <section id="awards" className="wrap section">
      <p className="label">&lt;Wins /&gt;</p>
      <div className="wins">
        {wins.map((w) => (
          <article key={w.title} className="card">
            <div className="win__photo">
              <Image src={w.image} alt={w.alt} fill sizes="(max-width: 820px) 100vw, 620px" style={{ objectPosition: w.position }} />
              <span className="photo-tag">{w.tag}</span>
            </div>
            <div className="win__body">
              <div className="win__title">{w.title}</div>
              <p className="win__text">{w.text}</p>
              <div className="thumbs">
                {w.thumbs.map((t, i) =>
                  t ? (
                    <button key={t.src} className="thumb" onClick={() => setZoom(t)} aria-label={`View ${t.alt}`}>
                      <span className="thumb__img" style={{ display: 'block', position: 'relative' }}>
                        <Image src={t.src} alt={t.alt} fill sizes="200px" />
                      </span>
                      <span className="cap">{t.label}</span>
                    </button>
                  ) : (
                    <div key={`empty-${i}`} className="thumb">
                      <div className="thumb__empty bp">loading…</div>
                      <span className="cap">Certificate (soon)</span>
                    </div>
                  ),
                )}
                {w.demo && (
                  <a className="thumb" href={w.demo} target="_blank" rel="noopener">
                    <span className="thumb__demo">Try Aral →</span>
                    <span className="cap">Live demo</span>
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {zoom && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={zoom.alt} onClick={() => setZoom(null)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={zoom.src} alt={zoom.alt} />
        </div>
      )}
    </section>
  );
}
