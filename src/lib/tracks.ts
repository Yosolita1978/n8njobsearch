import { tracks } from "@/content/tracks";
import type { Lesson, Module, Track } from "@/content/types";

// Read-only helpers for the tracks that live under /learn.
// Job Hunter is listed in `tracks` too, but has no modules here.

export type TrackLesson = { module: Module; lesson: Lesson };

export function findTrack(trackId: string): Track | null {
  return tracks.find((t) => t.id === trackId) ?? null;
}

// Tracks that have their lessons under /learn (every track except Job Hunter).
export function learnTracks(): Track[] {
  return tracks.filter((t) => t.modules !== undefined);
}

export function trackLessons(track: Track): TrackLesson[] {
  const out: TrackLesson[] = [];
  for (const mod of track.modules ?? []) {
    for (const lesson of mod.lessons) {
      out.push({ module: mod, lesson });
    }
  }
  return out;
}

export function trackLessonHref(
  trackId: string,
  moduleId: string,
  lessonId: string,
): string {
  return `/learn/${trackId}/${moduleId}/${lessonId}`;
}

// The track that comes after this one on the home page, so the last lesson of
// a track can point the learner onward.
export function nextTrack(trackId: string): Track | null {
  const index = tracks.findIndex((t) => t.id === trackId);
  if (index === -1 || index === tracks.length - 1) return null;
  return tracks[index + 1];
}
