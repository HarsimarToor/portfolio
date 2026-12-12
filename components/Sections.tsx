import Image from 'next/image';
import Reveal from './Reveal';
import { about, experience, highlights, paths, projects, site, skills } from '@/lib/data';

export function Highlights() {
  return (
    <section className="highlights" aria-label="Highlights">
      {highlights.map((h) => (
        <div key={h.text}>
          <div className={`big${h.accent ? ' accent' : ''}`}>
            {h.big}
            {h.small && <span className="small">{h.small}</span>}
          </div>
          <p>{h.text}</p>
        </div>
      ))}
    </section>
  );
}

export function Paths() {
  return (
    <section id="about" className="wrap section" style={{ paddingTop: 120 }}>
      <p className="label">&lt;ChooseYourPath /&gt;</p>
      <h2 className="h2">
        What brings you <em>here?</em>
      </h2>
      <div className="grid-3">
        {paths.map((p, i) => (
          <Reveal key={p.k} href={p.href} className="card" innerClassName="path" name="PathCard" delay={i * 220}>
            <span className="k">{p.k}</span>
            <span className="t">{p.title}</span>
            <span className="c">{p.cta}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="story" className="wrap section">
      <div className="about">
        <div className="about__photo">
          <Image
            src="/images/about.jpg"
            alt="Harsimar leaning against a stone pillar in a brown double-breasted suit"
            fill
            sizes="(max-width: 820px) 100vw, 600px"
          />
          <span className="photo-tag">img · about.jpg</span>
        </div>
        <div className="about__text">
          <p className="label">&lt;AboutMe /&gt;</p>
          <h2>
            {about.title}
            <br />
            <em className="accent">{about.accent}</em>
          </h2>
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
          <div className="facts">
            {about.facts.map((f) => (
              <div key={f.label}>
                <div className="l">{f.label}</div>
                <div className="v">
                  {f.label === 'Off-screen' ? (
                    <>
                      Gym · travel ·{' '}
                      <a className="accent" href={site.modeling} target="_blank" rel="noopener">
                        modeling ↗
                      </a>
                    </>
                  ) : (
                    f.value
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Work() {
  return (
    <section id="work" className="wrap section">
      <p className="label">{`<SelectedWork count={${projects.length}} />`}</p>
      <div className="work">
        {projects.map((p) => (
          <a
            key={p.n}
            className="work__row"
            href={p.href}
            {...(p.external ? { target: '_blank', rel: 'noopener' } : {})}
          >
            <span className="work__n">
              {p.n}
              <span className="work__mobile-action">{p.action}</span>
            </span>
            <span>
              <span className="work__name">{p.name}</span>
              <span className="work__line">{p.line}</span>
            </span>
            <span className="work__meta">
              {p.tags}
              <span className="work__action">{p.action}</span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className="wrap section">
      <p className="label">&lt;Experience /&gt;</p>
      <div className="grid-3" style={{ marginTop: 32 }}>
        {experience.map((e) => (
          <article key={e.title} className="card exp">
            <span className="m">{e.meta}</span>
            <span className="t">{e.title}</span>
            <span className="x">{e.text}</span>
            {e.link && (
              <a className="a" href={e.link.href} target="_blank" rel="noopener">
                {e.link.label}
              </a>
            )}
          </article>
        ))}
        <article id="resume" className="card exp">
          <span className="m">Résumé · PDF</span>
          <span className="t">The one-page version</span>
          <span className="x">Education, projects, awards and skills, ready to forward.</span>
          <a className="btn btn--light" href={site.resume} target="_blank" rel="noopener">
            Download résumé ↓
          </a>
        </article>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="wrap section">
      <p className="label">&lt;Skills /&gt;</p>
      <div className="skills">
        {skills.map((g) => (
          <div key={g.label} className="skills__row">
            <span className="skills__label">{g.label}</span>
            <div className="chips">
              {g.items.map((s) => (
                <span key={s} className="chip">
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
