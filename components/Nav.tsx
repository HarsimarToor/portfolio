'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { nav, site } from '@/lib/data';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.scrollY < window.innerHeight * 0.6) setActive('');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // Light up the link of the section on screen.
    const ids = nav.map((n) => n.href.split('#')[1]).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && window.scrollY > window.innerHeight * 0.6 && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener('scroll', onScroll);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <header className={`nav${scrolled ? ' is-scrolled' : ''}`}>
        <Link href="/" className="nav__logo" aria-label={`${site.short}, home`}>
          SIMAR<span className="accent">.</span>
        </Link>
        <nav className="nav__links" aria-label="Main">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className={active && n.href.endsWith(`#${active}`) ? 'is-active' : ''}>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="nav__right">
          <a className="btn btn--light nav__resume" href={site.resume} target="_blank" rel="noopener">
            Résumé ↓
          </a>
          <button className="nav__menu-btn" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M2 6h14M2 12h14" />
            </svg>
          </button>
        </div>
      </header>

      <div className={`menu${open ? ' is-open' : ''}`} aria-hidden={!open} inert={!open}>
        <div className="menu__head">
          <span className="display" style={{ fontSize: 16 }}>SIMAR.</span>
          <button className="menu__close" aria-label="Close menu" onClick={() => setOpen(false)}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#EFE9DD" strokeWidth="1.6" aria-hidden="true">
              <path d="M3 3l10 10M13 3L3 13" />
            </svg>
          </button>
        </div>
        <nav className="menu__links" aria-label="Mobile">
          {nav.map((n, i) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)}>
              <span className="num">0{i + 1}</span>
              <span className="txt">{n.label}</span>
            </a>
          ))}
        </nav>
        <div className="menu__foot">
          <a className="btn" href={site.resume} target="_blank" rel="noopener">Download résumé</a>
          <div className="menu__social">
            <a href={site.github} target="_blank" rel="noopener">GitHub</a>
            <a href={site.linkedin} target="_blank" rel="noopener">LinkedIn</a>
            <a href={`mailto:${site.email}`}>Email</a>
          </div>
        </div>
      </div>
    </>
  );
}
