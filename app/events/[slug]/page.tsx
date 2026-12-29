import type { Metadata } from "next";
import EventDetail from "@/components/EventDetail";
import { allEvents } from "@/lib/site";

export function generateStaticParams() {
  return allEvents.map((e) => ({ slug: e.slug }));
}
export const dynamicParams = false;

/** Browser tab title: the event name. */
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const e = allEvents.find((x) => x.slug === slug);
  return e ? { title: `${e.title.ta} - ${e.title.en}`, description: e.desc.ta } : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <EventDetail slug={slug} />;
}
