"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLang } from "./LangProvider";
import BottomNav from "./BottomNav";
import EventIcon from "./EventIcon";
import { allEvents, nav, org, t } from "@/lib/site";

export default function Navbar() {
  const { lang, setLang } = useLang();
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState(false);
  const [sub, setSub] = useState(false);
  const active = (h: string) => (h === "/" ? path === "/" : path.startsWith(h));
  const close = () => { setOpen(false); setSub(false); };

  const eventLinks = (done: () => void) => allEvents.map((e) => {
    const href = `/events/${e.slug}`;
    return <Link key={e.slug} href={href} onClick={done} className={path === href ? "act" : ""}><EventIcon kind={e.kind} /><span>{e.title[lang]}</span></Link>;
  });

  return (
    <>
    <header className="nav">
      <div className="nav-row">
        <Link href="/" className="brand" onClick={close}>
          <img src="/logo2.webp" alt="Muthamil Panpaattuk Kazhagam logo" className="brand-logo2" />
          <span className="brand-t">
            <b>{org.name[lang]}</b>
            <small>{org.uni[lang]}</small>
          </span>
        </Link>
        <nav className="nav-links">
          {nav.map((n) => n.href === "/events" ? (
            <div key={n.href} className="nav-drop"
              onMouseEnter={() => setDrop(true)} onMouseLeave={() => setDrop(false)}
              onFocus={() => setDrop(true)}
              onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDrop(false); }}
              onKeyDown={(e) => { if (e.key === "Escape") setDrop(false); }}>
              <Link href={n.href} className={active(n.href) ? "act" : ""} aria-haspopup="true" aria-expanded={drop} onClick={() => setDrop(false)}>{n.label[lang]}</Link>
              {drop && (
                <div className="nav-panel">
                  <div className="nav-panel-in">
                    <div className="nav-evs">{eventLinks(() => setDrop(false))}</div>
                    <Link href="/events" className="nav-all" onClick={() => setDrop(false)}>{t.allEvents[lang]} →</Link>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Link key={n.href} href={n.href} className={active(n.href) ? "act" : ""}>{n.label[lang]}</Link>
          ))}
        </nav>
        <div className="lang" role="group" aria-label="Language">
          <button className={lang === "ta" ? "on" : ""} onClick={() => setLang("ta")}>தமிழ்</button>
          <button className={lang === "en" ? "on" : ""} onClick={() => setLang("en")}>EN</button>
        </div>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => (open ? close() : setOpen(true))}>{open ? "✕" : "☰"}</button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div className="mobile" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
            {nav.map((n) => n.href === "/events" ? (
              <div key={n.href}>
                <div className="m-row">
                  <Link href={n.href} onClick={close} className={active(n.href) ? "act" : ""}>{n.label[lang]}</Link>
                  <button type="button" aria-label={t.allEvents[lang]} aria-expanded={sub} onClick={() => setSub(!sub)}>{sub ? "−" : "+"}</button>
                </div>
                {sub && <div className="m-sub">{eventLinks(close)}</div>}
              </div>
            ) : (
              <Link key={n.href} href={n.href} onClick={close} className={active(n.href) ? "act" : ""}>{n.label[lang]}</Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
    <BottomNav />
    </>
  );
}
