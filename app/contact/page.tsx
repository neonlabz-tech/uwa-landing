"use client";
import PageBanner from "@/components/PageBanner";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { useLang } from "@/components/LangProvider";
import { links } from "@/lib/content";
import { nav, t } from "@/lib/site";

const label = nav.find((n) => n.href === "/contact")!.label;

export default function Contact() {
  const { lang } = useLang();
  const cards = [
    { icon: "✉️", title: t.contact.mail[lang], text: "mpkuwu@gmail.com", href: "mailto:mpkuwu@gmail.com" },
    { icon: "💬", title: "WhatsApp", text: "077 251 3768", href: "https://wa.me/94772513768" },
    { icon: "📘", title: t.contact.fbMPK[lang], text: "facebook.com/UWUMPK", href: links.facebookMPK },
    { icon: "▶️", title: t.contact.yt[lang], text: "youtube.com/@MPKUWU", href: links.youtube },
  ];
  return (
    <>
      <PageBanner title={label} sub={t.contact.sub} icon="✉️" />
      <section className="section ivory">
        <Reveal><p className="lead">{t.contact.body[lang]}</p></Reveal>
        <div className="info-cards contact-cards" style={{ marginTop: 28 }}>
          {cards.map((c, i) => (
            <Reveal key={c.href} delay={0.08 * i}>
              <a className="info" href={c.href} target={c.href.startsWith("mailto") ? undefined : "_blank"} rel="noopener noreferrer">
                <h3>{c.icon} {c.title}</h3><p>{c.text}</p>
              </a>
            </Reveal>
          ))}
        </div>
        <ContactForm />
      </section>
    </>
  );
}
