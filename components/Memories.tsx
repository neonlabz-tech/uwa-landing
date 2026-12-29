"use client";
import Link from "next/link";
import Reveal from "./Reveal";
import Kolam from "./Kolam";
import Photo from "./Photo";
import { useLang } from "./LangProvider";
import { links } from "@/lib/content";
import { gallery, t } from "@/lib/site";

/** Last block of the home page, just above the footer: short text and sliding photos. Each photo opens the society's Facebook page. */
export default function Memories() {
  const { lang } = useLang();
  return (
    <section className="section ivory center memories">
      <Reveal><h2 className="sec-title">{t.home.galleryTitle[lang]}</h2></Reveal>
      <Kolam />
      <Reveal delay={0.1}><h3 className="mem-h">{t.home.ctaTitle[lang]}</h3><p className="mem-p">{t.home.ctaBody[lang]}</p></Reveal>
      <div className="gal-marq">
        <div className="gal-track">
          {[0, 1].map((rep) => (
            <div className="gal-set" key={rep} aria-hidden={rep > 0 || undefined}>
              {gallery.map((g, i) => (
                <a href={links.facebookMPK} target="_blank" rel="noopener noreferrer" key={i} className="gal-chip" tabIndex={rep > 0 ? -1 : undefined} aria-label={`${g.caption[lang]} - Facebook`}>
                  <Photo src={g.src} alt={g.caption.en} pos={g.pos} className="sq" />
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
      <Link href="/events" className="btn maroon">{t.allEvents[lang]} →</Link>
    </section>
  );
}
