"use client";
import { useEffect, useRef, useState } from "react";
import { useLang } from "./LangProvider";
import { malaiYears, t } from "@/lib/site";

const src = (i: number) => `/images/malai-thendral/${i + 1}.jpg`;

/** History page: Malai Thendral banners, oldest first, sliding from right to left. Visitors can also scroll: arrows, bar, swipe or mouse drag. Pictures: /public/images/malai-thendral/1.jpg, 2.jpg ... */
export default function MalaiYears() {
  const { lang } = useLang();
  const [sel, setSel] = useState<number | null>(null);
  const count = malaiYears.length;
  const view = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLInputElement>(null);
  const hold = useRef(0); // no automatic sliding before this time
  const open = useRef(false); // big picture is open
  const drag = useRef({ on: false, x: 0, left: 0, moved: false });
  open.current = sel !== null;
  const half = () => (view.current ? view.current.scrollWidth / 2 : 1); // the row is drawn twice so it never ends
  const wait = (ms = 3000) => { hold.current = Math.max(hold.current, performance.now() + ms); };

  useEffect(() => {
    const el = view.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let id = 0, last = performance.now(), pos = el.scrollLeft;
    const tick = (now: number) => {
      const dt = Math.min(now - last, 60);
      last = now;
      const w = el.scrollWidth / 2;
      if (now < hold.current || open.current || drag.current.on) pos = el.scrollLeft;
      else {
        if (!still) pos += (dt / 1000) * (el.clientWidth < 700 ? 55 : 85); // px per second
        if (pos >= w) pos -= w;
        if (Math.abs(el.scrollLeft - pos) >= 0.5) el.scrollLeft = pos;
      }
      if (bar.current && document.activeElement !== bar.current) bar.current.value = String(((el.scrollLeft % w) / w) * 100);
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, []);

  const go = (dir: 1 | -1) => {
    const el = view.current;
    if (!el) return;
    wait(4000);
    const w = half(), step = Math.max(260, el.clientWidth * 0.6);
    if (dir < 0 && el.scrollLeft < step) el.scrollLeft += w;
    else if (dir > 0 && el.scrollLeft >= w) el.scrollLeft -= w;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };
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
    <section className="section my" aria-label={t.about.yearsTitle[lang]}>
      <div className="my-view" ref={view}
        onWheel={() => wait()} onTouchStart={() => wait()} onTouchMove={() => wait()} onFocus={() => wait(5000)}
        onPointerDown={(e) => { if (e.pointerType === "mouse" && e.button === 0 && view.current) drag.current = { on: true, x: e.clientX, left: view.current.scrollLeft, moved: false }; }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d.on || !view.current) return;
          if (!d.moved && Math.abs(e.clientX - d.x) > 6) { d.moved = true; view.current.setPointerCapture(e.pointerId); }
          if (d.moved) view.current.scrollLeft = d.left - (e.clientX - d.x);
        }}
        onPointerUp={() => { drag.current.on = false; }} onPointerCancel={() => { drag.current.on = false; }}
        onClickCapture={(e) => { if (drag.current.moved) { e.stopPropagation(); e.preventDefault(); drag.current.moved = false; } }}>
        <div className="my-track">
          {[0, 1].map((rep) => (
            <div className="my-set" key={rep} aria-hidden={rep > 0 || undefined}>
              {malaiYears.map((y, i) => (
                <button type="button" key={i} className="my-card" tabIndex={rep > 0 ? -1 : undefined} onClick={() => setSel(i)} aria-label={y.label[lang]}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src(i)} width={y.w} height={y.h} alt="" draggable={false} />
                  <b>{y.label[lang]}</b>
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="my-ctl">
        <button type="button" aria-label={lang === "ta" ? "முந்தைய படங்கள்" : "Previous pictures"} onClick={() => go(-1)}>‹</button>
        <input ref={bar} type="range" min={0} max={99} step={0.1} defaultValue={0} aria-label={t.about.yearsTitle[lang]}
          onChange={(e) => { wait(4000); if (view.current) view.current.scrollLeft = (Number(e.target.value) / 100) * half(); }}
          onPointerUp={(e) => e.currentTarget.blur()} />
        <button type="button" aria-label={lang === "ta" ? "அடுத்த படங்கள்" : "Next pictures"} onClick={() => go(1)}>›</button>
      </div>
      {sel !== null && (
        <div className="evp-box" role="dialog" aria-modal="true" aria-label={malaiYears[sel].label[lang]} onClick={() => setSel(null)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src(sel)} alt={malaiYears[sel].label[lang]} onClick={(e) => e.stopPropagation()} />
          <button type="button" className="x" autoFocus aria-label="Close" onClick={() => setSel(null)}>✕</button>
          <button type="button" className="p" aria-label="Previous" onClick={(e) => { e.stopPropagation(); setSel((sel + count - 1) % count); }}>‹</button>
          <button type="button" className="n" aria-label="Next" onClick={(e) => { e.stopPropagation(); setSel((sel + 1) % count); }}>›</button>
        </div>
      )}
    </section>
  );
}
