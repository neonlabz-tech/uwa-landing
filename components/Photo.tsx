"use client";
import { useEffect, useState } from "react";
import Mandala from "./Mandala";
import Gopuram from "./Gopuram";
import EventArt from "./EventArt";

const tones = [
  "linear-gradient(150deg,#ffd45a,#c9301c 60%,#5a0a14)",
  "linear-gradient(150deg,#f4b41a,#a31621 60%,#3a0510)",
  "linear-gradient(150deg,#ffe08a,#b45a14 55%,#6b0f1a)",
  "linear-gradient(150deg,#e9b44c,#1f5a3a 70%,#0f2f1f)",
];

/** Shows /public image if it exists; otherwise a traditional placeholder. Drop real photos at the same path to replace. */
export default function Photo({ src, icon = "🪔", alt, tone = 0, className = "", kind }: { src: string; icon?: string; alt: string; tone?: number; className?: string; kind?: string }) {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const im = new window.Image();
    im.onload = () => setOk(true);
    im.onerror = () => setOk(false);
    im.src = src;
  }, [src]);
  return (
    <div className={`photo ${className}`} role="img" aria-label={alt}>
      {ok ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt} loading="lazy" />
      ) : kind ? (
        <div className="ph"><EventArt kind={kind} /></div>
      ) : (
        <div className="ph" style={{ background: tones[tone % tones.length] }}>
          <div className="ph-m"><Mandala size={320} opacity={0.35} /></div>
          <div className="ph-g"><Gopuram /></div>
          <div className="ph-i">{icon}</div>
        </div>
      )}
    </div>
  );
}
