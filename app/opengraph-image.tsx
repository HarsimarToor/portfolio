import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const runtime = 'nodejs';
export const alt = 'Simar — Frontend Developer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// The card people see when the site is shared on LinkedIn, Messenger or email.
export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), 'public/images/portrait-og.png'));
  const src = `data:image/png;base64,${photo.toString('base64')}`;

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#0E0F12', color: '#EFE9DD', position: 'relative' }}>
        <div
          style={{
            position: 'absolute', top: 0, right: 0, bottom: 0, width: 520, display: 'flex',
            backgroundColor: '#0A1220',
            backgroundImage: 'linear-gradient(#17243B 1px, transparent 1px), linear-gradient(90deg, #17243B 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={418} height={575} alt="" style={{ position: 'absolute', right: 50, bottom: 0 }} />
        <div style={{ position: 'absolute', left: 64, top: 64, bottom: 64, width: 620, display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 18, color: '#4C8DFF' }}>{'<Portfolio />'}</div>
          <div style={{ marginTop: 32, fontSize: 36, color: '#B9B3A7', fontStyle: 'italic' }}>Hey there, I&apos;m</div>
          <div style={{ display: 'flex', fontSize: 150, fontWeight: 900, letterSpacing: -7, lineHeight: 1 }}>
            SIMAR<span style={{ color: '#FF5A36' }}>.</span>
          </div>
          <div style={{ marginTop: 16, fontSize: 40, color: '#FF5A36', fontStyle: 'italic' }}>Frontend developer.</div>
          <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', fontSize: 20, color: '#B9B3A7', lineHeight: 1.6 }}>
            <span>Next.js · React · TypeScript</span>
            <span>1st Runner-Up & Fastest Solver, Region XI IT Olympiad</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
