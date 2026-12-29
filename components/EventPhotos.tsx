"use client";
import { useEffect, useState } from "react";
import Reveal from "./Reveal";
import { useLang } from "./LangProvider";
import { t, T } from "@/lib/site";

/** Extra photos of one event: /images/events/<slug>-1.jpg, -2.jpg ... Click a photo to see it full size. */
export default function EventPhotos({ slug, count, title }: { slug: string; count: number; title: T }) {
  const { lang } = useLang();
  const [sel, setSel] = useState<number | null>(null);
  const src = (i: number) => `/images/events/${slug}-${i + 1}.jpg`;
  useEffect(() => {
    if (sel === null) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSel(null);
      if (e.key === "ArrowRight") setSel((sel + 1) % count);
      if (e.key === "ArrowLeft") setSel((sel + count - 1) % count);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [sel, count]);
  return (
    <section className="section ivory evp">
      <Reveal><h2 className="sec-title">{t.photos[lang]}</h2></Reveal>
      <div className="evp-grid">
        {Array.from({ length: count }, (_, i) => (
          <button key={i} type="button" onClick={() => setSel(i)} aria-label={`${title[lang]} ${i + 1}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src(i)} alt={`${title[lang]} ${i + 1}`} loading="lazy" />
          </button>
        ))}
      </div>
      {sel !== null && (
        <div className="evp-box" role="dialog" aria-modal="true" aria-label={title[lang]} onClick={() => setSel(null)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src(sel)} alt={`${title[lang]} ${sel + 1}`} onClick={(e) => e.stopPropagation()} />
          <button type="button" className="x" autoFocus aria-label="Close" onClick={() => setSel(null)}>✕</button>
          <button type="button" className="p" aria-label="Previous" onClick={(e) => { e.stopPropagation(); setSel((sel + count - 1) % count); }}>‹</button>
          <button type="button" className="n" aria-label="Next" onClick={(e) => { e.stopPropagation(); setSel((sel + 1) % count); }}>›</button>
        </div>
      )}
    </section>
  );
}
