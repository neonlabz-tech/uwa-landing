"use client";
import { motion } from "framer-motion";
import Petals from "./Petals";
import Kolam from "./Kolam";
import Gopuram from "./Gopuram";
import { useLang } from "./LangProvider";
import type { T } from "@/lib/site";

export default function PageBanner({ title, sub, icon }: { title: T; sub?: T; icon: string }) {
  const { lang } = useLang();
  return (
    <section className="banner">
      <Petals />
      <div className="banner-g"><Gopuram fill="rgba(40,3,8,.5)" /></div>
      <motion.div className="banner-in" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
        <motion.div className="banner-icon" animate={{ rotate: [0, 8, -8, 0] }} transition={{ duration: 6, repeat: Infinity }}>{icon}</motion.div>
        <h1>{title[lang]}</h1>
        {sub && <p>{sub[lang]}</p>}
        <Kolam light />
      </motion.div>
    </section>
  );
}
