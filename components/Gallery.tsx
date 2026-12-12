'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

type Module = { title: string; text: string; src: string; alt: string };

// Screenshot cards; tap one to see it full size.
export default function Gallery({ modules }: { modules: Module[] }) {
  const [open, setOpen] = useState<Module | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <div className="modules">
        {modules.map((m) => (
          <button key={m.title} className="module" onClick={() => setOpen(m)} aria-label={`View ${m.title} screenshot full size`}>
            <Image src={m.src} alt={m.alt} width={1600} height={780} sizes="(max-width: 820px) 290px, 420px" />
            <div>
              <h3>{m.title}</h3>
              <p>{m.text}</p>
            </div>
          </button>
        ))}
      </div>
      {open && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={open.alt} onClick={() => setOpen(null)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={open.src} alt={open.alt} style={{ width: 'min(1400px, 100%)', height: 'auto', maxHeight: '90vh', objectFit: 'contain' }} />
        </div>
      )}
    </>
  );
}
