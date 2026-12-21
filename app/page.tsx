"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Reveal from "@/components/Reveal";
import Mandala from "@/components/Mandala";
import Petals from "@/components/Petals";
import Kolam from "@/components/Kolam";
import Gopuram from "@/components/Gopuram";
import Marquee from "@/components/Marquee";
import EventShowcase from "@/components/EventShowcase";
import HeroParallax from "@/components/HeroParallax";
import PillarShowcase from "@/components/PillarShowcase";
import HomeSplit from "@/components/HomeSplit";
import Counter from "@/components/Counter";
import EventCard from "@/components/EventCard";
import Photo from "@/components/Photo";
import { SlideBackground, SlideText, useSlideIndex } from "@/components/HeroSlides";
import { useLang } from "@/components/LangProvider";
import { ui, stats } from "@/lib/content";
import { allEvents, gallery, org, t } from "@/lib/site";

const pillarIcons = ["🖋️", "🎶", "💃"];

/** Half mandala (the maroon line-art one) on the sides of the stats band */
function SideMandala({ side }: { side: "l" | "r" }) {
  return (
    <div className={`sm sm-${side}`} aria-hidden>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="sm-spin" src="/images/mandala-line.webp" alt="" />
    </div>
  );
}

export default function Home() {
  const { lang } = useLang();
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1200px)");
    const f = () => setWide(mq.matches);
    f(); mq.addEventListener("change", f);
    return () => mq.removeEventListener("change", f);
  }, []);
  const [slide, setSlide] = useSlideIndex();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 90]);
  const gy = useTransform(scrollY, [0, 600], [0, -40]);

  return (
    <>
      <HeroParallax />
      <Marquee />
      <EventShowcase />

      {wide ? <HomeSplit /> : (
      <section className="section tri-sec">
        <Reveal><h2 className="sec-title">{t.home.introTitle[lang]}</h2></Reveal>
        <Kolam light />
        {/* intro paragraph - commented out
        <Reveal delay={0.1}><p className="lead">{ui.about.body[lang]}</p></Reveal>
        */}
        <PillarShowcase />
        {/* "Read more" button - commented out
        <Reveal><Link href="/about" className="btn maroon">{t.readMore[lang]} →</Link></Reveal>
        */}
      </section>
      )}

      <section className="stats">
        <SideMandala side="l" /><SideMandala side="r" />
        <Petals />
        {stats.map((st, i) => (
          <Reveal key={i} delay={0.12 * i}>
            <div className="stat" data-text={st.label[lang]} style={{ ["--r" as string]: [-15, 5, 25][i] }}><div className="stat-n">{st.n < 10 ? "0" : ""}<Counter to={st.n} />{i === 2 ? "+" : ""}</div><div>{st.label[lang]}</div></div>
          </Reveal>
        ))}
      </section>

      {/* Featured Events section - commented out (restore by removing this comment)
      <section className="section sandal">
        <Reveal><h2 className="sec-title">{t.home.eventsTitle[lang]}</h2></Reveal>
        <Kolam />
        <div className="grid">
          {allEvents.slice(0, 6).map((e, i) => <EventCard key={e.slug} e={e} i={i} />)}
        </div>
        <Reveal><Link href="/events" className="btn maroon">{t.viewAll[lang]} →</Link></Reveal>
      </section>
      */}

      {!wide && (
      <section className="section ivory">
        <Reveal><h2 className="sec-title">{t.home.galleryTitle[lang]}</h2></Reveal>
        <Kolam />
        <div className="gal-marq">
          <div className="gal-track">
            {[0, 1, 2, 3].map((rep) => (
              <div className="gal-set" key={rep} aria-hidden={rep > 1}>
                {gallery.map((g, i) => (
                  <Link href="/gallery" key={i} className="gal-chip"><Photo src={g.src} icon={g.icon} alt={g.caption.en} tone={i} className="sq" /></Link>
                ))}
              </div>
            ))}
          </div>
        </div>
        <Reveal><Link href="/gallery" className="btn maroon">{t.viewAll[lang]} →</Link></Reveal>
      </section>
      )}
    </>
  );
}
