"use client";
import { ReactNode } from "react";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { useLang } from "@/components/LangProvider";
import { links } from "@/lib/content";
import { nav, t } from "@/lib/site";

const label = nav.find((n) => n.href === "/contact")!.label;

/** One icon set: 24px, same line thickness. */
const Ico = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{children}</svg>
);

export default function Contact() {
  const { lang } = useLang();
  const ways = [
    { id: "mail", title: t.contact.mail[lang], text: "mpkuwu@gmail.com", href: "mailto:mpkuwu@gmail.com", icon: <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M4 7.500l8 6 8-6" /></> },
    { id: "wa", title: "WhatsApp", text: "077 251 3768", href: "https://wa.me/94772513768", icon: <><path d="M3.500 20.500l1.300-4.300A8.500 8.500 0 1 1 8 19.300z" /><path d="M9 8.500c-.6 3 3.400 7 6.500 6.500l.6-1.900-2.200-1-1 .9c-1-.5-1.800-1.300-2.300-2.300l.9-1-1-2.100z" /></> },
    { id: "fb", title: t.contact.fbMPK[lang], text: "UWUMPK", href: links.facebookMPK, icon: <path d="M14 21v-7.500h2.800l.5-3.200H14V8.200c0-1 .5-1.700 1.800-1.700h1.500V3.600c-.6-.1-1.400-.2-2.200-.2-2.500 0-4.100 1.500-4.100 4.200v2.700H8.200v3.200H11V21z" /> },
    { id: "yt", title: t.contact.yt[lang], text: "@MPKUWU", href: links.youtube, icon: <><rect x="2.500" y="5.500" width="19" height="13" rx="4" /><path d="M10.200 9.200v5.600L15 12z" /></> },
    { id: "map", title: t.contact.place[lang], text: t.contact.address[lang], href: "https://www.google.com/maps/search/?api=1&query=Uva+Wellassa+University+Badulla", icon: <><path d="M12 21.500s7-6.300 7-11.700a7 7 0 1 0-14 0c0 5.400 7 11.700 7 11.700z" /><circle cx="12" cy="9.800" r="2.600" /></> },
  ];
  return (
    <section className="ct">
      <div className="ct-top">
        <Reveal>
          <h1>{label[lang]}</h1>
          <p className="ct-sub">{t.contact.sub[lang]}</p>
          <p className="ct-body">{t.contact.body[lang]}</p>
        </Reveal>
        <div className="ct-art" aria-hidden>
          <i />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/contact/warrior.webp" alt="" />
        </div>
      </div>
      <div className="ct-main">
        <div className="ct-ways">
          {ways.map((w, i) => (
            <Reveal key={w.id} delay={0.06 * i}>
              <a className={`ct-way ${w.id}`} href={w.href} target={w.id === "mail" ? undefined : "_blank"} rel="noopener noreferrer">
                <span className="ct-ico"><Ico>{w.icon}</Ico></span>
                <span className="ct-txt"><b>{w.title}</b><span>{w.text}</span></span>
                <svg className="ct-go" viewBox="0 0 24 24" aria-hidden><path d="M7 17L17 7M9 7h8v8" /></svg>
              </a>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.1}><ContactForm /></Reveal>
      </div>
    </section>
  );
}
