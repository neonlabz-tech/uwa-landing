"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/Reveal";
import Kolam from "@/components/Kolam";
import Photo from "@/components/Photo";
import { useState } from "react";
import { useLang } from "@/components/LangProvider";
import { ui } from "@/lib/content";
import { nav, t } from "@/lib/site";

const vids = ["/videos/iyal.mp4", "/videos/isai.mp4", "/videos/naadagam.mp4"];

const YT = "NJu31KAHIL4";

function HistoryVideo() {
  const { lang } = useLang();
  const [play, setPlay] = useState(false);
  const title = lang === "ta" ? "எங்கள் வரலாறு" : "Our History";
  return (
    <div className="yt-card">
      {play ? (
        <iframe className="yt-frame" src={`https://www.youtube-nocookie.com/embed/${YT}?autoplay=1&rel=0`} title={title}
          allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
      ) : (
        <button type="button" className="yt-poster" onClick={() => setPlay(true)} aria-label={title}
          style={{ backgroundImage: `url(https://i.ytimg.com/vi/${YT}/maxresdefault.jpg), url(https://i.ytimg.com/vi/${YT}/hqdefault.jpg)` }}>
          <span className="yt-shade" />
          <span className="yt-badge"><i>▶</i> YouTube</span>
          <span className="yt-play"><b>▶</b></span>
          <span className="yt-cap">
            <small>{lang === "ta" ? "காணொளி · முத்தமிழ் பண்பாட்டுக் கழகம்" : "Video · Muthamil Panpaattuk Kazhagam"}</small>
            <strong>{title}</strong>
          </span>
        </button>
      )}
    </div>
  );
}

export default function About() {
  const { lang } = useLang();
  return (
    <>
      <PageBanner title={nav[1].label} sub={t.about.sub} icon="📜" />
      <section className="section yt-sec">
        <Reveal><h2 className="sec-title">{lang === "ta" ? "எங்கள் வரலாறு" : "Our History"}</h2></Reveal>
        <Kolam />
        <Reveal delay={0.1}><HistoryVideo /></Reveal>
      </section>
      <section className="section ivory">
        <div className="split">
          <div>
            <Reveal><h2 className="sec-title">{t.about.storyTitle[lang]}</h2></Reveal>
            <Kolam />
            <Reveal delay={0.1}><p className="lead">{t.about.story[lang]}</p></Reveal>
          </div>
          <Reveal delay={0.2}><Photo src="/images/about.jpg" icon="🛕" alt="About us" className="tall" /></Reveal>
        </div>
      </section>
      <section className="section sandal">
        <Reveal><h2 className="sec-title">{t.about.pillarsTitle[lang]}</h2></Reveal>
        <Kolam />
        <div className="ab-cards">
          {ui.about.pillars.map((p, i) => (
            <Reveal key={i} delay={0.15 * i}>
              <motion.article className="ab-card" whileHover={{ y: -6 }}>
                <video className="ab-vid" src={vids[i]} autoPlay muted loop playsInline preload="metadata" />
                <div className="ab-shade" />
                <div className="ab-body">
                  <span className="ab-tag">{lang === "ta" ? p.en : p.ta}</span>
                  <h3>{lang === "ta" ? p.ta : p.en}</h3>
                  <p>{p.d[lang]}</p>
                  <Link href="/events" className="ab-link">{lang === "ta" ? "நிகழ்வுகள்" : "Explore"} →</Link>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="section ivory">
        <Reveal><h2 className="sec-title">{t.about.valuesTitle[lang]}</h2></Reveal>
        <Kolam />
        <ul className="points">
          {t.about.values.map((v, i) => <Reveal key={i} delay={0.1 * i}><li>{v[lang]}</li></Reveal>)}
        </ul>
      </section>
    </>
  );
}
