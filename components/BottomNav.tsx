"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang } from "./LangProvider";
import { nav } from "@/lib/site";

/** Phones and tablets: all pages in a bar at the bottom of the screen, so nobody has to open the menu to find them. */
const icons: Record<string, string> = {
  "/": "M4 11l8-7 8 7M6 9.500V20h12V9.500M10 20v-5h4v5",
  "/about": "M12 6.500C10 5 7 4.500 3.500 4.800v13.700c3.500-.3 6.500.2 8.500 1.700 2-1.500 5-2 8.500-1.700V4.800C17 4.500 14 5 12 6.500zM12 6.500v13.700",
  "/events": "M4 6.500h16V20H4zM4 10.500h16M8 4v4M16 4v4M8.500 14.500h2M13.500 14.500h2",
  "/contact": "M3 6h18v13H3zM3.500 7l8.500 6.500L20.500 7",
};

export default function BottomNav() {
  const { lang } = useLang();
  const path = usePathname();
  return (
    <nav className="bnav" aria-label={lang === "ta" ? "பக்கங்கள்" : "Pages"}>
      {nav.map((n) => {
        const on = n.href === "/" ? path === "/" : path.startsWith(n.href);
        return (
          <Link key={n.href} href={n.href} className={on ? "on" : ""} aria-current={on ? "page" : undefined}>
            <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={icons[n.href]} /></svg></span>
            {n.label[lang]}
          </Link>
        );
      })}
    </nav>
  );
}
