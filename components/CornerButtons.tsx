"use client";
import { useEffect, useState } from "react";
import { useLang } from "./LangProvider";
import { links } from "@/lib/content";

// WhatsApp number of the society (Sri Lanka): 077 251 3768
const WA = "94772513768";

/** Bottom-right corner: a ring that fills while scrolling down; at the bottom it turns into a "back to top" button. Plus a WhatsApp button above it. */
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
  const msg = encodeURIComponent(lang === "ta" ? "வணக்கம்! முத்தமிழ் பண்பாட்டுக் கழகம் பற்றி அறிய விரும்புகிறேன்." : "Hello! I'd like to know more about Muthamil Panpaattuk Kazhagam.");
  return (
    <div className="corner-fabs">
      {open && (
        <div className="fab-menu">
          <a className="fab wa" href={`https://wa.me/${WA}?text=${msg}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" title="WhatsApp">
            <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden><path fill="#fff" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
          </a>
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
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden>{open ? <path d="M6 6l12 12M18 6L6 18" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" /> : <><circle cx="18" cy="5" r="3" fill="#fff" /><circle cx="6" cy="12" r="3" fill="#fff" /><circle cx="18" cy="19" r="3" fill="#fff" /><path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" /></>}</svg>
      </button>
    </div>
  );
}
