"use client";
import { useEffect, useRef, useState } from "react";
import EventArt from "./EventArt";

/** One picture in a frame, loaded only when it comes near the screen. If there is no picture (or it fails to load), the drawing for the event `kind` is shown. */
export default function Photo({ src, alt, className = "", kind, pos }: { src?: string; alt: string; className?: string; kind?: string; pos?: string }) {
  const [bad, setBad] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  // a picture can fail before React is ready, so check once after loading the page
  useEffect(() => { const im = ref.current; if (im?.complete && !im.naturalWidth) setBad(true); }, []);
  return (
    <div className={`photo ${className}`} role={alt ? "img" : undefined} aria-label={alt || undefined}>
      {src && !bad ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img ref={ref} src={src} alt="" loading="lazy" onError={() => setBad(true)} style={pos ? { objectPosition: pos } : undefined} />
      ) : (
        <div className="ph">{kind && <EventArt kind={kind} />}</div>
      )}
    </div>
  );
}
