"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { useLanguage } from "@/context/LanguageContext";

export function LoginForm() {
  const { t } = useLanguage();
  const router = useRouter();
  const params = useSearchParams();
  const callbackUrl = params.get("callbackUrl") || "/";
  const justRegistered = params.get("registered") === "1";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
    setLoading(false);
    if (res?.error) {
      setError(t("loginError"));
    } else {
      router.push(callbackUrl);
      router.refresh();
    }
  };

  return (
    <AuthShell title={t("loginTitle")}>
      {justRegistered && (
        <p className="mb-4 rounded-lg bg-emerald-500/10 px-3 py-2 text-sm text-emerald-600 dark:text-emerald-300">
          {t("registerSuccess")}
        </p>
      )}
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="label">{t("email")}</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input"
            dir="ltr"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label className="label">{t("password")}</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="input"
            dir="ltr"
          />
        </div>
        {error && (
          <p className="rounded-lg bg-rose-500/10 px-3 py-2 text-sm text-rose-600 dark:text-rose-300">
            {error}
          </p>
        )}
        <button type="submit" disabled={loading} className="btn-primary w-full py-3">
          {loading ? t("loggingIn") : t("loginBtn")}
        </button>
      </form>
      <p className="mt-5 text-center text-sm text-content-muted">
        {t("noAccount")}{" "}
        <Link href="/register" className="font-semibold text-brand-400 hover:underline">
          {t("navRegister")}
        </Link>
      </p>
    </AuthShell>
  );
}

export function RegisterForm() {
  const { t } = useLanguage();
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password.length < 6) {
      setError(t("passwordShort"));
      return;
    }
    if (password !== confirm) {
      setError(t("passwordMismatch"));
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, password }),
      });
      setLoading(false);

      if (res.status === 409) {
        setError(t("emailExists"));
        return;
      }
      if (!res.ok) {
        setError(t("registerError"));
        return;
      }
      router.push("/login?registered=1");
    } catch {
      setLoading(false);
      setError(t("registerError"));
    }
  };

  return (
    <AuthShell title={t("registerTitle")}>
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="label">{t("name")}</label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="input"
          />
        </div>
        <div>
          <label className="label">{t("email")}</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input"
            dir="ltr"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label className="label">{t("phone")}</label>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="input"
            dir="ltr"
            placeholder="01xxxxxxxxx"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label">{t("password")}</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input"
              dir="ltr"
            />
          </div>
          <div>
            <label className="label">{t("confirmPassword")}</label>
            <input
              type="password"
              required
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className="input"
              dir="ltr"
            />
          </div>
        </div>
        {error && (
          <p className="rounded-lg bg-rose-500/10 px-3 py-2 text-sm text-rose-600 dark:text-rose-300">
            {error}
          </p>
        )}
        <button type="submit" disabled={loading} className="btn-primary w-full py-3">
          {loading ? t("registering") : t("registerBtn")}
        </button>
      </form>
      <p className="mt-5 text-center text-sm text-content-muted">
        {t("haveAccount")}{" "}
        <Link href="/login" className="font-semibold text-brand-400 hover:underline">
          {t("navLogin")}
        </Link>
      </p>
    </AuthShell>
  );
}

function AuthShell({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="container-page flex min-h-[70vh] items-center justify-center py-12">
      <div className="card w-full max-w-md p-8">
        <div className="mb-6 text-center">
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-brand-500 text-2xl shadow-glow">
            🏍
          </span>
          <h1 className="mt-3 text-2xl font-bold text-content">{title}</h1>
        </div>
        {children}
      </div>
    </div>
  );
}
