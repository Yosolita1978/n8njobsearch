// The academy's tracks, in the order learners should take them:
// Foundations first, then projects from simplest to fullest.
// Track content is English only for now; Job Hunter has both languages.

import type { Track } from "../types";
import { foundationsModules } from "./foundations";
import { morningBriefModules } from "./morning-brief";
import { posterModules } from "./poster";

export const tracks: Track[] = [
  {
    id: "foundations",
    title: "Foundations",
    tagline:
      "Triggers, items, mapping, IF and Merge, pinning test data, and reading a failed run. The habits every project below relies on.",
    level: "Start here",
    teaches: ["Triggers", "Items", "Expressions", "IF", "Filter", "Merge", "Pin data", "Executions"],
    href: "/learn/foundations",
    modules: foundationsModules,
  },
  {
    id: "morning-brief",
    title: "Morning Brief",
    tagline:
      "An AI agent reads your news feeds every morning, picks what matters for your topics, and sends the brief to your phone.",
    level: "First AI project",
    teaches: ["Schedule Trigger", "RSS", "Split Out", "Aggregate", "AI Agent", "Tools", "Telegram"],
    href: "/learn/morning-brief",
    modules: morningBriefModules,
  },
  {
    id: "poster",
    title: "Prompt to Poster",
    tagline:
      "Someone fills in a form, one Gemini model writes art direction for another, and a finished promo card lands in Google Drive.",
    level: "Intermediate",
    teaches: ["Form Trigger", "HTTP Request", "Prompt chaining", "Structured output", "Edit Image", "Google Drive"],
    href: "/learn/poster",
    modules: posterModules,
  },
  {
    id: "job-hunter",
    title: "Job Hunter",
    tagline:
      "A daily job hunt that finds truly remote roles, scores them with AI, remembers what it has seen, and drafts a grounded cover letter.",
    level: "Full build",
    teaches: ["Search API", "Code node", "Supabase", "AI scoring", "Google Docs", "Loops"],
    href: "/job-hunter",
  },
];
