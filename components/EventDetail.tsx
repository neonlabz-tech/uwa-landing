"use client";
import Link from "next/link";
import Photo from "./Photo";
import Reveal from "./Reveal";
import EventIcon from "./EventIcon";
import EventPhotos from "./EventPhotos";
import EventTile from "./EventTile";
import MeetingInfo from "./MeetingInfo";
import { Facebook } from "./Icons";
import { useLang } from "./LangProvider";
import { links } from "@/lib/content";
import { allEvents, t } from "@/lib/site";

export default function EventDetail({ slug }: { slug: string }) {
  const { lang } = useLang();
  const e = allEvents.find((x) => x.slug === slug)!;
  const related = [...allEvents.slice(e.n), ...allEvents.slice(0, e.n - 1)].slice(0, 3); // the next three events
  return (
    <div className="evd">
      <section className="evd-top">
        <Link href="/events" className="evd-back">{t.back[lang]}</Link>
        <div className="evd-main">
          <Reveal><Photo src={e.img} alt={e.title[lang]} kind={e.kind} pos={e.pos} /></Reveal>
          <Reveal delay={0.1}>
            <span className="evd-ico"><EventIcon kind={e.kind} /></span>
            <h1>{e.title[lang]}</h1>
            <p className="evd-desc">{e.desc[lang]}</p>
            {e.long && <p className="evd-long">{e.long[lang]}</p>}
            <a className="evd-fb" href={links.facebookMPK} target="_blank" rel="noopener noreferrer"><Facebook />{t.seeFacebook[lang]}</a>
          </Reveal>
        </div>
      </section>
      {e.photos && <EventPhotos slug={slug} count={e.photos} title={e.title} />}
      {slug === "common-meeting" && <MeetingInfo />}
      <section className="evd-more">
        <Reveal><h2 className="sec-title">{t.related[lang]}</h2></Reveal>
        <div className="evd-grid">{related.map((r, i) => <Reveal key={r.slug} delay={i * 0.08}><EventTile e={r} /></Reveal>)}</div>
      </section>
    </div>
  );
}
