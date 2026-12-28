"use client";
import { ReactNode } from "react";
import Petals from "./Petals";
import Gopuram from "./Gopuram";

const Ridge = ({ d, fill, z }: { d: string; fill: string; z: number }) => (
  <svg className="sc-ridge" style={{ zIndex: z }} viewBox="0 0 1440 300" preserveAspectRatio="none" aria-hidden>
    <path d={d} fill={fill} />
  </svg>
);

/** Static footer scene: campus photo, sunset hills, gopuram and falling petals, with the footer links on top. */
export default function FooterScape({ children }: { children: ReactNode }) {
  return (
    <div className="scape">
      <div className="scape-stage">
        <div className="scape-sky warm" />
        <div className="scape-sun" />
        <Ridge d="M0 120 C120 60 220 140 340 90 S560 20 700 80 S940 150 1080 70 S1320 30 1440 100 V300 H0Z" fill="#8a1a28" z={1} />
        <div className="scape-photo" style={{ zIndex: 2 }}>
          <div style={{ backgroundImage: "url(/images/campus.jpg)" }} />
        </div>
        <Ridge d="M0 150 C160 90 300 190 460 120 S760 60 900 130 S1200 190 1440 110 V300 H0Z" fill="#5e0b15" z={3} />
        <div className="scape-gop"><Gopuram fill="#2a0610" /></div>
        <Ridge d="M0 190 C200 140 380 220 600 170 S1000 130 1200 180 S1380 200 1440 170 V300 H0Z" fill="#34050b" z={5} />
        <div className="scape-fog" />
        <Petals />
        <div className="scape-shade" />
        <div className="scape-content">{children}</div>
      </div>
    </div>
  );
}
