// AI artwork at the end of the work section (home page only): a horizontal strip of tiles
// in their own aspect ratios that scrolls sideways like the case slider (drag, swipe or arrows).
// Data: src/data/aiVisuals.json — frames in display order.
import React, { useEffect, useRef } from 'react';
import data from '../data/aiVisuals.json';

const UI = { en: { prev: 'prev', next: 'next', hint: 'drag or click' }, de: { prev: 'zurück', next: 'weiter', hint: 'ziehen oder klicken' } };
const srcSet = (im) => im.w.map((w, i) => `${im.src}-${[800, 1600][i]}.webp ${w}w`).join(', ');
const Arrow = ({ flip }) => (
  <svg aria-hidden="true" viewBox="0 0 16 16" style={{ width: '.8em', height: '.8em', transform: flip ? 'rotate(180deg)' : undefined }}>
    <path d="M2.5 8h11M8.5 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="square" strokeLinejoin="round" />
  </svg>
);

export default function AiVisuals({ lang = 'en' }) {
  const t = UI[lang] || UI.en;
  const sc = useRef(null);
  useEffect(() => {
    const el = sc.current; if (!el) return;
    let down = null;
    const pd = (e) => { if (e.pointerType !== 'mouse') return; down = { x: e.clientX, l: el.scrollLeft }; el.style.scrollSnapType = 'none'; el.style.cursor = 'grabbing'; };
    const pm = (e) => { if (down) el.scrollLeft = down.l - (e.clientX - down.x); };
    const pu = () => { if (!down) return; down = null; el.style.cursor = ''; el.style.scrollSnapType = ''; };
    el.addEventListener('pointerdown', pd); window.addEventListener('pointermove', pm); window.addEventListener('pointerup', pu);
    return () => { el.removeEventListener('pointerdown', pd); window.removeEventListener('pointermove', pm); window.removeEventListener('pointerup', pu); };
  }, []);
  const step = (dir) => { const el = sc.current; if (el) el.scrollBy({ left: dir * el.clientWidth * 0.6, behavior: 'smooth' }); };
  return (
    <div className="aiv">
      <div className="aiv-bar">
        <span className="aiv-label">(ai artwork) <span className="aiv-hint">{t.hint}</span></span>
        <span className="aiv-nav">
          <button type="button" onClick={() => step(-1)} aria-label={t.prev}><Arrow flip /> {t.prev}</button>
          <button type="button" onClick={() => step(1)} aria-label={t.next}>{t.next} <Arrow /></button>
        </span>
      </div>
      <ul className="aiv-strip" ref={sc} data-scroller="1">
        {data.frames.map((im) => (
          <li key={im.src} className="aiv-tile" style={{ aspectRatio: im.ratio }}>
            <img src={`${im.src}-800.webp`} srcSet={srcSet(im)} sizes="(max-width: 900px) 80vw, 40vw" alt={im.alt[lang]} loading="lazy" decoding="async" draggable={false} />
          </li>
        ))}
      </ul>
    </div>
  );
}
