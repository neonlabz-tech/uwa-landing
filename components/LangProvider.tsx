"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import type { Lang } from "@/lib/content";

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "ta", setLang: () => {} });
export const useLang = () => useContext(Ctx);

export default function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("ta");
  useEffect(() => {
    try {
      const s = localStorage.getItem("mpk-lang") as Lang | null;
      if (s === "ta" || s === "en") setLangState(s);
    } catch {}
  }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const setLang = (l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("mpk-lang", l); } catch {}
  };
  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>;
}
