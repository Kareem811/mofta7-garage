"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useLanguage } from "@/context/LanguageContext";
import { getStatusKey } from "@/lib/i18n";
import { formatDate, formatPrice } from "@/lib/format";
import { getUserOrders, getUserAccessoryOrders } from "@/lib/api";
import type { Order, AccessoryOrder } from "@/lib/types";

const STATUS_STYLES: Record<string, string> = {
  pending: "bg-amber-500/15 text-amber-600 dark:text-amber-300",
  confirmed: "bg-sky-500/15 text-sky-600 dark:text-sky-300",
  delivered: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300",
  cancelled: "bg-rose-500/15 text-rose-600 dark:text-rose-300",
};

export function OrdersView() {
  const { t, lang } = useLanguage();
  const { data: session, status } = useSession();
  const router = useRouter();

  const [tab, setTab] = useState<"bikes" | "accessories">("bikes");
  const [orders, setOrders] = useState<Order[]>([]);
  const [accOrders, setAccOrders] = useState<AccessoryOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login?callbackUrl=/orders");
    }
  }, [status, router]);

  useEffect(() => {
    if (status === "authenticated" && session?.user?.id) {
      Promise.all([
        getUserOrders().catch(() => []),
        getUserAccessoryOrders().catch(() => []),
      ])
        .then(([o, a]) => {
          setOrders(o);
          setAccOrders(a);
        })
        .finally(() => setLoading(false));
    }
  }, [status, session]);

  if (status === "loading" || (status === "authenticated" && loading)) {
    return (
      <div className="container-page py-20 text-center text-content-muted">...</div>
    );
  }

  const StatusBadge = ({ s }: { s: string }) => (
    <span className={`badge ${STATUS_STYLES[s] ?? ""}`}>
      {t(getStatusKey(s))}
    </span>
  );

  return (
    <div className="container-page py-8">
      <h1 className="mb-6 text-3xl font-black text-content">{t("myOrders")}</h1>

      {/* Tabs */}
      <div className="mb-6 flex gap-2">
        <button
          onClick={() => setTab("bikes")}
          className={tab === "bikes" ? "btn-primary" : "btn-outline"}
        >
          {t("bikeOrders")} ({orders.length})
        </button>
        <button
          onClick={() => setTab("accessories")}
          className={tab === "accessories" ? "btn-primary" : "btn-outline"}
        >
          {t("myAccessoryOrders")} ({accOrders.length})
        </button>
      </div>

      {tab === "bikes" &&
        (orders.length === 0 ? (
          <EmptyState
            text={t("noOrders")}
            href="/motorcycles"
            cta={t("browseBikes")}
          />
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold text-content">
                      {order.motorcycleBrand} {order.motorcycleModel}
                    </h3>
                    <StatusBadge s={order.status} />
                  </div>
                  <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-content-muted">
                    <span>
                      {t("chooseColor")}: {order.color}
                    </span>
                    <span>
                      {t("city")}: {order.city}
                    </span>
                    <span>
                      {t("orderDate")}: {formatDate(order.createdAt, lang)}
                    </span>
                  </div>
                </div>
                <div className="text-end">
                  <div className="text-xl font-extrabold text-brand-500 dark:text-brand-300">
                    {formatPrice(order.price, lang)} {t("egp")}
                  </div>
                  <Link
                    href={`/motorcycles/${order.motorcycleId}`}
                    className="text-xs text-content-muted hover:text-brand-400"
                  >
                    {t("viewDetails")} →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ))}

      {tab === "accessories" &&
        (accOrders.length === 0 ? (
          <EmptyState
            text={t("noOrders")}
            href="/accessories"
            cta={t("shopAccessories")}
          />
        ) : (
          <div className="space-y-4">
            {accOrders.map((order) => (
              <div key={order.id} className="card p-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-content">
                      {order.items.reduce((n, i) => n + i.qty, 0)} {t("items")}
                    </h3>
                    <StatusBadge s={order.status} />
                  </div>
                  <span className="text-xs text-content-muted">
                    {formatDate(order.createdAt, lang)}
                  </span>
                </div>
                <ul className="mt-3 space-y-1 text-sm text-content-soft">
                  {order.items.map((it) => (
                    <li key={it.id} className="flex justify-between">
                      <span>
                        {lang === "ar" ? it.nameAr : it.name} × {it.qty}
                      </span>
                      <span>
                        {formatPrice(it.price * it.qty, lang)} {t("egp")}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex justify-between border-t border-line/10 pt-3">
                  <span className="text-sm text-content-muted">
                    {t("city")}: {order.city}
                  </span>
                  <span className="font-extrabold text-brand-500 dark:text-brand-300">
                    {t("total")}: {formatPrice(order.total, lang)} {t("egp")}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ))}
    </div>
  );
}

function EmptyState({
  text,
  href,
  cta,
}: {
  text: string;
  href: string;
  cta: string;
}) {
  return (
    <div className="card grid place-items-center py-20 text-center">
      <div className="text-5xl">📭</div>
      <p className="mt-4 text-lg text-content-muted">{text}</p>
      <Link href={href} className="btn-primary mt-5">
        {cta}
      </Link>
    </div>
  );
}
