"use client";
import Kolam from "./Kolam";
import { createRef, RefObject, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLang } from "./LangProvider";
import { allEvents, t } from "@/lib/site";

const FALLBACK = "/images/campus.jpg";
const TOP = 84;   // px: sticky top of the first card (below the navbar)
const STEP = 12;  // px: how much lower each later card sticks, so every earlier card leaves a thin step showing

/** The event's own photo when it exists, otherwise the campus photo. */
function useImg(src: string) {
  const [url, setUrl] = useState(FALLBACK);
  useEffect(() => {
    const im = new window.Image();
    im.onload = () => setUrl(src);
    im.onerror = () => setUrl(FALLBACK);
    im.src = src;
  }, [src]);
  return url;
}

const shown = allEvents.slice(0, 4); // mobile: events 1-4 are stacked here
const accShown = allEvents.slice(0, 7); // desktop accordion: events 1-7 (middle one open by default: 3 | open | 3)
const MID = 3;
type Ev = (typeof allEvents)[number];

function StackCard({ e, i, total, wrapRef, nextRef }: { e: Ev; i: number; total: number; wrapRef: RefObject<HTMLDivElement>; nextRef: RefObject<HTMLDivElement> | null }) {
  const { lang } = useLang();
  const url = useImg(e.img);
  // As the NEXT card rides up over this one, this card shrinks slightly from its top edge and dims.
  const { scrollYProgress } = useScroll({ target: nextRef ?? wrapRef, offset: ["start end", "start 0.2"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, nextRef ? 0.94 : 1]);
  const dim = useTransform(scrollYProgress, [0, 1], [0, nextRef ? 0.45 : 0]);

  return (
    <div ref={wrapRef} className="stk-wrap" style={{ top: TOP + i * STEP, zIndex: i + 1 }}>
      <motion.article className="stk-card" style={{ scale, transformOrigin: "top center" }}>
        <div className="stk-img" style={{ backgroundImage: `url(${url})` }} />
        <div className="sc-shade" />
        <div className="sc-top">
          <span className="chip">{t.home.eventsTitle[lang]}</span>
          <span className="chip alt">{e.tag[lang]}</span>
        </div>
        <div className="sc-info">
          <div className="sc-n">{String(i + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</div>
          <h3>{e.title[lang]}</h3>
          <p>{e.desc[lang]}</p>
          <Link href={`/events/${e.slug}`} className="btn gold">{t.readMore[lang]} →</Link>
        </div>
        <motion.div className="stk-dim" style={{ opacity: dim }} />
      </motion.article>
    </div>
  );
}

/** Desktop accordion: hovered card widens, the others fold into narrow vertical strips. */
function AccCard({ e, i, total, active, onOn }: { e: Ev; i: number; total: number; active: boolean; onOn: () => void }) {
  const { lang } = useLang();
  const url = useImg(e.img);
  return (
    <article className={"acc-card" + (active ? " on" : "")} onMouseEnter={onOn} onFocus={onOn} onClick={onOn} tabIndex={0}>
      <div className="acc-img" style={{ backgroundImage: `url(${url})` }} />
      <div className="acc-shade" />
      <div className="acc-label">{e.title[lang]}</div>
      <div className="acc-top">
        <span className="chip">{t.home.eventsTitle[lang]}</span>
        <span className="chip alt">{e.tag[lang]}</span>
      </div>
      <div className="acc-info">
        <div className="sc-n">{String(i + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</div>
        <h3>{e.title[lang]}</h3>
        <p>{e.desc[lang]}</p>
        <Link href={`/events/${e.slug}`} className="btn gold">{t.readMore[lang]} →</Link>
      </div>
    </article>
  );
}

export default function EventShowcase() {
  const { lang } = useLang();
  const [act, setAct] = useState(MID);
  const refs = useMemo(() => shown.map(() => createRef<HTMLDivElement>()), []);
  return (
    <section className="showcase">
      <div className="ev-foot">
        <h2 className="sec-title light ev-title-below">{t.home.eventsTitle[lang]}</h2>
        <Kolam />
        <p className="ev-sub">{lang === "ta" ? "அனைத்து கலை வடிவங்களும் ஒரே களத்தில்" : "Every art form, on one stage"}</p>
      </div>
      <div className="acc" onMouseLeave={() => setAct(MID)}>
        {accShown.map((e, i) => <AccCard key={e.slug} e={e} i={i} total={accShown.length} active={act === i} onOn={() => setAct(i)} />)}
      </div>
      <div className="stk">
        {shown.map((e, i) => (
          <div key={e.slug} className="stk-item">
            <StackCard e={e} i={i} total={shown.length} wrapRef={refs[i]} nextRef={refs[i + 1] ?? null} />
            {i < shown.length - 1 && <div className="stk-gap" />}
          </div>
        ))}
        <div className="stk-end" />
      </div>
        <div className="stk-more ev-more"><Link href="/events" className="btn gold">{t.viewAll[lang]} →</Link></div>
    </section>
  );
}
