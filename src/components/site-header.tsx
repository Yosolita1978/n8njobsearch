"use client";

import Link from "next/link";
import { useProgress } from "@/lib/progress";
import {
  completedMainModuleCount,
  totalMainModuleCount,
  type Lang,
} from "@/lib/course";
import { ui } from "@/content/ui";

const LANGS: Lang[] = ["en", "es"];

export function SiteHeader() {
  const { hydrated, role, lang, setLang, isComplete } = useProgress();
  const total = totalMainModuleCount();
  const done = completedMainModuleCount(isComplete);
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  // Fall back to "en" before hydration so the first client paint matches the
  // server, then re-render once we know the saved language.
  const activeLang: Lang = hydrated ? lang : "en";
  const t = ui[activeLang].nav;

  // Only show role-dependent UI after hydration, so server and client match.
  const showProgress = hydrated && role.length > 0;

  return (
    <header className="sticky top-0 z-20 border-b border-border bg-card/95">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-2 px-4 py-1">
        <Link
          href="/"
          aria-label={t.brandHomeLabel}
          className="group flex min-h-11 shrink-0 items-center gap-2"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/icon.png"
            alt=""
            width={32}
            height={32}
            className="h-8 w-8 mix-blend-multiply transition-transform group-hover:scale-105"
          />
          {/* Live-text wordmark, always lowercase. The small coral dot above
              the "y" is the brand's signature node. */}
          <span className="relative hidden pr-2 text-[17px] font-bold tracking-tight min-[360px]:inline">
            <span className="text-brand-coral">n8n</span>{" "}
            <span className="text-brand-navy">{t.brandWord}</span>
            <span
              aria-hidden
              className="absolute right-0 top-0.5 h-1.5 w-1.5 rounded-full bg-brand-coral"
            />
          </span>
        </Link>

        <nav className="flex items-center gap-1 text-sm sm:gap-3">
          <Link
            href="/"
            className="hidden min-h-11 items-center rounded-md px-2 text-muted sm:inline-flex transition-colors hover:bg-accent/5 hover:text-foreground"
          >
            {t.home}
          </Link>
          <Link
            href="/course"
            className="inline-flex min-h-11 items-center whitespace-nowrap rounded-md px-2 text-muted transition-colors hover:bg-accent/5 hover:text-foreground"
          >
            {t.course}
          </Link>

          {/* Language toggle: flips the saved preference, like the role. */}
          <div
            role="group"
            aria-label="Language"
            className="flex items-center rounded-full border border-border bg-background p-0.5 text-xs"
          >
            {LANGS.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                aria-pressed={activeLang === code}
                className={`inline-flex h-10 min-w-10 items-center justify-center rounded-full px-2 font-medium uppercase tracking-wide transition-colors ${
                  activeLang === code
                    ? "bg-accent text-white"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          {showProgress ? (
            <Link
              href="/course"
              title={role}
              aria-label={t.progressAria(done, total, role)}
              className="flex min-h-11 items-center gap-2 rounded-full border border-border bg-background px-3 transition-colors hover:border-accent/40"
            >
              <span
                role="progressbar"
                aria-valuenow={done}
                aria-valuemin={0}
                aria-valuemax={total}
                className="relative hidden h-1.5 w-16 overflow-hidden sm:block rounded-full bg-border"
              >
                <span
                  className="absolute inset-y-0 left-0 rounded-full bg-accent transition-all duration-500"
                  style={{ width: `${pct}%` }}
                />
              </span>
              <span className="text-xs font-medium tabular-nums text-muted">
                {done}/{total}
              </span>
            </Link>
          ) : null}
        </nav>
      </div>
    </header>
  );
}
