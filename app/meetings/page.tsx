import { redirect } from "next/navigation";

// The Common Meeting now lives under Events. Old /meetings links still work.
export default function Meetings() {
  redirect("/events/common-meeting");
}
