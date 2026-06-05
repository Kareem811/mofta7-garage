"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { formatPrice } from "@/lib/format";
import type { Motorcycle } from "@/lib/types";
import { BikeImage } from "./BikeImage";
import { Badge, ColorDots, Rating } from "./ui";

export function MotorcycleCard({ bike }: { bike: Motorcycle }) {
  const { t, lang } = useLanguage();
  const brand = lang === "ar" ? bike.brandAr : bike.brand;
  const origin = lang === "ar" ? bike.originAr : bike.origin;
  const category = lang === "ar" ? bike.categoryAr : bike.category;

  return (
    <div className="card group flex flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-1">
      <Link href={`/motorcycles/${bike.id}`} className="relative block">
        <BikeImage
          src={bike.image}
          alt={`${bike.brand} ${bike.model}`}
          brand={bike.brand}
          model={bike.model}
          className="h-52 w-full"
        />
        {/* Top badges */}
        <div className="absolute start-3 top-3 flex flex-wrap gap-1.5">
          {bike.badges.map((b) => (
            <Badge key={b} badge={b} />
          ))}
        </div>
        {/* Stock pill */}
        <div className="absolute end-3 top-3">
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
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium uppercase tracking-wide text-brand-400">
            {brand}
          </span>
          <Rating value={bike.rating} />
        </div>

        <Link href={`/motorcycles/${bike.id}`}>
          <h3 className="mt-1 text-lg font-bold text-content group-hover:text-brand-400">
            {bike.model}
          </h3>
        </Link>

        <div className="mt-1 flex flex-wrap items-center gap-1.5">
          <span className="chip">{origin}</span>
          <span className="chip">{category}</span>
          <span className="chip">
            {bike.specs.engineCapacity} {t("cc")}
          </span>
        </div>

        <div className="mt-3">
          <ColorDots colors={bike.colors} />
        </div>

        <div className="mt-auto flex items-end justify-between gap-2 pt-4">
          <div>
            <div className="text-xs text-content-muted">{t("from")}</div>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-extrabold text-content">
                {formatPrice(bike.price, lang)}
              </span>
              <span className="text-xs text-content-muted">{t("egp")}</span>
            </div>
            {bike.oldPrice && (
              <span className="text-xs text-content-muted line-through">
                {formatPrice(bike.oldPrice, lang)} {t("egp")}
              </span>
            )}
          </div>
          <Link
            href={`/motorcycles/${bike.id}`}
            className="btn-primary px-3 py-2 text-xs"
          >
            {t("viewDetails")}
          </Link>
        </div>
      </div>
    </div>
  );
}
