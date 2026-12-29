"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import PageBanner from "@/components/PageBanner";
import Photo from "@/components/Photo";
import Reveal from "@/components/Reveal";
import { useLang } from "@/components/LangProvider";
import { gallery, galleryNav, t } from "@/lib/site";

export default function Gallery() {
  const { lang } = useLang();
  const [sel, setSel] = useState<number | null>(null);
  return (
    <>
      <PageBanner title={galleryNav.label} sub={t.gallery.sub} icon="📸" />
      <section className="section ivory">
        <div className="masonry">
          {gallery.map((g, i) => (
            <Reveal key={i} delay={(i % 4) * 0.08}>
              <motion.button className="gitem" whileHover={{ scale: 1.03 }} onClick={() => setSel(i)}>
                <Photo src={g.src} icon={g.icon} alt={g.caption.en} tone={i} />
                <span className="cap">{g.caption[lang]}</span>
              </motion.button>
            </Reveal>
          ))}
        </div>
      </section>
      <AnimatePresence>
        {sel !== null && (
          <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSel(null)}>
            <motion.div className="lb-in" initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }} onClick={(e) => e.stopPropagation()}>
              <Photo src={gallery[sel].src} icon={gallery[sel].icon} alt={gallery[sel].caption.en} tone={sel} />
              <p>{gallery[sel].caption[lang]}</p>
              <button onClick={() => setSel(null)} aria-label="Close">✕</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
