"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { LangToggle } from "./LangToggle";
import { ThemeToggle } from "./ThemeToggle";
import { CartButton } from "./CartButton";

export function Navbar() {
  const { t } = useLanguage();
  const { data: session, status } = useSession();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/", label: t("navHome") },
    { href: "/motorcycles", label: t("navBikes") },
    { href: "/accessories", label: t("navAccessories") },
  ];
  if (session) links.push({ href: "/orders", label: t("navOrders") });

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-line/5 bg-base/80 backdrop-blur-md">
      <nav className="container-page flex h-16 items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-500 text-lg font-black text-content shadow-glow">
            🏍
          </span>
          <span className="text-lg font-extrabold text-content">
            {t("appName")}
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`btn-ghost px-3 py-2 ${
                isActive(l.href) ? "text-brand-400" : ""
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2">
          <CartButton />
          <ThemeToggle />
          <LangToggle />

          {status === "authenticated" ? (
            <div className="hidden items-center gap-2 md:flex">
              <span className="text-sm text-content-soft">
                {t("welcome")},{" "}
                <span className="font-semibold text-content">
                  {session.user?.name}
                </span>
              </span>
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="btn-outline px-3 py-1.5 text-xs"
              >
                {t("navLogout")}
              </button>
            </div>
          ) : (
            <div className="hidden items-center gap-2 md:flex">
              <Link href="/login" className="btn-ghost px-3 py-1.5 text-sm">
                {t("navLogin")}
              </Link>
              <Link href="/register" className="btn-primary px-4 py-1.5 text-sm">
                {t("navRegister")}
              </Link>
            </div>
          )}

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen((o) => !o)}
            className="btn-outline px-2.5 py-2 md:hidden"
            aria-label="Menu"
          >
            <span className="block h-0.5 w-5 bg-current" />
            <span className="mt-1 block h-0.5 w-5 bg-current" />
            <span className="mt-1 block h-0.5 w-5 bg-current" />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-line/5 bg-base/95 md:hidden">
          <div className="container-page flex flex-col gap-1 py-3">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`btn-ghost justify-start ${
                  isActive(l.href) ? "text-brand-400" : ""
                }`}
              >
                {l.label}
              </Link>
            ))}
            <div className="my-2 h-px bg-line/5" />
            {session ? (
              <>
                <span className="px-4 py-1 text-sm text-content-muted">
                  {t("welcome")}, {session.user?.name}
                </span>
                <button
                  onClick={() => {
                    setOpen(false);
                    signOut({ callbackUrl: "/" });
                  }}
                  className="btn-outline justify-start"
                >
                  {t("navLogout")}
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="btn-outline justify-start"
                >
                  {t("navLogin")}
                </Link>
                <Link
                  href="/register"
                  onClick={() => setOpen(false)}
                  className="btn-primary justify-start"
                >
                  {t("navRegister")}
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
