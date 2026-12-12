import type { Metadata, Viewport } from 'next';
import { Archivo_Black, Inter, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import { site } from '@/lib/data';
import './globals.css';

const display = Archivo_Black({ weight: '400', subsets: ['latin'], variable: '--f-display', display: 'swap' });
const sans = Inter({ subsets: ['latin'], variable: '--f-sans', display: 'swap' });
const serif = Instrument_Serif({ weight: '400', style: ['normal', 'italic'], subsets: ['latin'], variable: '--f-serif', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--f-mono', display: 'swap' });

const url = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: { default: `${site.short} — ${site.role}`, template: `%s · ${site.short}` },
  description: site.description,
  openGraph: {
    title: `${site.name} — ${site.role}`,
    description: site.tagline,
    url,
    siteName: site.name,
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: `${site.name} — ${site.role}`, description: site.tagline },
};

export const viewport: Viewport = { themeColor: '#0E0F12' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${serif.variable} ${mono.variable}`}>
      <body>
        <noscript>
          <style>{'.reveal__content{opacity:1}.reveal__bp{opacity:0}.loader{display:none}'}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
