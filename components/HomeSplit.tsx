"use client";
import Reveal from "./Reveal";
import Kolam from "./Kolam";
import Photo from "./Photo";
import PillarShowcase from "./PillarShowcase";
import { useLang } from "./LangProvider";
import { links } from "@/lib/content";
import { gallery, t } from "@/lib/site";

function Col({ dir, list }: { dir: "up" | "down"; list: typeof gallery }) {
  return (
    <div className={`vg-col ${dir}`}>
      <div className="vg-track">
        {[0, 1].map((rep) => (
          <div className="vg-set" key={rep}>
            {list.map((g, i) => (
              <a href={links.facebookMPK} target="_blank" rel="noopener noreferrer" key={i} tabIndex={-1} className="vg-chip"><Photo src={g.src} alt={g.caption.en} pos={g.pos} className="sq" /></a>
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

/** The three pillars orbit in the centre. Desktop also has photos scrolling on both sides (hidden on smaller screens). */
export default function HomeSplit() {
  const { lang } = useLang();
  return (
    <section className="section ivory split3">
      <Side first="up" list={gallery} single />
      <div className="sp-mid">
        <Reveal><h2 className="sec-title">{t.home.introTitle[lang]}</h2></Reveal>
        <Kolam />
        <PillarShowcase light />
      </div>
      <Side first="down" list={[...gallery.slice(gallery.length / 2), ...gallery.slice(0, gallery.length / 2)].reverse()} single />
    </section>
  );
}
