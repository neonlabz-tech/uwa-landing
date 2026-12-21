"use client";
import PageBanner from "@/components/PageBanner";
import EventsList from "@/components/EventsList";
import { nav, t } from "@/lib/site";

export default function Events() {
  return (
    <>
      <PageBanner title={nav[2].label} sub={t.events.sub} icon="🪔" />
      <section className="section sandal"><EventsList /></section>
    </>
  );
}
