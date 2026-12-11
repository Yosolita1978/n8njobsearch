"use client";

import Link from "next/link";
import { useProgress } from "@/lib/progress";
import { findTrack, trackLessonHref } from "@/lib/tracks";
import { ui } from "@/content/ui";
import type { Lang } from "@/lib/course";

// One track's table of contents: modules, lessons, and progress.
// Client component because progress lives in the learner's browser.
export function TrackOverview({ trackId }: { trackId: string }) {
  const { hydrated, lang, isComplete } = useProgress();
  const activeLang: Lang = hydrated ? lang : "en";
  const t = ui[activeLang];

  const track = findTrack(trackId);
  if (!track || !track.modules) return null;

  const lessons = track.modules.flatMap((m) => m.lessons);
  const done = hydrated ? lessons.filter((l) => isComplete(l.id)).length : 0;
  const first = track.modules[0];

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <header className="space-y-3">
        <p className="text-sm font-medium text-accent">{track.level}</p>
        <h1 className="text-3xl font-bold tracking-tight">{track.title}</h1>
        <p className="text-muted">{track.tagline}</p>
        <p className="text-sm text-muted">
          {t.academy.lessonsDone(done, lessons.length)}
        </p>
        {activeLang === "es" ? (
          <p className="rounded-lg border border-border bg-card px-3 py-2 text-sm text-muted">
            {t.academy.englishOnly}
          </p>
        ) : null}
        <Link
          href={trackLessonHref(track.id, first.id, first.lessons[0].id)}
          className="inline-block rounded-lg bg-accent px-5 py-3 font-semibold text-white"
        >
          {done > 0 ? t.academy.continueTrack : t.academy.startTrack}
        </Link>
      </header>

      <ol className="mt-8 space-y-4">
        {track.modules.map((mod, index) => (
          <li key={mod.id} className="rounded-xl border border-border bg-card p-5">
            <p className="text-xs font-medium uppercase tracking-wide text-muted">
              {t.lesson.moduleLabel(index + 1)}
            </p>
            <h2 className="mt-1 text-lg font-semibold">{mod.title}</h2>
            <p className="mt-1 text-sm text-muted">{mod.outcome}</p>
            <ul className="mt-3 space-y-2">
              {mod.lessons.map((lesson) => {
                const lessonDone = hydrated && isComplete(lesson.id);
                return (
                  <li key={lesson.id}>
                    <Link
                      href={trackLessonHref(track.id, mod.id, lesson.id)}
                      className="flex min-h-11 items-center gap-3 rounded-lg border border-border bg-background px-3 py-2 hover:border-accent"
                    >
                      <span
                        aria-hidden
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-xs ${
                          lessonDone
                            ? "border-accent bg-accent text-white"
                            : "border-border text-transparent"
                        }`}
                      >
                        ✓
                      </span>
                      <span className="flex-1 text-sm">{lesson.title}</span>
                      <span className="text-xs text-muted">
                        {t.lesson.minutesDevice(lesson.estMinutes, lesson.device)}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
