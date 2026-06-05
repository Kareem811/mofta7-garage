"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useLanguage } from "@/context/LanguageContext";
import type { Motorcycle } from "@/lib/types";
import { MotorcycleCard } from "./MotorcycleCard";

export function HomeView({ bikes }: { bikes: Motorcycle[] }) {
  const { t, lang } = useLanguage();

  const featured = useMemo(
    () => bikes.filter((b) => b.featured).slice(0, 6),
    [bikes]
  );

  const brands = useMemo(() => {
    const map = new Map<string, { name: string; nameAr: string; count: number }>();
    for (const b of bikes) {
      const cur = map.get(b.brand);
      if (cur) cur.count++;
      else map.set(b.brand, { name: b.brand, nameAr: b.brandAr, count: 1 });
    }
    return Array.from(map.values()).sort((a, b) => b.count - a.count);
  }, [bikes]);

  const features = [
    { icon: "🏍", title: t("feature1Title"), desc: t("feature1Desc") },
    { icon: "⚙️", title: t("feature2Title"), desc: t("feature2Desc") },
    { icon: "💰", title: t("feature3Title"), desc: t("feature3Desc") },
    { icon: "🛒", title: t("feature4Title"), desc: t("feature4Desc") },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="container-page py-16 sm:py-24">
          <div className="mx-auto max-w-3xl text-center animate-fade-up">
            <span className="badge mb-4 border border-brand-500/30 bg-brand-500/10 text-brand-300">
              {t("tagline")}
            </span>
            <h1 className="text-4xl font-black leading-tight text-content sm:text-5xl md:text-6xl">
              {t("heroTitle")}
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-content-soft">
              {t("heroSubtitle")}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link href="/motorcycles" className="btn-primary px-6 py-3 text-base">
                {t("browseBikes")} →
              </Link>
              <Link
                href="/register"
                className="btn border-2 border-brand-500 bg-transparent px-6 py-3 text-base font-semibold text-brand-600 transition hover:bg-brand-500 hover:text-white dark:text-brand-400 dark:hover:text-white"
              >
                {t("navRegister")}
              </Link>
            </div>

            <div className="mt-10 flex items-center justify-center gap-8 text-center">
              <Stat value={`${bikes.length}+`} label={t("navBikes")} />
              <div className="h-10 w-px bg-line/10" />
              <Stat value={`${brands.length}`} label={t("brand")} />
              <div className="h-10 w-px bg-line/10" />
              <Stat value="5" label={t("origin")} />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container-page py-12">
        <h2 className="mb-8 text-center text-2xl font-bold text-content sm:text-3xl">
          {t("whyUs")}
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.title} className="card p-6 text-center">
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand-500/15 text-2xl">
                {f.icon}
              </div>
              <h3 className="mt-4 text-lg font-bold text-content">{f.title}</h3>
              <p className="mt-1.5 text-sm text-content-muted">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Brands */}
      <section className="container-page py-12">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-content sm:text-3xl">
            {t("browseByBrand")}
          </h2>
          <Link href="/motorcycles" className="text-sm text-brand-400 hover:underline">
            {t("viewAll")} →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {brands.map((b) => (
            <Link
              key={b.name}
              href={`/motorcycles?brand=${encodeURIComponent(b.name)}`}
              className="card flex flex-col items-center justify-center gap-1 p-5 transition hover:border-brand-500/50 hover:bg-line/5"
            >
              <span className="text-base font-bold text-content">
                {lang === "ar" ? b.nameAr : b.name}
              </span>
              <span className="text-xs text-content-muted">
                {b.count} {t("navBikes")}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="container-page py-12">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-content sm:text-3xl">
            {t("featuredBikes")}
          </h2>
          <Link href="/motorcycles" className="text-sm text-brand-400 hover:underline">
            {t("viewAll")} →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((bike) => (
            <MotorcycleCard key={bike.id} bike={bike} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container-page py-12">
        <div className="card relative overflow-hidden bg-gradient-to-br from-brand-600/30 via-surface to-surface p-10 text-center">
          <h2 className="text-2xl font-bold text-content sm:text-3xl">
            {t("ctaTitle")}
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-content-soft">{t("ctaDesc")}</p>
          <Link
            href="/motorcycles"
            className="btn-primary mt-6 px-6 py-3 text-base"
          >
            {t("browseBikes")} →
          </Link>
        </div>
      </section>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="text-2xl font-extrabold text-brand-400 sm:text-3xl">
        {value}
      </div>
      <div className="text-xs text-content-muted">{label}</div>
    </div>
  );
}
