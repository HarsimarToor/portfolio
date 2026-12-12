'use client';

import { useEffect, useState } from 'react';

const RAMP = ' .:-=+*#%@';

// Turns the cut-out photo into text art in the browser, so the X-ray always matches the real photo.
export default function AsciiPortrait({ src, cols = 70, rows = 58 }: { src: string; cols?: number; rows?: number }) {
  const [text, setText] = useState('');

  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.decoding = 'async';
    img.src = src;
    img.onload = () => {
      if (cancelled) return;
      const canvas = document.createElement('canvas');
      canvas.width = cols;
      canvas.height = rows;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, cols, rows);
      const { data } = ctx.getImageData(0, 0, cols, rows);

      // Stretch brightness across the visible pixels so the face reads clearly.
      let lo = 255;
      let hi = 0;
      for (let i = 0; i < data.length; i += 4) {
        if (data[i + 3] < 110) continue;
        const l = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
        if (l < lo) lo = l;
        if (l > hi) hi = l;
      }
      const span = Math.max(1, hi - lo);
      const lines: string[] = [];
      for (let y = 0; y < rows; y++) {
        let line = '';
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4;
          if (data[i + 3] < 110) {
            line += ' ';
            continue;
          }
          const l = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2] - lo) / span;
          line += RAMP[1 + Math.min(8, Math.floor(l * 9))];
        }
        lines.push(line.replace(/\s+$/, ''));
      }
      setText(lines.join('\n'));
    };
    return () => {
      cancelled = true;
    };
  }, [src, cols, rows]);

  return (
    <pre className="ascii" aria-hidden="true">
      {text}
    </pre>
  );
}
