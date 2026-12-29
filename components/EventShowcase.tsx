"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView, useReducedMotion } from "framer-motion";
import Kolam from "./Kolam";
import Photo from "./Photo";
import EventIcon from "./EventIcon";
import { useLang } from "./LangProvider";
import { allEvents, t } from "@/lib/site";

/** The same events, in the same order, on every screen size. */
const shown = allEvents.slice(0, 6);

/** Poem above the section title: it types itself letter by letter, stays a few seconds, is erased and starts again.
 *  It runs only while it is on the screen. The poem is shown in Tamil in both languages. */
const poem = ["மருகா மறமது தணியா அறமென", "தயங்கா தாயவள் அளித்த விழியே", "முத்தமிழ் மொழியாம்!"]
  .map((l) => l.match(/.[\u0BBE-\u0BCD\u0BD7]*/gu) ?? []); // whole Tamil letters: a consonant together with its vowel sign
const total = poem.flat().length;

function Poem() {
  const calm = useReducedMotion();
  const ref = useRef<HTMLParagraphElement>(null);
  const seen = useInView(ref, { amount: 0.4 });
  const [n, setN] = useState(0); // letters typed so far
  useEffect(() => {
    if (!seen) return;
    if (calm) { setN(total); return; }
    let v = 0, back = false, id = 0;
    const step = () => {
      v += back ? -1 : 1;
      setN(v);
      let wait = back ? 28 : 85; // ms per letter: erasing is faster than typing
      if (v >= total) { back = true; wait = 4000; } // time to read the whole poem
      else if (v <= 0) { back = false; wait = 600; }
      id = window.setTimeout(step, wait);
    };
    id = window.setTimeout(step, 300);
    return () => clearTimeout(id);
  }, [seen, calm]);
  let from = 0;
  return (
    <section className="ev-intro" aria-label="முத்தமிழ் மொழியாம்">
    <p className="ev-poem" lang="ta" ref={ref}>
      {poem.map((letters, i) => {
        const k = Math.max(0, Math.min(letters.length, n - from)); // letters shown on this line
        const here = n >= from && (n < from + letters.length || i === poem.length - 1); // the cursor is on this line
        from += letters.length;
        // the untyped part keeps its place (invisible), so nothing on the page moves while typing
        return <span className="l" key={i}>{letters.slice(0, k).join("")}{here && <i aria-hidden />}<span className="rest">{letters.slice(k).join("")}</span>{" "}</span>;
      })}
    </p>
    </section>
  );
}

/**
 * Scrollspy: the event cards scroll while the list beside them (a strip above them on phones) stays in view
 * and marks the event at the middle of the screen. Picking a name in the list scrolls to its card.
 */
export default function EventShowcase() {
  const { lang } = useLang();
  const calm = useReducedMotion();
  const root = useRef<HTMLElement>(null);
  const rail = useRef<HTMLUListElement>(null);
  const [cur, setCur] = useState(0);

  // the sticky list starts right below the site header, whatever its height
  useEffect(() => {
    const nav = document.querySelector<HTMLElement>("header.nav");
    if (!nav) return;
    const f = () => root.current?.style.setProperty("--navh", `${nav.offsetHeight}px`);
    f();
    const ro = new ResizeObserver(f);
    ro.observe(nav);
    return () => ro.disconnect();
  }, []);

  // current event = the last card whose top has passed the middle of the screen (also right after a jump)
  useEffect(() => {
    const cards = Array.from(root.current?.querySelectorAll<HTMLElement>("[data-i]") ?? []);
    let raf = 0;
    const f = () => {
      raf = 0;
      const mid = window.innerHeight / 2;
      setCur(Math.max(0, cards.filter((c) => c.getBoundingClientRect().top <= mid).length - 1));
    };
    const on = () => { raf ||= requestAnimationFrame(f); };
    f();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, []);

  // phones: keep the current name visible in the sideways strip, without moving the page
  useEffect(() => {
    const ul = rail.current, li = ul?.children[cur] as HTMLElement | undefined;
    if (ul && li && ul.scrollWidth > ul.clientWidth) ul.scrollTo({ left: li.offsetLeft - (ul.clientWidth - li.offsetWidth) / 2, behavior: calm ? "auto" : "smooth" });
  }, [cur, calm]);

  return (
    <>
    <Poem />
    <section className="showcase" ref={root}>
      <div className="ev-foot">
        <h2 className="sec-title light ev-title-below">{t.home.eventsTitle[lang]}</h2>
        <Kolam />
        <p className="ev-sub">{lang === "ta" ? "அனைத்து கலை வடிவங்களும் ஒரே களத்தில்" : "Every art form, on one stage"}</p>
      </div>
      <div className="spy">
        <div className="spy-list">
          {shown.map((e, i) => (
            <article key={e.slug} id={`ev-${e.slug}`} data-i={i} className={`spy-card${i === cur ? " on" : ""}`}>
              <Link href={`/events/${e.slug}`}>
                <Photo src={e.img} alt={e.title.en} kind={e.kind} pos={e.pos} />
                <div className="spy-b">
                  <h3>{e.title[lang]}</h3>
                  <p>{e.desc[lang]}</p>
                  <span className="more">{t.readMore[lang]}</span>
                </div>
                <span className="spy-go" aria-hidden><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M9 7h8v8" /></svg></span>
              </Link>
            </article>
          ))}
        </div>
        <nav className="spy-rail" aria-label={t.home.eventsTitle[lang]}>
          <b>{t.home.eventsTitle[lang]}</b>
          <ul ref={rail}>
            {shown.map((e, i) => (
              <li key={e.slug}>
                <a href={`#ev-${e.slug}`} aria-current={i === cur ? "location" : undefined}
                  onClick={(ev) => { ev.preventDefault(); document.getElementById(`ev-${e.slug}`)?.scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" }); }}>
                  {i === cur && <motion.i layoutId="spy-bar" transition={calm ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }} />}
                  <EventIcon kind={e.kind} /><span>{e.title[lang]}</span>
                </a>
              </li>
            ))}
          </ul>
          <Link href="/events" className="btn maroon spy-all">{t.viewAll[lang]} →</Link>
        </nav>
      </div>
      <div className="spy-more"><Link href="/events" className="btn maroon">{t.viewAll[lang]} →</Link></div>
    </section>
    </>
  );
}
