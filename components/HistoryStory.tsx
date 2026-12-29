"use client";
import { useEffect, useRef, useState } from "react";
import { useLang } from "./LangProvider";
import { malaiStory, mpkStory } from "@/lib/history";

const items = [
  { id: "malai", img: "/images/history/malai-thendral-logo.png", story: malaiStory, name: { ta: "மலைத்தென்றல்", en: "Malaithendral" }, title: { ta: "மலைத்தென்றல் வரலாறு", en: "History of Malaithendral: A Celebration of Culture and Unity" } },
  { id: "mpk", img: "/logo2.webp", story: mpkStory, name: { ta: "முத்தமிழ் பண்பாட்டுக் கழகம்", en: "Muthamil Panpaattuk Kazhagam" }, title: { ta: "முத்தமிழ் பண்பாட்டுக் கழக வரலாறு", en: "History of Muthamil Panpaattuk Kazhagam" } },
];

/** Malai Thendral -> MPK: two big cards. No text is shown until one is clicked; then that card grows and its full history opens. The texts are in lib/history.ts. */
export default function HistoryStory() {
  const { lang } = useLang();
  const [on, setOn] = useState<number | null>(null);
  const top = useRef<HTMLElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const it = on === null ? null : items[on];
  useEffect(() => {
    // keep the clicked card near the top of the screen, so the beginning of its text can be seen
    const c = on === null ? null : cards.current[on];
    if (!c) return;
    const y = c.getBoundingClientRect().top;
    if (y < 50 || y > window.innerHeight * 0.3) c.scrollIntoView({ behavior: y < 50 ? "auto" : "smooth", block: "start" });
  }, [on]);
  const close = () => { setOn(null); top.current?.scrollIntoView({ block: "start" }); };
  return (
    <section className="section hs" ref={top} aria-label={lang === "ta" ? "மலைத்தென்றல், முத்தமிழ் பண்பாட்டுக் கழக வரலாறு" : "History of Malaithendral and MPK"}>
      <div className={`hs-grid${on === null ? "" : ` on${on}`}`}>
        {items.map((x, i) => (
          <div key={x.id} className={`hs-card ${x.id}`} ref={(el) => { cards.current[i] = el; }}>
            <button type="button" aria-expanded={on === i} aria-controls="hs-panel" onClick={() => setOn(on === i ? null : i)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <span className="hs-logo"><img src={x.img} alt="" /></span>
              <span className="hs-foot">
                <span className="hs-name"><b>{x.name[lang]}</b></span>
                <i className="hs-plus" aria-hidden />
              </span>
            </button>
            {i === 1 && <span className="hs-link" aria-hidden><svg viewBox="0 0 24 24"><path d="M4 12h15M13 6l6 6-6 6" /></svg></span>}
          </div>
        ))}
        <div id="hs-panel" className="hs-panel">
          {it && (
            <article key={it.id}>
              <header>
                <h2>{it.title[lang]}</h2>
                <button type="button" className="hs-x" onClick={close}>{lang === "ta" ? "மூடு" : "Close"} <span aria-hidden>✕</span></button>
              </header>
              <div className="hs-text">
                {it.story[lang].map((p, i) => p.startsWith("# ") ? <h3 key={i}>{p.slice(2)}</h3> : <p key={i}>{p}</p>)}
                <button type="button" className="hs-x end" onClick={close}>{lang === "ta" ? "மூடு" : "Close"} <span aria-hidden>✕</span></button>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
