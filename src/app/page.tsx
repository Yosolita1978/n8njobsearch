"use client";

import Link from "next/link";
import { tracks } from "@/content/tracks";
import { ui } from "@/content/ui";
import { useProgress } from "@/lib/progress";
import type { Lang } from "@/lib/course";

// The academy home: Foundations first, then the three projects in order.
export default function AcademyHome() {
  const { hydrated, lang, isComplete } = useProgress();
  const activeLang: Lang = hydrated ? lang : "en";
  const t = ui[activeLang];

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:py-16">
      <section className="space-y-4">
        <p className="text-sm font-medium text-accent">{t.academy.eyebrow}</p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {t.academy.title}
        </h1>
        <p className="text-lg text-muted">{t.academy.intro}</p>
      </section>

      <aside className="mt-8 rounded-r-lg border-l-4 border-accent bg-accent/5 py-3 pl-4 pr-4">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-accent">
          {t.academy.pathTitle}
        </p>
        <p className="mt-1 text-sm text-muted">{t.academy.pathBody}</p>
      </aside>

      <ol className="mt-8 space-y-4">
        {tracks.map((track, index) => {
          const lessons = (track.modules ?? []).flatMap((m) => m.lessons);
          const done = hydrated
            ? lessons.filter((l) => isComplete(l.id)).length
            : 0;
          return (
            <li key={track.id}>
              <Link
                href={track.href}
                className="block rounded-xl border border-border bg-card p-5 transition-colors hover:border-accent"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted">
                    {index + 1} · {track.level}
                  </p>
                  {lessons.length > 0 && done === lessons.length ? (
                    <p className="rounded-full border border-brand-gold bg-brand-gold-soft px-2 py-0.5 text-xs font-semibold text-brand-navy">
                      ★ {t.academy.completed}
                    </p>
                  ) : lessons.length > 0 ? (
                    <p className="text-xs tabular-nums text-muted">
                      {t.academy.lessonsDone(done, lessons.length)}
                    </p>
                  ) : null}
                </div>
                <h2 className="mt-1 text-xl font-semibold">{track.title}</h2>
                <p className="mt-1 text-sm text-muted">{track.tagline}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {track.teaches.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-border bg-background px-2 py-0.5 text-xs text-muted"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm font-semibold text-accent">
                  {t.academy.openTrack} {track.title} →
                </p>
              </Link>
            </li>
          );
        })}
      </ol>

      <section className="mt-10 border-t border-border pt-8">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/brand/logo-stacked.jpg"
          alt="n8n academy"
          width={480}
          height={341}
          loading="lazy"
          className="mx-auto h-auto w-40 mix-blend-multiply"
        />
        <p className="mt-6 text-center text-sm text-muted">
          {t.landing.builtBy}{" "}
          <span className="font-medium text-foreground">Cristina Rodriguez</span>
          {" · "}
          <a
            href="https://www.yosola.co/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-accent underline-offset-2 hover:underline"
          >
            {t.landing.website}
          </a>
          {" · "}
          <a
            href="https://www.linkedin.com/in/crissrodriguez/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-accent underline-offset-2 hover:underline"
          >
            {t.landing.linkedin}
          </a>
        </p>
      </section>
    </div>
  );
}
