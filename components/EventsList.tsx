"use client";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import EventCard from "./EventCard";
import { useLang } from "./LangProvider";
import { allEvents, t } from "@/lib/site";

export default function EventsList() {
  const { lang } = useLang();
  const [cat, setCat] = useState("all");
  const cats = useMemo(() => {
    const m = new Map<string, { ta: string; en: string }>();
    allEvents.forEach((e) => m.set(e.tag.en, e.tag));
    return Array.from(m.entries());
  }, []);
  const list = cat === "all" ? allEvents : allEvents.filter((e) => e.tag.en === cat);
  return (
    <>
      <div className="filters">
        <button className={cat === "all" ? "on" : ""} onClick={() => setCat("all")}>{t.all[lang]}</button>
        {cats.map(([k, v]) => <button key={k} className={cat === k ? "on" : ""} onClick={() => setCat(k)}>{v[lang]}</button>)}
      </div>
      <motion.div layout className="grid">
        <AnimatePresence mode="popLayout">
          {list.map((e, i) => (
            <motion.div key={e.slug} layout style={{ height: "100%" }} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
              <EventCard e={e} i={i} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
