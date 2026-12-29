"use client";
import { useEffect, useState } from "react";
import { useLang } from "./LangProvider";
import { links } from "@/lib/content";


/** Bottom-right corner: a ring that fills while scrolling down; at the bottom it turns into a "back to top" button. The share button opens email, Facebook and YouTube. */
export default function CornerButtons() {
  const { lang } = useLang();
  const [p, setP] = useState(0);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setP(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    f();
    window.addEventListener("scroll", f, { passive: true });
    window.addEventListener("resize", f);
    return () => { window.removeEventListener("scroll", f); window.removeEventListener("resize", f); };
  }, []);
  const R = 22, C = 2 * Math.PI * R;
  const atEnd = p > 0.97;
  return (
    <div className="corner-fabs">
      {open && (
        <div className="fab-menu">
          <a className="fab mail" href="mailto:mpkuwu@gmail.com" aria-label="Email" title="mpkuwu@gmail.com">
            <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden><rect x="2.5" y="5" width="19" height="14" rx="2.5" fill="#fff"/><path d="M3.5 7l8.5 6.5L20.5 7" fill="none" stroke="#c0392b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </a>
          <a className="fab fb" href={links.facebookMPK} target="_blank" rel="noopener noreferrer" aria-label="Facebook" title="Facebook">
            <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden><path fill="#fff" d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.69.24 2.69.24v2.97h-1.52c-1.49 0-1.96.93-1.96 1.88v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z"/></svg>
          </a>
          <a className="fab yt" href={links.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" title="YouTube">
            <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden><path fill="#fff" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"/></svg>
          </a>
        </div>
      )}
      <button className={`fab chat${open ? " on" : ""}`} onClick={() => setOpen(!open)} aria-label={lang === "ta" ? "தொடர்பு கொள்ள" : "Contact us"} aria-expanded={open}>
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden>{open ? <path d="M6 6l12 12M18 6L6 18" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" /> : <g fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 15V3.5M7.5 7.5L12 3l4.5 4.5" /><path d="M7 11H5.5A1.5 1.5 0 0 0 4 12.5v7A1.5 1.5 0 0 0 5.5 21h13a1.5 1.5 0 0 0 1.5-1.5v-7a1.5 1.5 0 0 0-1.5-1.5H17" /></g>}</svg>
      </button>
    </div>
  );
}
