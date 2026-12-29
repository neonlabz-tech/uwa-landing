"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import Photo from "./Photo";
import Reveal from "./Reveal";
import { useLang } from "./LangProvider";
import { t, EventItem } from "@/lib/site";

export default function EventCard({ e, i = 0 }: { e: EventItem; i?: number }) {
  const { lang } = useLang();
  return (
    <Reveal delay={(i % 3) * 0.1}>
      <motion.div whileHover={{ y: -10 }} transition={{ type: "spring", stiffness: 260, damping: 18 }} style={{ height: "100%" }}>
        <Link href={`/events/${e.slug}`} className="ecard">
          <Photo src={e.img} icon={e.icon} alt={e.title.en} tone={i} kind={e.kind} />
          <div className="ecard-b">
            <span className="chip">{e.tag[lang]}</span>
            <h3>{e.title[lang]}</h3>
            <p>{e.desc[lang]}</p>
            <span className="more">{t.readMore[lang]} →</span>
          </div>
          <span className="enum">{String(e.n).padStart(2, "0")}</span>
        </Link>
      </motion.div>
    </Reveal>
  );
}
