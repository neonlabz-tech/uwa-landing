"use client";
import Link from "next/link";
import EventIcon from "./EventIcon";
import Photo from "./Photo";
import { useLang } from "./LangProvider";
import type { EventItem } from "@/lib/site";

/** Photo card of one event: used in the grid of the Events page and under "More events". */
export default function EventTile({ e }: { e: EventItem }) {
  const { lang } = useLang();
  return (
    <Link href={`/events/${e.slug}`} className="evl-card">
      <Photo src={e.img} alt="" kind={e.kind} pos={e.pos} />
      <span className="evl-ico"><EventIcon kind={e.kind} /></span>
      <span className="evl-t">
        <span><b>{e.title[lang]}</b><small>{e.desc[lang]}</small></span>
        <i aria-hidden><svg viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8" /></svg></i>
      </span>
    </Link>
  );
}
