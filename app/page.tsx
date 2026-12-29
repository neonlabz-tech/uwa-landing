"use client";
import { useEffect, useState } from "react";
import Reveal from "@/components/Reveal";
import Kolam from "@/components/Kolam";
import EventShowcase from "@/components/EventShowcase";
import HeroParallax from "@/components/HeroParallax";
import PillarShowcase from "@/components/PillarShowcase";
import Team from "@/components/Team";
import Memories from "@/components/Memories";
import HomeSplit from "@/components/HomeSplit";
import Counter from "@/components/Counter";
import { useLang } from "@/components/LangProvider";
import { stats } from "@/lib/content";
import { t } from "@/lib/site";

/** Half mandala (the maroon line-art one) on the sides of the stats band */
function SideMandala({ side }: { side: "l" | "r" }) {
  return (
    <div className={`sm sm-${side}`} aria-hidden>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="sm-spin" src="/images/patterns/mandala-line.webp" alt="" />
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

  return (
    <>
      <HeroParallax />
      <EventShowcase />

      {wide ? <HomeSplit /> : (
      <section className="section tri-sec">
        <Reveal><h2 className="sec-title">{t.home.introTitle[lang]}</h2></Reveal>
        <Kolam light />
        <PillarShowcase />
      </section>
      )}

      <section className="stats">
        <SideMandala side="l" /><SideMandala side="r" />
        {stats.map((st, i) => (
          <Reveal key={i} delay={0.12 * i}>
            <div className="stat" data-text={st.label[lang]} style={{ ["--r" as string]: [-15, 5, 25][i] }}><div className="stat-n">{st.n < 10 ? "0" : ""}<Counter to={st.n} />{i === 2 ? "+" : ""}</div><div>{st.label[lang]}</div></div>
          </Reveal>
        ))}
      </section>

      <Team />
      <Memories />
    </>
  );
}
