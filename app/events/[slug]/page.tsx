import EventDetail from "@/components/EventDetail";
import { allEvents } from "@/lib/site";

export function generateStaticParams() {
  return allEvents.map((e) => ({ slug: e.slug }));
}
export const dynamicParams = false;

export default function Page({ params }: { params: { slug: string } }) {
  return <EventDetail slug={params.slug} />;
}
