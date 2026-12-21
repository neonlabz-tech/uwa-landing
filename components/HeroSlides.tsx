"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { slides } from "@/lib/content";
import { useLang } from "./LangProvider";

export function SlideBackground({ idx }: { idx: number }) {
  return (
    <AnimatePresence>
      <motion.div key={idx} className="slide-bg" style={{ background: slides[idx].bg }}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.4 }} />
    </AnimatePresence>
  );
}

export function useSlideIndex() {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((x) => (x + 1) % slides.length), 4500); return () => clearInterval(t); }, []);
  return [i, setI] as const;
}

export function SlideText({ idx, onPick }: { idx: number; onPick: (i: number) => void }) {
  const { lang } = useLang();
  return (
    <div className="slide-text">
      <AnimatePresence mode="wait">
        <motion.div key={idx} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -24 }} transition={{ duration: 0.6 }}>
          <div className="slide-word">{slides[idx].word[lang]}</div>
          <div className="slide-line">{slides[idx].line[lang]}</div>
        </motion.div>
      </AnimatePresence>
      <div className="dots">
        {slides.map((_, i) => <button key={i} aria-label={`Slide ${i + 1}`} className={i === idx ? "on" : ""} onClick={() => onPick(i)} />)}
      </div>
    </div>
  );
}
