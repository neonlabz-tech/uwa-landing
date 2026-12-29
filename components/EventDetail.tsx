"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import PageBanner from "./PageBanner";
import Photo from "./Photo";
import Reveal from "./Reveal";
import Kolam from "./Kolam";
import EventCard from "./EventCard";
import MeetingInfo from "./MeetingInfo";
import { useLang } from "./LangProvider";
import { allEvents, t } from "@/lib/site";

export default function EventDetail({ slug }: { slug: string }) {
  const { lang } = useLang();
  const e = allEvents.find((x) => x.slug === slug)!;
  const related = allEvents.filter((x) => x.slug !== slug && x.tag.en === e.tag.en).concat(allEvents.filter((x) => x.tag.en !== e.tag.en)).slice(0, 3);
  return (
    <>
      <PageBanner title={e.title} sub={e.tag} icon={e.icon} />
      <section className="section ivory">
        <Link href="/events" className="back">{t.back[lang]}</Link>
        <div className="split">
          <Reveal><Photo src={e.img} icon={e.icon} alt={e.title.en} className="wide" tone={e.n} kind={e.kind} /></Reveal>
          <div>
            <motion.span className="chip lg" initial={{ scale: 0 }} animate={{ scale: 1 }}>{e.tag[lang]}</motion.span>
            <Reveal><h2 className="sec-title">{e.title[lang]}</h2></Reveal>
            <Kolam />
            <Reveal delay={0.1}><p className="lead">{e.desc[lang]}</p></Reveal>
            {e.long && <Reveal delay={0.15}><p className="lead ev-long">{e.long[lang]}</p></Reveal>}
          </div>
        </div>
      </section>
      {slug === "common-meeting" && <MeetingInfo />}
      <section className="section sandal">
        <Reveal><h2 className="sec-title">{t.related[lang]}</h2></Reveal>
        <div className="grid">{related.map((r, i) => <EventCard key={r.slug} e={r} i={i} />)}</div>
      </section>
    </>
  );
}
