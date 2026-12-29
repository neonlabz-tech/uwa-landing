"use client";
import EventsList from "@/components/EventsList";
import Reveal from "@/components/Reveal";
import { useLang } from "@/components/LangProvider";
import { nav, t } from "@/lib/site";

export default function Events() {
  const { lang } = useLang();
  return (
    <section className="ct evl">
      <div className="ct-top">
        <Reveal>
          <h1>{nav[2].label[lang]}</h1>
          <p className="ct-sub">{t.events.sub[lang]}</p>
        </Reveal>
        <div className="ct-art" aria-hidden>
          <i />
          {/* the dancer drawing (the file is named iyal) */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/pillars/iyal.webp" alt="" />
        </div>
      </div>
      <EventsList />
    </section>
  );
}
