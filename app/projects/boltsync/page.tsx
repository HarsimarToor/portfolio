import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Gallery from '@/components/Gallery';
import { boltsync as b } from '@/lib/data';

export const metadata: Metadata = {
  title: 'BoltSync case study',
  description: 'How a 7-person team took a Davao hardware store off pen and paper. Frontend and Playwright testing by Simar.',
};

export default function BoltSyncPage() {
  return (
    <main>
      <header className="cs-head">
        <Link href="/" className="display" style={{ fontSize: 18 }}>
          SIMAR<span className="accent">.</span>
        </Link>
        <Link href="/#work" style={{ fontSize: 14, color: 'var(--muted)', padding: '12px 0' }}>
          ← All work
        </Link>
      </header>

      <section className="cs-wrap" style={{ padding: '56px var(--pad) 64px' }}>
        <p className="label">&lt;CaseStudy project=&quot;BoltSync&quot; /&gt;</p>
        <h1 className="cs-title">{b.title}</h1>
        <p className="cs-lede">
          {b.lede} <em className="accent">{b.ledeAccent}</em>
        </p>
        <div className="cs-meta">
          {b.meta.map((m) => (
            <div key={m.label}>
              <div className="mono" style={{ fontSize: 11, color: 'var(--dim)' }}>{m.label}</div>
              <div style={{ marginTop: 8, fontSize: 15, lineHeight: 1.5 }}>{m.value}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="cs-wrap section">
        <div className="browser">
          <div className="browser__bar">
            <span className="loader__dot" />
            <span className="loader__dot" />
            <span className="loader__dot" />
            <span className="mono" style={{ marginLeft: 16, fontSize: 11, color: 'var(--dim)' }}>boltsync · POS terminal</span>
          </div>
          <Image src={b.modules[0].src} alt="BoltSync POS terminal with product categories, cart and checkout" width={1600} height={777} sizes="(max-width: 1344px) 100vw, 1248px" priority style={{ width: '100%', height: 'auto' }} />
        </div>
      </section>

      <section className="cs-wrap section cs-problem">
        <div>
          <p className="label">01 / The problem</p>
          <h2 className="cs-h2">
            Thousands of products.
            <br />
            <em>One notebook.</em>
          </h2>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <p style={{ margin: 0, fontSize: 17, lineHeight: 1.7, color: 'var(--cream-2)' }}>{b.problem}</p>
          <div className="pains">
            {b.pains.map((p) => (
              <div key={p}>
                <span aria-hidden="true">✕</span>
                {p}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cs-wrap section">
        <p className="label">02 / What we built</p>
        <h2 className="cs-h2" style={{ marginBottom: 48 }}>
          The whole shop, <em>digitized.</em>
        </h2>
        <Gallery modules={b.modules} />
      </section>

      <section className="cs-role bp">
        <div className="cs-wrap" style={{ paddingTop: 120, paddingBottom: 120 }}>
          <p className="label" style={{ color: 'var(--blue-soft)' }}>03 / My part</p>
          <h2 className="cs-h2" style={{ marginBottom: 48 }}>
            I built what the staff <em className="accent">touch.</em>
          </h2>
          <div className="grid-3">
            {b.role.map((r) => (
              <div key={r.tag} className="role-card">
                <div className="tg">{r.tag}</div>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </div>
            ))}
          </div>
          <div className="chips" style={{ marginTop: 40 }}>
            {b.stack.map((s) => (
              <span key={s} className="chip" style={{ borderColor: '#2b3a55', background: 'rgba(14,15,18,.75)' }}>
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="cs-wrap cs-numbers" style={{ paddingTop: 120, paddingBottom: 120 }}>
        {b.numbers.map((n) => (
          <div key={n.text}>
            <div className={`big${n.accent ? ' accent' : ''}`}>{n.big}</div>
            <p>{n.text}</p>
          </div>
        ))}
      </section>

      <a className="cs-next" href="https://aral-all-in-one.vercel.app/" target="_blank" rel="noopener">
        <div className="cs-next__in">
          <div>
            <p className="mono" style={{ margin: 0, fontSize: 12, color: 'var(--dim)' }}>Next project</p>
            <div className="cs-next__name">Aral</div>
          </div>
          <span className="accent" style={{ fontSize: 16 }}>Visit the live app ↗</span>
        </div>
      </a>
    </main>
  );
}
