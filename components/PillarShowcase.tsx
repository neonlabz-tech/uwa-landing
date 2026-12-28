"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Photo from "./Photo";
import Reveal from "./Reveal";
import { motion, MotionValue, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { useLang } from "./LangProvider";
import { ui } from "@/lib/content";

const icons = ["🖋️", "🎶", "💃"];
const videos = ["/videos/iyal.mp4", "/videos/isai.mp4", "/videos/naadagam.mp4"]; // (videos kept for reverting; the cards now show the pillar emblems below)
const emblems = ["/images/pillars/naadagam.webp", "/images/pillars/isai.webp", "/images/pillars/iyal.webp"]; // iyal = quill+scroll, naadagam = dancer (files are named the other way round)

/** Looping muted video; if the file hasn't been added yet, a traditional placeholder is shown instead. */
function Media({ src, icon, alt, tone }: { src: string; icon: string; alt: string; tone: number }) {
  const [failed, setFailed] = useState(false);
  // the media error can fire before hydration, so check the file directly
  useEffect(() => {
    fetch(src, { method: "HEAD" }).then((r) => { if (!r.ok) setFailed(true); }).catch(() => setFailed(true));
  }, [src]);
  return (
    <div className="pf-media">
      {failed ? (
        <Photo src="/none.jpg" icon={icon} alt={alt} tone={tone} className="pf-ph" />
      ) : (
        <video src={src} autoPlay loop muted playsInline preload="metadata" aria-label={alt} onError={() => setFailed(true)} />
      )}
    </div>
  );
}

const RC = 430; // orbit radius (px) - the pillars travel round a circle
const CS = 0.8; // card scale on the ring
// point on the circle for an angle in degrees
function triPoint(deg: number): [number, number] {
  const r = (deg * Math.PI) / 180;
  return [Math.cos(r) * RC, Math.sin(r) * RC];
}
const SPEED = 6; // degrees per second (one lap = 60 s)
// start angles (deg, 0 = right, -90 = top): Naadagam top, Isai bottom-left, Iyal bottom-right
const slots = [{ i: 2, a0: -90 }, { i: 1, a0: 150 }, { i: 0, a0: 30 }];

type P = (typeof ui.about.pillars)[number];

function Card({ p, i, lang, hover = false }: { p: P; i: number; lang: "ta" | "en"; hover?: boolean }) {
  // the pillar name always sits on the top-right corner of the video frame
  const media = (
    <div className="tri-media">
      <div className="pf-media pf-emblem"><img src={emblems[i]} alt={p.en} /></div>
      {/* video version: <Media src={videos[i]} icon={icons[i]} alt={p.en} tone={i} /> */}
      <h3 className="scroll-h pf-tag"><span>{(lang === "ta" ? p.ta : p.en).split(" · ")[0]}</span></h3>
    </div>
  );
  // desktop orbit: only the video (+ name tag) is shown; the one-line description appears over it on hover
  if (hover) {
    return (
      <div className="tri-card hov">
        {media}
        <div className="hov-info"><p className="pf-d">{p.d[lang]}</p></div>
      </div>
    );
  }
  return (
    <div className="tri-card">
      <p className="pf-d">{p.d[lang]}</p>
      {media}
    </div>
  );
}

function OrbitItem({ angle, emerge, a0, p, i, lang, k, ck }: { angle: MotionValue<number>; emerge: MotionValue<number>; a0: number; p: P; i: number; lang: "ta" | "en"; k: number; ck: number }) {
  // while `emerge` goes 0 -> 1 the card slides out from behind the logo, spinning into place
  const deg = (a: number, e: number) => a + a0 - (1 - e) * 140;
  const x = useTransform([angle, emerge], ([a, e]: number[]) => triPoint(deg(a, e))[0] * k * e);
  const y = useTransform([angle, emerge], ([a, e]: number[]) => triPoint(deg(a, e))[1] * k * e);
  const scale = useTransform(emerge, [0, 1], [0.35 * ck, ck]);
  const opacity = useTransform(emerge, [0, 0.3, 1], [0, 0.6, 1]);
  return (
    <motion.div className="orb-item" style={{ x, y, scale, opacity }}>
      <Card p={p} i={i} lang={lang} hover />
    </motion.div>
  );
}

export default function PillarShowcase({ light = false }: { light?: boolean }) {
  const { lang } = useLang();
  const [ck, setCk] = useState(CS); // card scale
  const [ready, setReady] = useState(false); // the ring is drawn once its size is known
  const [small, setSmall] = useState(!light); // phones and tablets: tighter ring, cards kept readable, descriptions listed under it
  const [k, setK] = useState(1); // orbit scale: shrinks when the column is narrower than the full-width layout
  const angle = useMotionValue(0);
  const orbRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: orbRef, offset: ["start 100%", "start 35%"] });
  const emerge = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  useEffect(() => {
    const el = orbRef.current;
    if (!el) return;
    const f = () => {
      const w = el.clientWidth, sm = !light; // the light version is the wide desktop layout
      setSmall(sm);
      setReady(true);
      if (sm) {
        // card (340px * 1.28 before scaling) takes about a third of the width; radius uses what is left
        const c = Math.min(0.55, Math.max(0.23, w / 1430));
        setCk(c);
        setK(Math.min(0.66, (w - 340 * 1.28 * c) / 2 / RC));
      } else {
        const n = Math.min(1, w / 1200);
        setK(n); setCk(n * CS);
      }
    };
    f();
    const ro = new ResizeObserver(f);
    ro.observe(el);
    return () => ro.disconnect();
  }, [light]);
  useAnimationFrame((_, delta) => { angle.set(angle.get() + (delta / 1000) * SPEED); });

  const bg = (
    <div className="tri-bg" aria-hidden>
      {ready && <div className="tri-ring"><img src={light ? "/images/ring-dark.webp" : "/images/ring.webp"} alt="" /></div>}
    </div>
  );
  const logo = (
    <div className="tri-logo">
      <div>
        <Image src="/logo.jpg" alt="Muthamil Panpaattuk Kazhagam logo" width={300} height={300} />
        <span className="tri-tagline">{lang === "ta" ? <>நம் பாரம்பரியம்<br />நம் பெருமை</> : <>Our Heritage<br />Our Pride</>}</span>
      </div>
    </div>
  );

  return (
    <>
      <div className={`orb${light ? " light" : ""}${small ? " sm-orb" : ""}`} ref={orbRef} style={{ ["--k" as string]: k }}>
        {bg}
        {logo}
        {slots.map(({ i, a0 }) => (
          <OrbitItem key={i} angle={angle} emerge={emerge} a0={a0} p={ui.about.pillars[i]} i={i} lang={lang} k={k} ck={ck} />
        ))}
      </div>
      <ul className="pil-list">
        {ui.about.pillars.map((p) => <li key={p.en}><b>{p[lang].split(" · ")[0]}</b><span>{p.d[lang]}</span></li>)}
      </ul>
    </>
  );
}
