"use client";
import Link from "next/link";
import Kolam from "./Kolam";
import Photo from "./Photo";
import { useLang } from "./LangProvider";
import { allEvents, t } from "@/lib/site";

/** The same events, in the same order, on every screen size. */
const shown = allEvents.slice(0, 6);

export default function EventShowcase() {
  const { lang } = useLang();
  return (
    <section className="showcase">
      <div className="ev-foot">
        <h2 className="sec-title light ev-title-below">{t.home.eventsTitle[lang]}</h2>
        <Kolam />
        <p className="ev-sub">{lang === "ta" ? "அனைத்து கலை வடிவங்களும் ஒரே களத்தில்" : "Every art form, on one stage"}</p>
      </div>
      <div className="evs">
        {shown.map((e, i) => (
          // phones: each card sticks a little lower than the one before it, so they stack while scrolling
          <Link key={e.slug} href={`/events/${e.slug}`} className="evs-card" style={{ ["--i" as string]: i }}>
            <Photo src={e.img} icon={e.icon} alt={e.title.en} tone={i} kind={e.kind} />
            <div className="evs-b">
              <span className="chip">{e.tag[lang]}</span>
              <h3>{e.title[lang]}</h3>
              <p>{e.desc[lang]}</p>
              <span className="more">{t.readMore[lang]} →</span>
            </div>
          </Link>
        ))}
      </div>
      <div className="stk-more ev-more"><Link href="/events" className="btn gold">{t.viewAll[lang]} →</Link></div>
    </section>
  );
}
