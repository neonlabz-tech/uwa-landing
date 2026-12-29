"use client";
import EventTile from "./EventTile";
import Reveal from "./Reveal";
import { allEvents } from "@/lib/site";

/** Events page: photo grid with mixed sizes. The size of each place in the grid is set in globals.css (.evl-grid). */
export default function EventsList() {
  return (
    <div className="evl-grid">
      {allEvents.map((e, i) => <Reveal key={e.slug} delay={(i % 4) * 0.06}><EventTile e={e} /></Reveal>)}
    </div>
  );
}
