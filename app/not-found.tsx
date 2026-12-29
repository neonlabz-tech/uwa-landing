"use client";
import Link from "next/link";
import { useLang } from "@/components/LangProvider";
import { nav } from "@/lib/site";

/** Shown when an address does not exist. */
export default function NotFound() {
  const { lang } = useLang();
  return (
    <section className="ct nf">
      <h1>{lang === "ta" ? "இந்தப் பக்கம் இல்லை" : "Page not found"}</h1>
      <p className="ct-sub">{lang === "ta" ? "இணைப்பு தவறாக இருக்கலாம் அல்லது பக்கம் நீக்கப்பட்டிருக்கலாம்." : "The link may be wrong, or the page was removed."}</p>
      <Link href="/" className="btn maroon">{nav[0].label[lang]} →</Link>
    </section>
  );
}
