'use client';

import { useEffect, useRef, useState } from 'react';
import AsciiPortrait from './AsciiPortrait';
import { roles, site } from '@/lib/data';

const PORTRAIT = '/images/portrait.webp';
const TRAIL_MS = 650;

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const bpRef = useRef<HTMLDivElement>(null);
  const pts = useRef<{ x: number; y: number; t: number }[]>([]);
  const raf = useRef(0);
  const [role, setRole] = useState(0);
  const [inspect, setInspect] = useState(false);
  const [inspecting, setInspecting] = useState(false);

  // Rotating tagline
  useEffect(() => {
    const id = window.setInterval(() => setRole((r) => (r + 1) % roles.length), 2200);
    return () => clearInterval(id);
  }, []);

  // Cursor trail that reveals the blueprint layer (mouse only)
  useEffect(() => {
    const hero = heroRef.current;
    const bp = bpRef.current;
    if (!hero || !bp) return;

    const draw = () => {
      const now = performance.now();
      pts.current = pts.current.filter((p) => now - p.t < TRAIL_MS);
      const n = pts.current.length;
      if (n === 0) {
        bp.style.maskImage = bp.style.webkitMaskImage = '';
        raf.current = 0;
        setInspecting(false);
        return;
      }
      const mask = pts.current
        .map((p, i) => {
          const life = 1 - (now - p.t) / TRAIL_MS;
          const r = (34 + (i / n) * 70) * (0.35 + 0.65 * life);
          return `radial-gradient(circle ${r.toFixed(1)}px at ${p.x}px ${p.y}px, #000 60%, transparent 76%)`;
        })
        .join(',');
      bp.style.maskImage = bp.style.webkitMaskImage = mask;
      raf.current = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const r = bp.getBoundingClientRect();
      pts.current.push({ x: Math.round(e.clientX - r.left), y: Math.round(e.clientY - r.top), t: performance.now() });
      if (pts.current.length > 14) pts.current.shift();
      setInspecting(true);
      if (!raf.current) raf.current = requestAnimationFrame(draw);
    };

    hero.addEventListener('pointermove', onMove);
    return () => {
      hero.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  const layer = (blueprint: boolean) => (
    <div className={`hero__layer${blueprint ? ' hero__bp bp' : ''}`} ref={blueprint ? bpRef : undefined} aria-hidden={blueprint || undefined}>
      <p className="hero__hi">
        Hey there, I&apos;m
        {blueprint && <span className="tag tag--dark" style={{ left: -4, top: -32 }}>p · Instrument Serif italic · 28</span>}
      </p>
      {blueprint ? (
        <div className="hero__name">
          SIMAR
          <span className="tag tag--blue" style={{ left: 0, top: -26 }}>h1 · Archivo Black · −4.5%</span>
          <span className="hero__measure" />
          <span className="tag tag--orange" style={{ right: -118, top: '45%' }}>line-height .9</span>
        </div>
      ) : (
        <h1 className="hero__name">
          SIMAR<span className="sr-only"> — {site.name}, {site.role}</span>
        </h1>
      )}
      <div className="hero__portrait">
        {blueprint ? (
          <>
            <AsciiPortrait src={PORTRAIT} />
            <span className="tag tag--blue" style={{ left: -1, top: -24 }}>img → ascii</span>
            <span className="tag tag--dark" style={{ right: -1, top: -24 }}>portrait.webp</span>
          </>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={PORTRAIT} alt={`${site.name} in a brown suit`} fetchPriority="high" />
        )}
      </div>
    </div>
  );

  return (
    <section ref={heroRef} className={`hero${inspect ? ' is-inspect' : ''}`} id="top">
      {layer(false)}
      {layer(true)}
      <div className="hero__fade" />

      <div className="hero__hint" aria-hidden="true">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#4C8DFF" strokeWidth="1.4">
          <circle cx="7" cy="7" r="5" />
          <path d="M7 0v3M7 11v3M0 7h3M11 7h3" />
        </svg>
        {inspecting ? 'inspecting…' : 'move your cursor to inspect'}
      </div>

      <div className="hero__bottom">
        <div>
          <div className="rotator" aria-live="polite">
            <div className="rotator__list" style={{ transform: `translateY(${-100 * role / roles.length}%)` }}>
              {roles.map((r) => (
                <div key={r}>{r}</div>
              ))}
            </div>
          </div>
          <p className="hero__line">{site.tagline}</p>
        </div>
        <div className="hero__ctas">
          <span className="status">{site.status}</span>
          <div className="hero__btns">
            <a className="btn btn--light" href="#work">See my work</a>
            <a className="btn btn--ghost hero__talk" href="#contact">Let&apos;s talk</a>
            <button className="btn btn--ghost hero__inspect" aria-pressed={inspect} onClick={() => setInspect((v) => !v)}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#4C8DFF" strokeWidth="1.4" aria-hidden="true">
                <circle cx="7" cy="7" r="5" />
                <path d="M7 0v3M7 11v3M0 7h3M11 7h3" />
              </svg>
              {inspect ? 'Done' : 'Inspect'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
