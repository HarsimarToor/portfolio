'use client';

import { useState, type FormEvent } from 'react';
import { site } from '@/lib/data';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<Status>('idle');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
    } catch {
      /* clipboard blocked: the address is still visible to copy by hand */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

    // No form key yet: hand the message to the visitor's email app instead.
    if (!key) {
      const subject = encodeURIComponent(`Portfolio message from ${data.get('name') || 'a visitor'}`);
      const body = encodeURIComponent(`${data.get('message') || ''}\n\n— ${data.get('name') || ''} (${data.get('email') || ''})`);
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus('sending');
    data.append('access_key', key);
    data.append('subject', `Portfolio message from ${data.get('name')}`);
    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data });
      const json = await res.json();
      if (json.success) {
        setStatus('sent');
        form.reset();
      } else setStatus('error');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="contact">
      <p className="label">&lt;Contact /&gt;</p>
      <h2>
        Let&apos;s build
        <br />
        <em>something.</em>
      </h2>

      <div className="contact__grid">
        <div className="contact__box">
          <span className="mono" style={{ fontSize: 12, color: 'var(--dim)' }}>Prefer email?</span>
          <a className="contact__email" href={`mailto:${site.email}`}>{site.email}</a>
          <button className="btn btn--ghost" style={{ alignSelf: 'flex-start' }} onClick={copy}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
              <rect x="4" y="4" width="8" height="8" rx="1.5" />
              <path d="M2 10V3a1 1 0 0 1 1-1h7" />
            </svg>
            <span aria-live="polite">{copied ? 'Copied!' : 'Copy email'}</span>
          </button>
          <div className="contact__info">
            <span>{site.location} · GMT+8</span>
            <span>Usually replies within a day</span>
          </div>
        </div>

        <form className="contact__box" onSubmit={send}>
          <input type="checkbox" name="botcheck" className="sr-only" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <label className="field">
            Name
            <input name="name" type="text" required placeholder="Your name" autoComplete="name" />
          </label>
          <label className="field">
            Email
            <input name="email" type="email" required placeholder="you@company.com" autoComplete="email" />
          </label>
          <label className="field">
            Message
            <textarea name="message" required rows={4} placeholder="Tell me about the role or project" />
          </label>
          <button className="btn btn--accent" type="submit" style={{ alignSelf: 'flex-start', minHeight: 50, fontSize: 15 }} disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : status === 'sent' ? 'Sent. Talk soon!' : 'Send message'}
          </button>
          {status === 'error' && (
            <p className="form__note is-error" role="alert">
              That didn&apos;t go through. Please email me directly at {site.email}.
            </p>
          )}
        </form>
      </div>

      <footer className="footer">
        <span>© {new Date().getFullYear()} {site.name} · {site.location} · built with Next.js</span>
        <nav aria-label="Elsewhere">
          <a href={site.github} target="_blank" rel="noopener">GitHub</a>
          <a href={site.linkedin} target="_blank" rel="noopener">LinkedIn</a>
          <a href={site.modeling} target="_blank" rel="noopener">Modeling</a>
        </nav>
      </footer>
    </section>
  );
}
