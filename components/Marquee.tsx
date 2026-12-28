"use client";
import { allEvents } from "@/lib/site";
import { useLang } from "./LangProvider";

export default function Marquee() {
  const { lang } = useLang();
  const items = [...allEvents, ...allEvents];
  return (
    <div className="marquee" aria-hidden>
      <div className="marquee-track">
        {items.map((e, i) => <span key={i}>✦ {e.title[lang]}</span>)}
      </div>
    </div>
  );
}
