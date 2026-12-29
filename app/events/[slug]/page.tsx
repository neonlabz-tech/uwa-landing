import EventDetail from "@/components/EventDetail";
import { allEvents } from "@/lib/site";

export function generateStaticParams() {
  return allEvents.map((e) => ({ slug: e.slug }));
}
export const dynamicParams = false;

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <EventDetail slug={slug} />;
}
