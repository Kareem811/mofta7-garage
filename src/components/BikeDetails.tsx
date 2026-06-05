"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import type { TranslationKey } from "@/lib/i18n";
import { formatPrice } from "@/lib/format";
import type { Motorcycle } from "@/lib/types";
import { BikeImage } from "./BikeImage";
import { BuyDialog } from "./BuyDialog";
import { Badge, ColorDots, Rating } from "./ui";

export function BikeDetails({ bike }: { bike: Motorcycle }) {
  const { t, lang } = useLanguage();
  const brand = lang === "ar" ? bike.brandAr : bike.brand;
  const origin = lang === "ar" ? bike.originAr : bike.origin;
  const category = lang === "ar" ? bike.categoryAr : bike.category;
  const cooling = lang === "ar" ? bike.specs.coolingAr : bike.specs.cooling;

  const specRows: { key: TranslationKey; value: string }[] = [
    { key: "engineCapacity", value: `${bike.specs.engineCapacity} ${t("cc")}` },
    { key: "engineType", value: bike.specs.engineType },
    { key: "cylinders", value: String(bike.specs.cylinders) },
    { key: "valves", value: String(bike.specs.valves) },
    { key: "cooling", value: cooling },
    { key: "power", value: bike.specs.power },
    { key: "torque", value: bike.specs.torque },
    { key: "transmission", value: bike.specs.transmission },
    { key: "fuelTank", value: `${bike.specs.fuelTank} ${t("liter")}` },
    { key: "oilCapacity", value: `${bike.specs.oilCapacity} ${t("liter")}` },
    { key: "startType", value: bike.specs.startType },
    { key: "brakesFront", value: bike.specs.brakesFront },
    { key: "brakesRear", value: bike.specs.brakesRear },
    { key: "topSpeed", value: `${bike.specs.topSpeed} ${t("kmh")}` },
    { key: "weight", value: `${bike.specs.weight} ${t("kg")}` },
    { key: "fuelConsumption", value: bike.specs.fuelConsumption },
  ];

  const quickStats = [
    { label: t("engineCapacity"), value: `${bike.specs.engineCapacity}`, unit: t("cc") },
    { label: t("valves"), value: `${bike.specs.valves}`, unit: "" },
    { label: t("cooling"), value: cooling, unit: "" },
    { label: t("oilCapacity"), value: `${bike.specs.oilCapacity}`, unit: t("liter") },
  ];

  return (
    <div className="container-page py-8">
      <Link
        href="/motorcycles"
        className="mb-6 inline-flex items-center gap-1 text-sm text-content-muted hover:text-brand-400"
      >
        ← {t("backToBikes")}
      </Link>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Image + colors */}
        <div>
          <div className="card overflow-hidden">
            <BikeImage
              src={bike.image}
              alt={`${bike.brand} ${bike.model}`}
              brand={bike.brand}
              model={bike.model}
              className="h-80 w-full"
            />
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {bike.badges.map((b) => (
              <Badge key={b} badge={b} />
            ))}
            <span
              className={`badge ${
                bike.inStock
                  ? "bg-emerald-500/20 text-emerald-600 dark:text-emerald-300"
                  : "bg-rose-500/20 text-rose-600 dark:text-rose-300"
              }`}
            >
              {bike.inStock ? t("inStock") : t("outOfStock")}
            </span>
          </div>
        </div>

        {/* Info */}
        <div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm font-semibold uppercase tracking-wide text-brand-400">
              {brand} · {bike.year}
            </span>
            <Rating value={bike.rating} />
          </div>
          <h1 className="mt-1 text-3xl font-black text-content">{bike.model}</h1>

          <div className="mt-3 flex flex-wrap gap-2">
            <span className="chip">{origin}</span>
            <span className="chip">{category}</span>
          </div>

          <p className="mt-4 leading-relaxed text-content-soft">
            {lang === "ar" ? bike.description.ar : bike.description.en}
          </p>

          {/* Highlights */}
          {lang === "ar" && (
            <ul className="mt-4 flex flex-wrap gap-2">
              {bike.highlights.map((h) => (
                <li key={h} className="chip bg-brand-500/10 text-brand-700 dark:text-brand-200">
                  ✓ {h}
                </li>
              ))}
            </ul>
          )}

          {/* Quick stats */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {quickStats.map((s) => (
              <div key={s.label} className="card p-3 text-center">
                <div className="text-lg font-extrabold text-content">
                  {s.value}
                  {s.unit && (
                    <span className="text-xs font-normal text-content-muted">
                      {" "}
                      {s.unit}
                    </span>
                  )}
                </div>
                <div className="mt-0.5 text-xs text-content-muted">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Colors */}
          <div className="mt-6">
            <p className="label">{t("colors")}</p>
            <div className="flex items-center gap-3">
              <ColorDots colors={bike.colors} size="md" />
              <span className="text-sm text-content-muted">
                {bike.colors
                  .map((c) => (lang === "ar" ? c.nameAr : c.name))
                  .join(" · ")}
              </span>
            </div>
          </div>

          {/* Price + buy */}
          <div className="card mt-6 p-5">
            <div className="flex items-end justify-between">
              <div>
                <div className="text-sm text-content-muted">{t("from")}</div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl font-black text-content">
                    {formatPrice(bike.price, lang)}
                  </span>
                  <span className="text-sm text-content-muted">{t("egp")}</span>
                </div>
                {bike.oldPrice && (
                  <span className="text-sm text-content-muted line-through">
                    {formatPrice(bike.oldPrice, lang)} {t("egp")}
                  </span>
                )}
              </div>
            </div>
            <div className="mt-4">
              <BuyDialog bike={bike} />
            </div>
          </div>
        </div>
      </div>

      {/* Full specs table */}
      <div className="mt-12">
        <h2 className="mb-4 text-2xl font-bold text-content">
          {t("specifications")}
        </h2>
        <div className="card overflow-hidden">
          <dl className="divide-y divide-line/5">
            {specRows.map((row, i) => (
              <div
                key={row.key}
                className={`flex items-center justify-between gap-4 px-5 py-3 ${
                  i % 2 ? "bg-line/[0.03]" : ""
                }`}
              >
                <dt className="text-sm text-content-muted">{t(row.key)}</dt>
                <dd className="text-end text-sm font-semibold text-content">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
