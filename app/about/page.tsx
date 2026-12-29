"use client";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import MalaiYears from "@/components/MalaiYears";
import HistoryStory from "@/components/HistoryStory";
import Kolam from "@/components/Kolam";
import { useState } from "react";
import { useLang } from "@/components/LangProvider";
import { ui } from "@/lib/content";
import { t } from "@/lib/site";

// same drawings as the home page (iyal = quill, naadagam = dancer: the files are named the other way round)
const emblems = ["/images/pillars/naadagam.webp", "/images/pillars/isai.webp", "/images/pillars/iyal.webp"];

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
    <div className="hist">
      <MalaiYears />
      <section className="section yt-sec">
        <Reveal><h1 className="sec-title">{lang === "ta" ? "வரலாற்றுப் பார்வை" : "A Look at Our History"}</h1></Reveal>
        <Reveal delay={0.1}><HistoryVideo /></Reveal>
      </section>
      <HistoryStory />
      <section className="section sandal">
        <Reveal><h2 className="sec-title">{t.about.pillarsTitle[lang]}</h2></Reveal>
        <Kolam />
        <div className="tm-cards">
          {ui.about.pillars.map((p, i) => (
            <Reveal key={i} delay={0.1 * i}>
              <Link href="/events" className="tm-card">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <span className="tm-pic"><img src={emblems[i]} alt="" /></span>
                <h3>{p[lang].split(" · ")[0]}</h3>
                <p>{p.d[lang]}</p>
                <b>{lang === "ta" ? "நிகழ்வுகள்" : "Explore"} →</b>
              </Link>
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
    </div>
  );
}
