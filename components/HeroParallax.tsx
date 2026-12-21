"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import Petals from "./Petals";
import Gopuram from "./Gopuram";
import { SlideBackground, SlideText, useSlideIndex } from "./HeroSlides";
import { useLang } from "./LangProvider";
import { org, t } from "@/lib/site";

/**
 * Scroll-driven layered hero (like tamizhi.blog): the page stays pinned while the cut-out performers rise
 * out of the bottom and grow in front of the title, the temple silhouette drifts back and the title recedes.
 */
const heroSub = {
  ta: "இலங்கை ஊவா வெல்லஸ்ஸ பல்கலைக்கழகம்",
  en: "Uva Wellassa University of Sri Lanka",
};
const heroLine = {
  ta: "இயல், இசை, நாடகம் எனும் முத்தமிழின் பெருமையை பறைசாற்றி, தமிழ் பண்பாட்டின் கலை மரபினை நிலைநாட்டிட உதிக்கும் ஊவா வெல்லஸ்ஸ பல்கலைக்கழக முத்தமிழ் பண்பாட்டுக் கழகம்",
  en: "Proclaiming the glory of Muthamil - Iyal, Isai and Naadagam - and upholding the artistic heritage of Tamil culture: the Muthamil Cultural Society of Uva Wellassa University",
};

export default function HeroParallax() {
  const { lang } = useLang();
  const [slide, setSlide] = useSlideIndex();
  const track = useRef<HTMLDivElement>(null);
  const [mob, setMob] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width:1100px)");
    const f = () => setMob(mq.matches);
    f(); mq.addEventListener("change", f);
    return () => mq.removeEventListener("change", f);
  }, []);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.6 });

  // back layers move slowly, front layers move fast -> depth
  const gopY = useTransform(p, [0, 1], ["0%", "18%"]);
  const gopS = useTransform(p, [0, 1], [1, 1.12]);
  const mandalaS = useTransform(p, [0, 1], [1, 1.25]);
  const textY = useTransform(p, [0, 1], ["0px", mob ? "-20px" : "-40px"]);
  const textO = useTransform(p, [0, 1], [1, 0.85]);
  const leftY = useTransform(p, [0, 1], [mob ? "4%" : "48%", "16%"]);
  const leftS = useTransform(p, [0, 1], [1, mob ? 1 : 1.08]);
  const leftX = useTransform(p, [0, 1], [mob ? "0%" : "-3%", "0%"]);
  const rightY = useTransform(p, [0, 1], [mob ? "6%" : "48%", "18%"]);
  const rightS = useTransform(p, [0, 1], [1, mob ? 1 : 1.08]);
  const rightX = useTransform(p, [0, 1], [mob ? "0%" : "3%", "0%"]);
  const hint = useTransform(p, [0, 0.12], [1, 0]);

  return (
    <div className="hp-track" ref={track}>
      <section className="hp-stage">
        <SlideBackground idx={slide} />
        <motion.div className="hp-mandala" style={{ scale: mandalaS }}><img className="hp-mandala-img l" src="/images/mandala-hero.webp" alt="" aria-hidden /><img className="hp-mandala-img r" src="/images/mandala-hero.webp" alt="" aria-hidden /></motion.div>
        <Petals />
        <motion.div className="hp-gop" style={{ y: gopY, scale: gopS }}><Gopuram fill="rgba(35,3,8,.6)" /></motion.div>

        <motion.div className="hp-text" style={{ y: textY, opacity: textO }}>
          {/* hero logo hidden for now (header already shows it) - uncomment to bring it back:
          <motion.img src="/logo.jpg" alt="Muthamil Panpaattuk Kazhagam logo" className="hp-logo" initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} />
          */}
          {/* HERO v3 (matches mock-up): arch ornament, 2-line gold title, university line, lotus divider. Old h1/long line/slide text/buttons are commented out below. */}
          <svg className="hp-orn top" viewBox="0 0 400 90" aria-hidden><g fill="none" stroke="#e8b84a" strokeWidth="1.6" strokeLinecap="round"><path d="M4 80 H112 M288 80 H396"/><path d="M112 80 C 128 80, 140 62, 160 56 C 178 50, 182 40, 192 30 C 196 24, 200 14, 200 8 C 200 14, 204 24, 208 30 C 218 40, 222 50, 240 56 C 260 62, 272 80, 288 80"/><path d="M200 78 C 190 70, 188 58, 200 48 C 212 58, 210 70, 200 78 Z M200 78 C 184 74, 176 64, 180 56 C 190 58, 198 66, 200 78 Z M200 78 C 216 74, 224 64, 220 56 C 210 58, 202 66, 200 78 Z"/></g></svg>
          <motion.h1 className="hp-title" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8 }}>
            {lang === "ta" ? <>முத்தமிழ்<br />பண்பாட்டுக் கழகம்</> : org.name[lang]}
          </motion.h1>
          <motion.p className="hp-sub" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>{heroSub[lang]}</motion.p>
          <svg className="hp-orn bot" viewBox="0 0 420 40" aria-hidden><g fill="none" stroke="#e8b84a" strokeWidth="1.6" strokeLinecap="round"><path d="M6 20 H168 M252 20 H414"/><circle cx="176" cy="20" r="3.5"/><circle cx="244" cy="20" r="3.5"/></g><g fill="#e8b84a"><path d="M210 4 C 200 12, 198 22, 210 30 C 222 22, 220 12, 210 4 Z"/><path d="M210 31 C 196 28, 186 22, 188 12 C 200 14, 208 22, 210 31 Z"/><path d="M210 31 C 224 28, 234 22, 232 12 C 220 14, 212 22, 210 31 Z"/><path d="M210 32 C 192 32, 180 28, 176 20 C 190 20, 204 24, 210 32 Z"/><path d="M210 32 C 228 32, 240 28, 244 20 C 230 20, 216 24, 210 32 Z"/></g></svg>
          {/* old content (uncomment to restore):
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8 }}>{org.name[lang]}</motion.h1>
          <motion.p className="uni" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>{heroLine[lang]}</motion.p>
          <SlideText idx={slide} onPick={setSlide} />
          <motion.div className="cta" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}>
            <Link href="/events" className="btn gold">{t.hero.cta1[lang]}</Link>
            <Link href="/about" className="btn ghost">{t.hero.cta2[lang]}</Link>
          </motion.div>
          */}
        </motion.div>

        {/* foreground cut-outs */}
        <motion.div className="hp-fig left" style={{ y: leftY, x: leftX, scale: leftS }}>
          <motion.img src="/images/hero/dancers.webp" alt="Traditional stick-dance performers" animate={{ y: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} />
        </motion.div>
        <motion.div className="hp-fig right" style={{ y: rightY, x: rightX, scale: rightS }}>
          <motion.img src="/images/hero/troupe.webp" alt="Trident dance troupe" animate={{ y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.6 }} />
        </motion.div>

        <motion.div className="hp-hint" style={{ opacity: hint }} aria-hidden>↓</motion.div>
      </section>
    </div>
  );
}
