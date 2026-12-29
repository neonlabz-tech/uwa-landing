import type { Metadata } from "next";

/** Only sets the browser tab title of this page. */
export const metadata: Metadata = { title: { default: "நிகழ்வுகள் - Events", template: "%s | முத்தமிழ் பண்பாட்டுக் கழகம்" } };

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
