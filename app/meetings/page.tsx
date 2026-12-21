"use client";
import { motion } from "framer-motion";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/Reveal";
import Kolam from "@/components/Kolam";
import Photo from "@/components/Photo";
import { useLang } from "@/components/LangProvider";
import { ui } from "@/lib/content";
import { nav, t } from "@/lib/site";

export default function Meetings() {
  const { lang } = useLang();
  return (
    <>
      <PageBanner title={nav[3].label} sub={t.meetings.sub} icon="🤝" />
      <section className="section ivory">
        <div className="split">
          <div>
            <Reveal><p className="lead">{ui.meetings.body[lang]}</p></Reveal>
            <Reveal><h2 className="sec-title">{t.meetings.stepsTitle[lang]}</h2></Reveal>
            <Kolam />
            <ul className="steps">
              {ui.meetings.points.map((p, i) => (
                <Reveal key={i} delay={0.12 * i}>
                  <li><motion.span whileHover={{ rotate: 360 }} transition={{ duration: 0.6 }}>{i + 1}</motion.span>{p[lang]}</li>
                </Reveal>
              ))}
            </ul>
          </div>
          <Reveal delay={0.2}><Photo src="/images/meeting.jpg" icon="🤝" alt="Common meeting" className="tall" tone={1} /></Reveal>
        </div>
      </section>
      <section className="section sandal">
        <div className="info-cards">
          <Reveal><div className="info"><h3>👥 {t.meetings.who[lang]}</h3><p>{t.meetings.whoBody[lang]}</p></div></Reveal>
          <Reveal delay={0.15}><div className="info"><h3>📅 {t.meetings.when[lang]}</h3><p>{t.meetings.whenBody[lang]}</p></div></Reveal>
        </div>
      </section>
    </>
  );
}
