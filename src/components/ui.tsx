"use client";

import { useLanguage } from "@/context/LanguageContext";
import type { TranslationKey } from "@/lib/i18n";
import type { MotorcycleColor } from "@/lib/types";

const BADGE_STYLES: Record<string, string> = {
  bestseller:
    "bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-500/30",
  new: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border border-emerald-500/30",
  premium:
    "bg-purple-500/15 text-purple-600 dark:text-purple-300 border border-purple-500/30",
  value: "bg-sky-500/15 text-sky-600 dark:text-sky-300 border border-sky-500/30",
};

export function Badge({ badge }: { badge: string }) {
  const { t } = useLanguage();
  const style = BADGE_STYLES[badge] ?? "bg-line/10 text-content-soft";
  return (
    <span className={`badge ${style}`}>{t(badge as TranslationKey)}</span>
  );
}

export function Rating({ value }: { value: number }) {
  const full = Math.round(value);
  return (
    <span className="inline-flex items-center gap-1" title={`${value} / 5`}>
      <span className="flex">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg
            key={i}
            viewBox="0 0 20 20"
            className={`h-3.5 w-3.5 ${
              i < full ? "text-amber-400" : "text-content-muted"
            }`}
            fill="currentColor"
          >
            <path d="M10 1.5l2.6 5.27 5.82.85-4.21 4.1.99 5.8L10 14.8l-5.2 2.72.99-5.8-4.21-4.1 5.82-.85z" />
          </svg>
        ))}
      </span>
      <span className="text-xs text-content-muted">{value.toFixed(1)}</span>
    </span>
  );
}

export function ColorDots({
  colors,
  size = "sm",
}: {
  colors: MotorcycleColor[];
  size?: "sm" | "md";
}) {
  const dim = size === "md" ? "h-5 w-5" : "h-3.5 w-3.5";
  const { lang } = useLanguage();
  return (
    <div className="flex items-center gap-1.5">
      {colors.map((c) => (
        <span
          key={c.hex + c.name}
          className={`${dim} rounded-full border border-line/20 shadow-sm`}
          style={{ backgroundColor: c.hex }}
          title={lang === "ar" ? c.nameAr : c.name}
        />
      ))}
    </div>
  );
}
