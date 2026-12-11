import { notFound } from "next/navigation";
import { ui } from "@/content/ui";
import type { Lang } from "@/lib/course";
import { LessonView, type LessonViewData } from "@/components/lesson-view";
import {
  findTrack,
  learnTracks,
  nextTrack,
  trackLessonHref,
  trackLessons,
} from "@/lib/tracks";

// Pre-build every lesson route of every academy track.
export function generateStaticParams() {
  return learnTracks().flatMap((track) =>
    trackLessons(track).map(({ module, lesson }) => ({
      trackId: track.id,
      moduleId: module.id,
      lessonId: lesson.id,
    })),
  );
}

export default async function TrackLessonPage({
  params,
}: {
  params: Promise<{ trackId: string; moduleId: string; lessonId: string }>;
}) {
  const { trackId, moduleId, lessonId } = await params;
  const track = findTrack(trackId);
  if (!track || !track.modules) notFound();

  const flat = trackLessons(track);
  const index = flat.findIndex(
    (entry) => entry.module.id === moduleId && entry.lesson.id === lessonId,
  );
  if (index === -1) notFound();

  const { module, lesson } = flat[index];
  const moduleIndex = track.modules.findIndex((m) => m.id === module.id);
  const prev = index > 0 ? flat[index - 1] : null;
  const next = index < flat.length - 1 ? flat[index + 1] : null;
  const following = nextTrack(track.id);

  // Track content is English only for now, so both languages get the same
  // lesson. Only the surrounding interface (labels, links) is translated.
  const build = (lang: Lang): LessonViewData => ({
    lesson,
    moduleLabel: `${track.title} · ${ui[lang].lesson.moduleLabel(moduleIndex + 1)}`,
    prev: prev
      ? {
          href: trackLessonHref(track.id, prev.module.id, prev.lesson.id),
          title: prev.lesson.title,
        }
      : null,
    next: next
      ? {
          href: trackLessonHref(track.id, next.module.id, next.lesson.id),
          title: next.lesson.title,
        }
      : null,
    back: following
      ? { href: following.href, title: ui[lang].academy.nextTrack(following.title) }
      : { href: "/", title: ui[lang].academy.backToAcademy },
  });

  return <LessonView byLang={{ en: build("en"), es: build("es") }} />;
}
