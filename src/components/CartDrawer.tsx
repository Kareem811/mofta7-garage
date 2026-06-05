"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";
import { createAccessoryOrder } from "@/lib/api";
import { BikeImage } from "./BikeImage";

export function CartDrawer() {
  const { t, lang, dir } = useLanguage();
  const { data: session, status } = useSession();
  const router = useRouter();
  const { items, total, count, isOpen, closeCart, setQty, removeItem, clear } =
    useCart();

  const [checkingOut, setCheckingOut] = useState(false);
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const side = dir === "rtl" ? "left-0" : "right-0";

  const close = () => {
    closeCart();
    setCheckingOut(false);
    setDone(false);
    setError("");
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await createAccessoryOrder({
        items,
        total,
        phone,
        city,
        address,
      });
      clear();
      setDone(true);
    } catch {
      setError(t("registerError"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={close}
      />
      {/* Panel */}
      <div
        className={`absolute top-0 ${side} flex h-full w-full max-w-md flex-col bg-base shadow-2xl`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-line/10 p-4">
          <h2 className="text-lg font-bold text-content">
            🛒 {t("cart")}{" "}
            {count > 0 && (
              <span className="text-sm font-normal text-content-muted">
                ({count} {t("items")})
              </span>
            )}
          </h2>
          <button onClick={close} className="btn-ghost px-2 py-1 text-lg">
            ✕
          </button>
        </div>

        {/* Body */}
        {done ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
            <div className="grid h-16 w-16 place-items-center rounded-full bg-emerald-500/20 text-3xl">
              ✅
            </div>
            <h3 className="text-xl font-bold text-content">
              {t("orderAccessoriesSuccess")}
            </h3>
            <button onClick={close} className="btn-primary mt-2">
              {t("continueShopping")}
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
            <div className="text-5xl">🛒</div>
            <p className="text-lg text-content-soft">{t("cartEmpty")}</p>
            <p className="text-sm text-content-muted">{t("cartEmptyHint")}</p>
            <Link
              href="/accessories"
              onClick={close}
              className="btn-primary mt-2"
            >
              {t("shopAccessories")}
            </Link>
          </div>
        ) : (
          <>
            {/* Items */}
            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {items.map((it) => (
                <div
                  key={it.id}
                  className="flex gap-3 rounded-xl border border-line/10 bg-surface/60 p-2.5"
                >
                  <BikeImage
                    src={it.image}
                    alt={it.name}
                    brand=""
                    model={it.name}
                    className="h-16 w-16 shrink-0 rounded-lg"
                  />
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-sm font-semibold text-content">
                        {lang === "ar" ? it.nameAr : it.name}
                      </span>
                      <button
                        onClick={() => removeItem(it.id)}
                        className="text-xs text-content-muted hover:text-rose-500"
                        title={t("remove")}
                      >
                        🗑
                      </button>
                    </div>
                    <span className="text-xs text-brand-500">
                      {formatPrice(it.price, lang)} {t("egp")}
                    </span>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setQty(it.id, it.qty - 1)}
                          className="grid h-7 w-7 place-items-center rounded-lg border border-line/15 text-content hover:bg-line/5"
                        >
                          −
                        </button>
                        <span className="w-6 text-center text-sm font-semibold text-content">
                          {it.qty}
                        </span>
                        <button
                          onClick={() => setQty(it.id, it.qty + 1)}
                          className="grid h-7 w-7 place-items-center rounded-lg border border-line/15 text-content hover:bg-line/5"
                        >
                          +
                        </button>
                      </div>
                      <span className="text-sm font-bold text-content">
                        {formatPrice(it.price * it.qty, lang)} {t("egp")}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
              <button
                onClick={clear}
                className="text-xs text-content-muted hover:text-rose-500"
              >
                {t("clearCart")}
              </button>
            </div>

            {/* Footer */}
            <div className="border-t border-line/10 p-4">
              <div className="mb-3 flex items-center justify-between text-base">
                <span className="font-semibold text-content-soft">
                  {t("total")}
                </span>
                <span className="text-xl font-extrabold text-content">
                  {formatPrice(total, lang)} {t("egp")}
                </span>
              </div>

              {status !== "authenticated" ? (
                <Link
                  href="/login?callbackUrl=/accessories"
                  onClick={close}
                  className="btn-primary w-full py-3"
                >
                  🔒 {t("cartLoginRequired")}
                </Link>
              ) : !checkingOut ? (
                <button
                  onClick={() => setCheckingOut(true)}
                  className="btn-primary w-full py-3"
                >
                  {t("checkout")}
                </button>
              ) : (
                <form onSubmit={submit} className="space-y-3">
                  <p className="text-sm font-semibold text-content">
                    {t("deliveryInfo")}
                  </p>
                  <input
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="input"
                    placeholder={t("phone")}
                    dir="ltr"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="input"
                      placeholder={t("city")}
                    />
                    <input
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="input"
                      placeholder={t("address")}
                    />
                  </div>
                  {error && (
                    <p className="rounded-lg bg-rose-500/10 px-3 py-2 text-sm text-rose-600 dark:text-rose-300">
                      {error}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary w-full py-3"
                  >
                    {loading ? t("orderPlacing") : t("confirmOrder")}
                  </button>
                </form>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
