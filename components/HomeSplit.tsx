"use client";
import Link from "next/link";
import Reveal from "./Reveal";
import Kolam from "./Kolam";
import Photo from "./Photo";
import PillarShowcase from "./PillarShowcase";
import { useLang } from "./LangProvider";
import { gallery, t } from "@/lib/site";

function Col({ dir, list }: { dir: "up" | "down"; list: typeof gallery }) {
  return (
    <div className={`vg-col ${dir}`}>
      <div className="vg-track">
        {[0, 1].map((rep) => (
          <div className="vg-set" key={rep}>
            {list.map((g, i) => (
              <Link href="/gallery" key={i} tabIndex={-1} className="vg-chip"><Photo src={g.src} icon={g.icon} alt={g.caption.en} tone={i} className="sq" /></Link>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/** Two columns per side, moving in opposite directions. */
function Side({ first, list, single = false }: { first: "up" | "down"; list: typeof gallery; single?: boolean }) {
  const other = first === "up" ? "down" : "up";
  const shifted = [...list.slice(2), ...list.slice(0, 2)];
  return (
    <div className={`vside${single ? " one" : ""}`} aria-hidden>
      <Col dir={first} list={list} />
      {!single && <Col dir={other} list={shifted} />}
    </div>
  );
}

/** Desktop only: memories gallery scrolls on both sides (opposite directions) while the three pillars orbit in the centre. */
export default function HomeSplit() {
  const { lang } = useLang();
  return (
    <section className="section ivory split3">
      <Side first="up" list={gallery} single />
      <div className="sp-mid">
        <Reveal><h2 className="sec-title">{t.home.introTitle[lang]}</h2></Reveal>
        <Kolam />
        <PillarShowcase light />
        <Reveal>
          <div className="sp-more">
            <span>{t.home.galleryTitle[lang]}</span>
            <Link href="/gallery" className="btn maroon">{t.viewAll[lang]} →</Link>
          </div>
        </Reveal>
      </div>
      <Side first="down" list={[...gallery].reverse()} single />
    </section>
  );
}
