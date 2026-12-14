'use client';

import { useEffect, useState } from 'react';

const LABELS = ['Requesting simar…', 'Drawing the blueprint…', 'Laying out skeletons…', 'Setting the type…', 'Rendered. Welcome in.'];
const STEP_MS = 420;

// Shows once per browser session: a browser window that "renders" the site.
export default function Loader() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const seen = sessionStorage.getItem('simar-loaded');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (seen || reduced) {
      setDone(true);
      setGone(true);
      return;
    }
    document.documentElement.style.overflow = 'hidden';
    const timers: number[] = [];
    for (let i = 1; i <= 4; i++) timers.push(window.setTimeout(() => setStep(i), i * STEP_MS));
    timers.push(
      window.setTimeout(() => {
        setDone(true);
        document.documentElement.style.overflow = '';
        sessionStorage.setItem('simar-loaded', '1');
      }, 5 * STEP_MS + 250),
    );
    timers.push(window.setTimeout(() => setGone(true), 5 * STEP_MS + 900));
    return () => {
      timers.forEach(clearTimeout);
      document.documentElement.style.overflow = '';
    };
  }, []);

  if (gone) return null;

  return (
    <div className={`loader bp${done ? ' is-done' : ''}`} data-step={step} role="status" aria-label="Loading">
      <div className="loader__win" aria-hidden="true">
        <div className="loader__bar">
          <span className="loader__dot" />
          <span className="loader__dot" />
          <span className="loader__dot" />
          <span className="loader__url">simar · portfolio</span>
        </div>
        <div className="loader__stage">
          <span className="loader__el display" style={{ left: '3%', top: '4%', width: '8%', height: '5%', fontSize: '1.4cqw', lineHeight: 2.1 }}>
            SIMAR<span className="loader__el--accent" style={{ position: 'static' }}>.</span>
          </span>
          <span className="loader__el" style={{ left: '35%', top: '4.5%', width: '35%', height: '3.5%', fontSize: '1.15cqw', lineHeight: 1.7, fontWeight: 500 }}>
            About · Projects · Experience · Achievements · Contact
          </span>
          <span className="loader__el loader__el--btn" style={{ right: '3%', top: '3.5%', width: '8.5%', height: '6%', borderRadius: 999, fontSize: '1.15cqw', lineHeight: 2.9, textAlign: 'center', fontWeight: 600 }}>
            Résumé ↓
          </span>
          <span className="loader__el serif" style={{ left: '43%', top: '15%', width: '14%', height: '5%', fontSize: '1.9cqw', fontStyle: 'italic', textAlign: 'center', lineHeight: 1.4 }}>
            Hey there, I&apos;m
          </span>
          <span className="loader__el display" style={{ left: '19%', top: '20%', width: '62%', height: '27%', fontSize: '16cqw', lineHeight: 0.92, letterSpacing: '-0.045em', textAlign: 'center' }}>
            SIMAR
          </span>
          <span className="loader__el loader__el--photo" style={{ left: '39.5%', bottom: 0, width: '21%', height: '50%', borderRadius: '999px 999px 0 0', borderBottom: 0 }} />
          <span className="loader__el loader__el--accent serif" style={{ left: '3%', bottom: '6%', width: '22%', height: '6%', fontSize: '2.8cqw', fontStyle: 'italic', lineHeight: 1.15 }}>
            Full-stack developer.
          </span>
          <span className="loader__el loader__el--btn" style={{ right: '12.5%', bottom: '6%', width: '10.5%', height: '6.5%', borderRadius: 999, fontSize: '1.15cqw', lineHeight: 3.1, textAlign: 'center', fontWeight: 600 }}>
            See my work
          </span>
          <span className="loader__el" style={{ right: '3%', bottom: '6%', width: '8.5%', height: '6.5%', borderRadius: 999, fontSize: '1.15cqw', lineHeight: 3.1, textAlign: 'center', fontWeight: 600 }}>
            Let&apos;s talk
          </span>
        </div>
      </div>
      <div className="loader__progress">
        <div className="loader__track">
          <div className="loader__fill" style={{ width: `${step * 25}%` }} />
        </div>
        <div className="loader__meta">
          <span>{LABELS[step]}</span>
          <span style={{ color: 'var(--cream)' }}>{step * 25}%</span>
        </div>
      </div>
    </div>
  );
}
