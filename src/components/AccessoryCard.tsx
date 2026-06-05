"use client";

import { useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";
import type { Accessory } from "@/lib/types";
import { BikeImage } from "./BikeImage";
import { Rating } from "./ui";

export function AccessoryCard({ acc }: { acc: Accessory }) {
  const { t, lang } = useLanguage();
  const { addItem, qtyOf } = useCart();
  const name = lang === "ar" ? acc.nameAr : acc.name;
  const category = lang === "ar" ? acc.categoryAr : acc.category;
  const inCart = qtyOf(acc.id);

  return (
    <div className="card group flex flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-1">
      <div className="relative">
        <BikeImage
          src={acc.image}
          alt={acc.name}
          brand={acc.brand}
          model={acc.name}
          className="h-44 w-full"
        />
        {acc.featured && (
          <span className="badge absolute start-3 top-3 border border-brand-500/30 bg-brand-500/15 text-brand-700 dark:text-brand-300">
            {t("featured")}
          </span>
        )}
        {!acc.inStock && (
          <span className="badge absolute end-3 top-3 bg-rose-500/20 text-rose-600 dark:text-rose-300">
            {t("outOfStock")}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium uppercase tracking-wide text-brand-400">
            {category}
          </span>
          <Rating value={acc.rating} />
        </div>
        <h3 className="mt-1 text-base font-bold text-content">{name}</h3>
        <span className="mt-0.5 text-xs text-content-muted">{acc.brand}</span>

        <div className="mt-auto flex items-end justify-between gap-2 pt-4">
          <div className="flex items-baseline gap-1">
            <span className="text-lg font-extrabold text-content">
              {formatPrice(acc.price, lang)}
            </span>
            <span className="text-xs text-content-muted">{t("egp")}</span>
          </div>
          <button
            onClick={() => addItem(acc)}
            disabled={!acc.inStock}
            className="btn-primary px-3 py-2 text-xs"
          >
            {inCart > 0 ? `🛒 ${inCart}` : `+ ${t("addToCart")}`}
          </button>
        </div>
      </div>
    </div>
  );
}
