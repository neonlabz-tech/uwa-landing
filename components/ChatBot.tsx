"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useLang } from "./LangProvider";
import { links } from "@/lib/content";

type L = "ta" | "en";
type T3 = Record<L, string>;
type Topic = { id: string; q: T3; a: T3; link?: { href: string; label: T3; ext?: boolean } };

const WA = "94772513768";
const MAIL = "mpkuwu@gmail.com";

// Fixed FAQ answers (no AI / no server). Language follows the website language (Tamil / English).
const topics: Topic[] = [
  { id: "about",
    q: { ta: "கழகம் பற்றி", en: "About the Kazhagam" },
    a: { ta: "ஊவா வெல்லஸ்ஸ பல்கலைக்கழகத்தில் கல்வி கற்கும் தமிழ் மாணவர்கள் தம் மொழி, கலை, பண்பாட்டை ஒன்றாகக் கொண்டாடவும் பேணவும் உருவானதே முத்தமிழ் பண்பாட்டுக் கழகம்.",
         en: "Muthamil Panpaattuk Kazhagam was formed so that Tamil students at Uva Wellassa University could celebrate and preserve their language, arts and culture together." },
    link: { href: "/about", label: { ta: "வரலாறு பக்கம்", en: "History page" } } },
  { id: "pillars",
    q: { ta: "முத்தமிழ் என்றால்?", en: "What is Muthamil?" },
    a: { ta: "இயல் (இலக்கியம்), இசை (பாடலும் இசைக்கலையும்), நாடகம் (நடனமும் நாடகமும்) - இவையே முத்தமிழ். எங்கள் நிகழ்வுகள் இந்த மூன்றையும் சுற்றியே அமையும்.",
         en: "Iyal (literature), Isai (music) and Naadagam (dance & drama) are the three Tamils. Our events revolve around these three." } },
  { id: "events",
    q: { ta: "நிகழ்வுகள்", en: "Events" },
    a: { ta: "தைப்பொங்கல், தீபாவளி, கருத்தாடல், மலைத்தென்றல் போன்ற நிகழ்வுகளை ஆண்டு முழுவதும் நடத்துகிறோம்.",
         en: "We hold events throughout the year, such as Thai Pongal, Diwali, Karuththadal and Malai Thendral." },
    link: { href: "/events", label: { ta: "நிகழ்வுகளைப் பார்க்க", en: "See events" } } },
  { id: "meet",
    q: { ta: "பொதுக்கூட்டம்", en: "General meeting" },
    a: { ta: "முதலாம் ஆண்டு முதல் நான்காம் ஆண்டு வரையுள்ள அனைத்து உறுப்பினர்களும் கலந்துகொள்ளலாம். ஒவ்வோர் ஆண்டின் தொடக்கத்திலும் கூட்டம் நடைபெறும்.",
         en: "All members from first year to fourth year can attend. The meeting is held at the beginning of every year." },
    link: { href: "/events/common-meeting", label: { ta: "பொதுக்கூட்டம் பக்கம்", en: "Meetings page" } } },
  { id: "photos",
    q: { ta: "படங்கள்", en: "Photos" },
    a: { ta: "ஒவ்வொரு நிகழ்வின் பக்கத்திலும் அதன் படங்களைப் பார்க்கலாம்.", en: "You can see the photos of each event on its own page." },
    link: { href: "/events", label: { ta: "நிகழ்வுகளைப் பார்க்க", en: "See events" } } },
  { id: "contact",
    q: { ta: "தொடர்பு / சேர", en: "Contact / join" },
    a: { ta: `WhatsApp: 077 251 3768 · மின்னஞ்சல்: ${MAIL}. புதிய அறிவிப்புகளை எங்கள் முகநூல், யூடியூப்பிலும் பார்க்கலாம்.`,
         en: `WhatsApp: 077 251 3768 · Email: ${MAIL}. Announcements are also on our Facebook page and YouTube channel.` },
    link: { href: `https://wa.me/${WA}`, ext: true, label: { ta: "WhatsApp-ல் பேச", en: "Chat on WhatsApp" } } },
];

const ui = {
  title: { ta: "எப்படி உதவலாம்?", en: "How can we help?" } as T3,
  hello: { ta: "வணக்கம்! கீழே ஒன்றைத் தேர்ந்தெடுங்கள்.", en: "Hello! Pick a topic below." } as T3,
  back: { ta: "← மற்ற கேள்விகள்", en: "← Other questions" } as T3,
  more: { ta: "பதில் கிடைக்கவில்லையா?", en: "Didn't find your answer?" } as T3,
  ask: { ta: "WhatsApp-ல் கேளுங்கள்", en: "Ask on WhatsApp" } as T3,
};

export default function ChatBot() {
  const { lang } = useLang();
  const [open, setOpen] = useState(false);
  const [l, setL] = useState<L>(lang);
  useEffect(() => { setL(lang); }, [lang]); // follows the site language; the toggle below only changes the bot
  const [sel, setSel] = useState<string | null>(null);
  const t = topics.find((x) => x.id === sel);
  return (
    <div className="chatbot">
      {open && (
        <div className="cb-win" role="dialog" aria-label="FAQ">
          <div className="cb-head">
            <b>{ui.title[l]}</b>
            <div className="cb-langs">
              {(["ta", "en"] as L[]).map((x) => (
                <button key={x} className={l === x ? "on" : ""} onClick={() => setL(x)}>{x === "ta" ? "தமிழ்" : "EN"}</button>
              ))}
            </div>
          </div>
          <div className="cb-body">
            <p className="cb-msg bot">{t ? t.q[l] : ui.hello[l]}</p>
            {t ? (
              <>
                <p className="cb-msg bot ans">{t.a[l]}</p>
                {t.link && (t.link.ext
                  ? <a className="cb-chip go" href={t.link.href} target="_blank" rel="noopener noreferrer">{t.link.label[l]} ↗</a>
                  : <Link className="cb-chip go" href={t.link.href} onClick={() => setOpen(false)}>{t.link.label[l]} →</Link>)}
                {t.id === "contact" && (
                  <>
                    <a className="cb-chip go" href={`mailto:${MAIL}`}>✉ {MAIL}</a>
                    <a className="cb-chip go" href={links.facebookMPK} target="_blank" rel="noopener noreferrer">Facebook ↗</a>
                    <a className="cb-chip go" href={links.youtube} target="_blank" rel="noopener noreferrer">YouTube ↗</a>
                  </>
                )}
                <button className="cb-chip" onClick={() => setSel(null)}>{ui.back[l]}</button>
              </>
            ) : (
              <div className="cb-chips">
                {topics.map((x) => <button key={x.id} className="cb-chip" onClick={() => setSel(x.id)}>{x.q[l]}</button>)}
                <p className="cb-more">{ui.more[l]} <a href={`https://wa.me/${WA}`} target="_blank" rel="noopener noreferrer">{ui.ask[l]}</a></p>
              </div>
            )}
          </div>
        </div>
      )}
      <button className={`cb-fab${open ? " on" : ""}`} onClick={() => setOpen(!open)} aria-label="Help" aria-expanded={open}>
        {open ? <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden><path d="M6 6l12 12M18 6L6 18" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" /></svg> : (
          <>
            <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden><path d="M12 2v3" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" /><circle cx="12" cy="2.2" r="1.2" fill="#f6d77a" /><rect x="4" y="5" width="16" height="13" rx="4" fill="#fff" /><circle cx="9" cy="11" r="1.7" fill="#5e0b15" /><circle cx="15" cy="11" r="1.7" fill="#5e0b15" /><path d="M9 15h6" stroke="#5e0b15" strokeWidth="1.6" strokeLinecap="round" /><path d="M2 10v4M22 10v4" stroke="#fff" strokeWidth="2" strokeLinecap="round" /><path d="M9 18l-2 3.5h10L15 18" fill="#fff" /></svg>
          </>
        )}
      </button>
    </div>
  );
}
