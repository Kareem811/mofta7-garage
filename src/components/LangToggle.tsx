"use client";

import { useLanguage } from "@/context/LanguageContext";

export function LangToggle() {
  const { lang, toggleLang } = useLanguage();

  return (
    <button
      onClick={toggleLang}
      className="btn-outline px-3 py-1.5 text-xs"
      aria-label="Toggle language"
      title={lang === "ar" ? "English" : "العربية"}
    >
      <span className="font-bold">{lang === "ar" ? "EN" : "ع"}</span>
    </button>
  );
}
