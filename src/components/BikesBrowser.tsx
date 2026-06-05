"use client";

import { useMemo, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import type { Motorcycle } from "@/lib/types";
import { MotorcycleCard } from "./MotorcycleCard";

type SortKey = "newest" | "priceLow" | "priceHigh" | "rating";

export function BikesBrowser({
  bikes,
  initialBrand = "",
}: {
  bikes: Motorcycle[];
  initialBrand?: string;
}) {
  const { t, lang } = useLanguage();
  const [query, setQuery] = useState("");
  const [brand, setBrand] = useState(initialBrand);
  const [origin, setOrigin] = useState("");
  const [category, setCategory] = useState("");
  const [maxPrice, setMaxPrice] = useState(0);
  const [sort, setSort] = useState<SortKey>("newest");

  const brands = useMemo(
    () => Array.from(new Set(bikes.map((b) => b.brand))).sort(),
    [bikes]
  );
  const origins = useMemo(
    () => Array.from(new Set(bikes.map((b) => b.origin))).sort(),
    [bikes]
  );
  const categories = useMemo(
    () => Array.from(new Set(bikes.map((b) => b.category))).sort(),
    [bikes]
  );
  const priceCeiling = useMemo(
    () => Math.max(...bikes.map((b) => b.price)),
    [bikes]
  );

  const filtered = useMemo(() => {
    let list = bikes.filter((b) => {
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        b.model.toLowerCase().includes(q) ||
        b.brand.toLowerCase().includes(q) ||
        b.brandAr.includes(q);
      const matchesBrand = !brand || b.brand === brand;
      const matchesOrigin = !origin || b.origin === origin;
      const matchesCategory = !category || b.category === category;
      const matchesPrice = !maxPrice || b.price <= maxPrice;
      return (
        matchesQuery &&
        matchesBrand &&
        matchesOrigin &&
        matchesCategory &&
        matchesPrice
      );
    });

    list = [...list].sort((a, b) => {
      switch (sort) {
        case "priceLow":
          return a.price - b.price;
        case "priceHigh":
          return b.price - a.price;
        case "rating":
          return b.rating - a.rating;
        default:
          return b.year - a.year || b.rating - a.rating;
      }
    });

    return list;
  }, [bikes, query, brand, origin, category, maxPrice, sort]);

  const reset = () => {
    setQuery("");
    setBrand("");
    setOrigin("");
    setCategory("");
    setMaxPrice(0);
    setSort("newest");
  };

  // Translate origin/category option labels for display while keeping value in English
  const labelFor = (value: string, type: "origin" | "category") => {
    if (lang === "en") return value;
    const sample = bikes.find((b) => b[type] === value);
    if (!sample) return value;
    return type === "origin" ? sample.originAr : sample.categoryAr;
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
      {/* Filters sidebar */}
      <aside className="card h-fit p-5 lg:sticky lg:top-20">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-bold text-content">{t("filters")}</h2>
          <button onClick={reset} className="text-xs text-brand-400 hover:underline">
            {t("resetFilters")}
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="label">{t("search")}</label>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("search")}
              className="input"
            />
          </div>

          <div>
            <label className="label">{t("brand")}</label>
            <select
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="input"
            >
              <option value="">{t("allBrands")}</option>
              {brands.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="label">{t("origin")}</label>
            <select
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
              className="input"
            >
              <option value="">{t("allOrigins")}</option>
              {origins.map((o) => (
                <option key={o} value={o}>
                  {labelFor(o, "origin")}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="label">{t("category")}</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="input"
            >
              <option value="">{t("allCategories")}</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {labelFor(c, "category")}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="label">
              {t("priceRange")}{" "}
              <span className="text-content-muted">
                {maxPrice ? `≤ ${maxPrice.toLocaleString()}` : ""}
              </span>
            </label>
            <input
              type="range"
              min={0}
              max={priceCeiling}
              step={5000}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-brand-500"
            />
          </div>
        </div>
      </aside>

      {/* Results */}
      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-content-soft">
            <span className="font-bold text-content">{filtered.length}</span>{" "}
            {t("resultsCount")}
          </p>
          <div className="flex items-center gap-2">
            <span className="text-sm text-content-muted">{t("sortBy")}:</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="input w-auto py-2"
            >
              <option value="newest">{t("sortNewest")}</option>
              <option value="priceLow">{t("sortPriceLow")}</option>
              <option value="priceHigh">{t("sortPriceHigh")}</option>
              <option value="rating">{t("sortRating")}</option>
            </select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="card grid place-items-center py-20 text-center">
            <p className="text-lg text-content-muted">{t("noResults")}</p>
            <button onClick={reset} className="btn-outline mt-4">
              {t("resetFilters")}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((bike) => (
              <MotorcycleCard key={bike.id} bike={bike} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
