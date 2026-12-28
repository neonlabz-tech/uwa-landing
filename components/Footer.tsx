"use client";
import Link from "next/link";
import { useLang } from "./LangProvider";
import FooterScape from "./FooterScape";
import { Facebook, YouTube } from "./Icons";
import { links } from "@/lib/content";
import { galleryNav, nav, org, t } from "@/lib/site";

export default function Footer() {
  const { lang } = useLang();
  return (
    <footer className="footer" id="footer">
      <FooterScape>
      <div className="footer-in">
        <div className="f-brand">
          <img className="f-logo uwu" src="/uwu-logo.webp" alt="Uva Wellassa University emblem" />
          <img className="f-logo" src="/logo2.webp" alt="Muthamil Panpaattuk Kazhagam logo" />
          <div><b>{org.name[lang]}</b><p>{org.uni[lang]}</p></div>
        </div>
        <div className="f-links">{[...nav, galleryNav].map((n) => <Link key={n.href} href={n.href}>{n.label[lang]}</Link>)}</div>
        <div className="f-soc">
          <a href={links.facebookMPK} target="_blank" rel="noopener noreferrer" aria-label={t.contact.fbMPK[lang]} title={t.contact.fbMPK[lang]}><Facebook /></a>
          <a href={links.youtube} target="_blank" rel="noopener noreferrer" aria-label={t.contact.yt[lang]} title={t.contact.yt[lang]}><YouTube /></a>
        </div>
      </div>
      <p className="copy">{t.footer[lang]}</p>
      <p className="credit">{lang === "ta" ? "வடிவமைப்பு: " : "Designed by "}<a href="https://theneonlabz.com/" target="_blank" rel="noopener noreferrer">NeonLabz (Pvt) Ltd.</a></p>
      </FooterScape>
    </footer>
  );
}
