import { redirect } from "next/navigation";

// The contact page was removed (social links live in the footer). Safe to delete this folder.
export default function Contact() {
  redirect("/");
}
