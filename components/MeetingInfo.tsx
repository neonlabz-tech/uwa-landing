"use client";
import Reveal from "./Reveal";
import Kolam from "./Kolam";
import { useLang } from "./LangProvider";
import { ui } from "@/lib/content";
import { t } from "@/lib/site";

/** Extra details shown only on the Common Meeting event page (moved from the old /meetings page). */
export default function MeetingInfo() {
  const { lang } = useLang();
  return (
    <section className="section ivory">
      <Reveal><p className="lead">{ui.meetings.body[lang]}</p></Reveal>
      <Reveal><h2 className="sec-title">{t.meetings.stepsTitle[lang]}</h2></Reveal>
      <Kolam />
      <ul className="steps">
        {ui.meetings.points.map((p, i) => <Reveal key={i} delay={0.12 * i}><li><span>{i + 1}</span>{p[lang]}</li></Reveal>)}
      </ul>
      <div className="info-cards" style={{ marginTop: 32 }}>
        <Reveal><div className="info"><h3>👥 {t.meetings.who[lang]}</h3><p>{t.meetings.whoBody[lang]}</p></div></Reveal>
        <Reveal delay={0.15}><div className="info"><h3>📅 {t.meetings.when[lang]}</h3><p>{t.meetings.whenBody[lang]}</p></div></Reveal>
      </div>
    </section>
  );
}
