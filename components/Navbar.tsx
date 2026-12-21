"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLang } from "./LangProvider";
import { nav, org } from "@/lib/site";

export default function Navbar() {
  const { lang, setLang } = useLang();
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const active = (h: string) => (h === "/" ? path === "/" : path.startsWith(h));
  return (
    <header className="nav">
      <div className="nav-row">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <img src="/logo2.webp" alt="Muthamil Panpaattuk Kazhagam logo" className="brand-logo2" />
          <span className="brand-t">
            <b>{org.name[lang]}</b>
            <small>{org.uni[lang]}</small>
          </span>
        </Link>
        <nav className="nav-links">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className={active(n.href) ? "act" : ""}>{n.label[lang]}</Link>
          ))}
        </nav>
        <div className="lang" role="group" aria-label="Language">
          <button className={lang === "ta" ? "on" : ""} onClick={() => setLang("ta")}>தமிழ்</button>
          <button className={lang === "en" ? "on" : ""} onClick={() => setLang("en")}>EN</button>
        </div>
        <button className="burger" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? "✕" : "☰"}</button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div className="mobile" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
            {nav.map((n) => <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className={active(n.href) ? "act" : ""}>{n.label[lang]}</Link>)}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
