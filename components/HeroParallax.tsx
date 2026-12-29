"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useLang } from "./LangProvider";
import { org } from "@/lib/site";

/** Home page banner: the picture is the background (`.hp-stage` in globals.css), with the turning half mandala, the title and the university name on top. */
export default function HeroParallax() {
  const { lang } = useLang();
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
  const textY = useTransform(p, [0, 1], ["0px", mob ? "-20px" : "-40px"]);
  const textO = useTransform(p, [0, 1], [1, 0.85]);

  return (
    <div className="hp-track" ref={track}>
      <section className="hp-stage">
        <span className="hp-spin" aria-hidden><i /></span>
        <motion.div className="hp-text" style={{ y: textY, opacity: textO }}>
          <motion.h1 className="hp-title" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8 }}>
            {lang === "ta" ? <>முத்தமிழ்<br />பண்பாட்டுக் கழகம்</> : org.name[lang]}
          </motion.h1>
          <motion.p className="hp-sub" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>{org.uni[lang]}</motion.p>
          <svg className="hp-orn bot" viewBox="0 0 420 40" aria-hidden><g fill="none" stroke="#e8b84a" strokeWidth="1.6" strokeLinecap="round"><path d="M6 20 H168 M252 20 H414"/><circle cx="176" cy="20" r="3.5"/><circle cx="244" cy="20" r="3.5"/></g><g fill="#e8b84a"><path d="M210 4 C 200 12, 198 22, 210 30 C 222 22, 220 12, 210 4 Z"/><path d="M210 31 C 196 28, 186 22, 188 12 C 200 14, 208 22, 210 31 Z"/><path d="M210 31 C 224 28, 234 22, 232 12 C 220 14, 212 22, 210 31 Z"/><path d="M210 32 C 192 32, 180 28, 176 20 C 190 20, 204 24, 210 32 Z"/><path d="M210 32 C 228 32, 240 28, 244 20 C 230 20, 216 24, 210 32 Z"/></g></svg>
        </motion.div>
      </section>
    </div>
  );
}
