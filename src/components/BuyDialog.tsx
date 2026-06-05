"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { formatPrice } from "@/lib/format";
import { createOrder } from "@/lib/api";
import type { Motorcycle } from "@/lib/types";

export function BuyDialog({ bike }: { bike: Motorcycle }) {
  const { t, lang } = useLanguage();
  const { data: session, status } = useSession();
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [color, setColor] = useState(bike.colors[0]?.name ?? "");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  if (status !== "authenticated") {
    return (
      <Link
        href={`/login?callbackUrl=/motorcycles/${bike.id}`}
        className="btn-primary w-full py-3 text-base"
      >
        🔒 {t("loginToBuy")}
      </Link>
    );
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await createOrder({
        motorcycleId: bike.id,
        motorcycleBrand: bike.brand,
        motorcycleModel: bike.model,
        color,
        price: bike.price,
        phone,
        address,
        city,
      });
      setDone(true);
    } catch {
      setError(t("registerError"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        disabled={!bike.inStock}
        onClick={() => setOpen(true)}
        className="btn-primary w-full py-3 text-base"
      >
        {bike.inStock ? `🛒 ${t("buyNow")}` : t("outOfStock")}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => !loading && setOpen(false)}
        >
          <div
            className="card w-full max-w-lg p-6"
            onClick={(e) => e.stopPropagation()}
          >
            {done ? (
              <div className="py-8 text-center">
                <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-500/20 text-3xl">
                  ✅
                </div>
                <h3 className="mt-4 text-xl font-bold text-content">
                  {t("orderSuccess")}
                </h3>
                <div className="mt-6 flex justify-center gap-3">
                  <button
                    onClick={() => {
                      setOpen(false);
                      router.push("/orders");
                    }}
                    className="btn-primary"
                  >
                    {t("myOrders")}
                  </button>
                  <button
                    onClick={() => {
                      setOpen(false);
                      setDone(false);
                    }}
                    className="btn-outline"
                  >
                    {t("backToBikes")}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-content">
                      {t("completeOrder")}
                    </h3>
                    <p className="text-sm text-content-muted">
                      {lang === "ar" ? bike.brandAr : bike.brand} {bike.model}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="btn-ghost px-2 py-1 text-lg"
                  >
                    ✕
                  </button>
                </div>

                <div className="rounded-xl bg-brand-500/10 p-3 text-center">
                  <span className="text-sm text-content-soft">{t("from")} </span>
                  <span className="text-2xl font-extrabold text-brand-300">
                    {formatPrice(bike.price, lang)} {t("egp")}
                  </span>
                </div>

                <div>
                  <label className="label">{t("chooseColor")}</label>
                  <div className="flex flex-wrap gap-2">
                    {bike.colors.map((c) => (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => setColor(c.name)}
                        className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-sm transition ${
                          color === c.name
                            ? "border-brand-500 bg-brand-500/10 text-content"
                            : "border-line/10 text-content-soft hover:border-line/20"
                        }`}
                      >
                        <span
                          className="h-4 w-4 rounded-full border border-line/20"
                          style={{ backgroundColor: c.hex }}
                        />
                        {lang === "ar" ? c.nameAr : c.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 border-t border-line/5 pt-3">
                  <p className="text-sm font-semibold text-content-soft">
                    {t("deliveryInfo")}
                  </p>
                  <div>
                    <label className="label">{t("phone")}</label>
                    <input
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="input"
                      placeholder="01xxxxxxxxx"
                      dir="ltr"
                    />
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="label">{t("city")}</label>
                      <input
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="input"
                      />
                    </div>
                    <div>
                      <label className="label">{t("address")}</label>
                      <input
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className="input"
                      />
                    </div>
                  </div>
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
        </div>
      )}
    </>
  );
}
