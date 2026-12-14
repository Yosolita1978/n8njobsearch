# The Workflow PNW Club

Learn n8n by building real workflows, one small step at a time.

Live site: **https://workflowclub.vercel.app**

Every lesson tells you why the step matters, walks you through it, gives you a short task to try on your own, and ends with a check so you know it worked.

## Tracks

Take them in order. Foundations teaches the habits that every project after it relies on.

| Track | Level | What you build | Lessons |
| --- | --- | --- | --- |
| [Foundations](https://workflowclub.vercel.app/learn/foundations) | Start here | Triggers, items, mapping, IF and Merge, pinning test data, and reading a failed run | 8 |
| [Morning brief](https://workflowclub.vercel.app/learn/morning-brief) | First AI project | An AI agent reads your news feeds every morning and sends a brief to your phone | 7 |
| [Prompt to poster](https://workflowclub.vercel.app/learn/poster) | Intermediate | A form feeds two Gemini models that create a promo card and save it to Google Drive | 6 |
| [Job hunter](https://workflowclub.vercel.app/job-hunter) | Full build | A daily job hunt that finds remote roles, scores them with AI, and drafts a cover letter | 22 |

The new tracks are in English for now. Job hunter is in English and Spanish.

## Run it locally

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Where things live

| Path | What it holds |
| --- | --- |
| `src/app/learn/` | Pages for the Foundations, Morning brief, and Prompt to poster tracks (`/learn/<track>/<module>/<lesson>`) |
| `src/app/course/` and `src/app/job-hunter/` | Pages for the Job hunter course |
| `src/content/tracks/` | Lesson content for the newer tracks, one file per track. `index.ts` sets the track order |
| `src/content/course.ts` and `course.es.ts` | Job hunter lessons in English and Spanish |
| `src/content/types.ts` | The shape of a lesson: why, steps, images, snippets, try it, check |
| `src/content/ui.ts` | Interface text in both languages |
| `src/components/` | Shared pieces such as the lesson page |
| `public/workflows/` | n8n workflow files learners can download and import |
| `public/images/` | Screenshots used inside lessons |
| `public/videos/` | Short screen recordings for the most confusing lessons |

## Add a video to a lesson

Videos are saved for the lessons people find most confusing, so the repo stays small.

1. Copy the `.mp4` into `public/videos/`, named after the lesson id (for example `f1-2-items.mp4`).
2. In that lesson's track file, add a `watch` entry with the path and one plain sentence that says what the video shows:

   ```ts
   watch: {
     src: "/videos/f1-2-items.mp4",
     caption: "One item with a list of snacks goes into Split Out, and three items come out.",
   },
   ```

Files ending in `.mp4` play in a vertical (9:16) player. A YouTube embed link still works and shows in a 16:9 frame.

## Built with

- [Next.js](https://nextjs.org) and React
- [Tailwind CSS](https://tailwindcss.com)
- Deployed on [Vercel](https://vercel.com)
