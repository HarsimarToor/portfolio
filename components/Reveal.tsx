'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

type Props = {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  href?: string;
  name?: string;
  delay?: number;
};

// A block that arrives as a blueprint sketch and renders into the real design when it scrolls into view.
export default function Reveal({ children, className = '', innerClassName = '', href, name = 'Component', delay = 0 }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }
    let timer = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          timer = window.setTimeout(() => setInView(true), delay);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(timer);
    };
  }, [delay]);

  const body = (
    <>
      <div className={`reveal__content ${innerClassName}`}>{children}</div>
      <div className="reveal__bp bp" aria-hidden="true">
        <span className="reveal__name">&lt;{name} /&gt; · rendering…</span>
        <span style={{ width: '70%' }} />
        <span style={{ width: '45%' }} />
        <span style={{ width: '55%', marginTop: 'auto', height: 12 }} />
      </div>
    </>
  );

  const cls = `reveal ${className}${inView ? ' is-in' : ''}`;
  return href ? (
    <a ref={ref as React.RefObject<HTMLAnchorElement>} href={href} className={cls}>
      {body}
    </a>
  ) : (
    <div ref={ref as React.RefObject<HTMLDivElement>} className={cls}>
      {body}
    </div>
  );
}
