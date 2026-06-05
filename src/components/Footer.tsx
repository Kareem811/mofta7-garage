"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-line/5 bg-base/60">
      <div className="container-page py-10">
        <div className="flex flex-col items-center gap-4 text-center md:flex-row md:justify-between md:text-start">
          <div>
            <div className="flex items-center justify-center gap-2 md:justify-start">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-500 text-content">
                🏍
              </span>
              <span className="text-base font-extrabold text-content">
                {t("appName")}
              </span>
            </div>
            <p className="mt-2 max-w-md text-sm text-content-muted">
              {t("footerNote")}
            </p>
          </div>

          <div className="flex items-center gap-4 text-sm text-content-soft">
            <Link href="/" className="hover:text-brand-400">
              {t("navHome")}
            </Link>
            <Link href="/motorcycles" className="hover:text-brand-400">
              {t("navBikes")}
            </Link>
            <Link href="/login" className="hover:text-brand-400">
              {t("navLogin")}
            </Link>
          </div>
        </div>

        <div className="mt-8 border-t border-line/5 pt-6 text-center text-xs text-content-muted">
          © {year} {t("appName")} — {t("footerRights")}
        </div>
      </div>
    </footer>
  );
}
