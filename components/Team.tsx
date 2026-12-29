"use client";
import Reveal from "./Reveal";
import { useLang } from "./LangProvider";
import { leaders, members, team } from "@/lib/team";

/** Home page: executive committee of the year. Names and photos: lib/team.ts */
export default function Team() {
  const { lang } = useLang();
  return (
    <section className="team">
      <Reveal>
        <h2 className="sec-title">{team.title[lang]} <span>{team.year}</span></h2>
        <p className="team-p">{team.intro[lang]}</p>
      </Reveal>
      <ul className="tl">
        {leaders.map((p, i) => (
          <li key={p.name.en}>
            <Reveal delay={(i < 3 ? i : i - 3) * 0.08}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <div className="tl-pic"><img src={`/images/team/l${i + 1}.webp`} alt={p.name[lang]} loading="lazy" /></div>
              <div className="tl-t">
                <span className="tl-role">{p.role[lang]}</span>
                <b>{p.name[lang]}</b>
                {p.note && <small>{p.note[lang]}</small>}
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
      <Reveal><h3 className="tm-h">{team.membersTitle[lang]}</h3></Reveal>
      <ul className="tmg">
        {members.map((n, i) => (
          <li key={n.en}>
            <Reveal delay={(i % 5) * 0.05}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <figure><img src={`/images/team/m${i + 1}.webp`} alt="" loading="lazy" /><figcaption>{n[lang]}</figcaption></figure>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
