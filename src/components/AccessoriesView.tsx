"use client";

import { useMemo, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import type { Accessory } from "@/lib/types";
import { AccessoryCard } from "./AccessoryCard";

export function AccessoriesView({ accessories }: { accessories: Accessory[] }) {
  const { t, lang } = useLanguage();
  const [category, setCategory] = useState("");
  const [query, setQuery] = useState("");

  const categories = useMemo(() => {
    const map = new Map<string, string>();
    for (const a of accessories) map.set(a.category, a.categoryAr);
    return Array.from(map.entries());
  }, [accessories]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return accessories.filter((a) => {
      const matchCat = !category || a.category === category;
      const matchQ =
        !q ||
        a.name.toLowerCase().includes(q) ||
        a.nameAr.includes(q) ||
        a.brand.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [accessories, category, query]);

  return (
    <div className="container-page py-8">
      {/* Header */}
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-black text-content sm:text-4xl">
          {t("accessoriesTitle")}
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-content-soft">
          {t("accessoriesSubtitle")}
        </p>
      </div>

      {/* Controls */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("search")}
          className="input sm:max-w-xs"
        />
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setCategory("")}
            className={`chip ${
              !category ? "border-brand-500 bg-brand-500/10 text-brand-500" : ""
            }`}
          >
            {t("allAccessoryCats")}
          </button>
          {categories.map(([en, ar]) => (
            <button
              key={en}
              onClick={() => setCategory(en)}
              className={`chip ${
                category === en
                  ? "border-brand-500 bg-brand-500/10 text-brand-500"
                  : ""
              }`}
            >
              {lang === "ar" ? ar : en}
            </button>
          ))}
        </div>
      </div>

      <p className="mb-4 text-sm text-content-muted">
        <span className="font-bold text-content">{filtered.length}</span>{" "}
        {t("resultsCount")}
      </p>

      {filtered.length === 0 ? (
        <div className="card grid place-items-center py-16 text-center text-content-muted">
          {t("noResults")}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((acc) => (
            <AccessoryCard key={acc.id} acc={acc} />
          ))}
        </div>
      )}
    </div>
  );
}
