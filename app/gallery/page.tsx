import { redirect } from "next/navigation";

// The Gallery page was removed: photos are on each event page. Old /gallery links go to Events. This folder can be deleted.
export default function Gallery() {
  redirect("/events");
}
