// Prompt to Poster: turn a talk idea into a promo card by chaining two Gemini
// models. First run live at GDG Seattle DevFest, November 7, 2026. Every
// pitfall here happened during that build; the full list lives in the repo's
// troubleshooting guide.

import type { Module } from "../types";

const REPO = "https://github.com/Yosolita1978/Devfest---N8N-Prompt-to-post";

export const posterModules: Module[] = [
  {
    id: "pp1-setup",
    title: "Get access to Gemini",
    outcome:
      "After this n8n can call Gemini models on your own Google Cloud project, without your password ever being used.",
    lessons: [
      {
        id: "pp1-1-cloud",
        moduleId: "pp1-setup",
        title: "A Google Cloud project and a robot user",
        estMinutes: 30,
        device: "laptop",
        why: "Both Gemini models in this project run on Google Cloud (Vertex AI). n8n logs in as a service account, a robot user with one permission, so your personal Google password is never stored anywhere.",
        steps: [
          "Open the Google Cloud console, pick or create a project, and copy its Project ID.",
          "Make sure billing is on for that project. Gemini calls are billed per request.",
          "Open the Vertex AI API page (link below), check your project is selected, and click Enable.",
          "Open Service Accounts, create one named n8n-poster, and give it the role Agent Platform User (technical ID roles/aiplatform.user).",
          "Open the service account, go to Keys, and create a new JSON key. A file downloads.",
          "In n8n, create a Google Service Account API credential. Paste client_email and private_key from the file, turn on Set up for use in HTTP Request node, and set the scope below.",
        ],
        snippets: [
          {
            label: "Scope",
            code: `https://www.googleapis.com/auth/cloud-platform`,
          },
        ],
        links: [
          { label: "Google Cloud console", href: "https://console.cloud.google.com" },
          {
            label: "Enable the Vertex AI API",
            href: "https://console.cloud.google.com/apis/library/aiplatform.googleapis.com",
          },
          {
            label: "Full setup guide with checks after each step",
            href: `${REPO}/blob/main/docs/setup-guide.md`,
          },
        ],
        tryIt:
          "Write down your Project ID somewhere you can copy it from. You will paste it into two nodes in the next lesson.",
        check:
          "n8n saves the Google Service Account API credential with no red error.",
        pitfall: {
          title: "The key file is a password",
          body: "Anyone with that JSON file can spend money on your project. Keep it out of repositories, chats, and screen shares. If it leaks, delete the key in the Keys tab and the copy stops working right away.",
        },
        asides: [
          {
            title: "Names changed in 2026",
            body: [
              "Vertex AI also shows up as Agent Platform in the console, and the old Vertex AI User role is now Agent Platform User. Searching the old names finds the wrong things, so use the direct links.",
              "Free Google AI Pro vouchers are personal subscriptions. They cannot pay for a Cloud project.",
            ],
            tone: "sky",
          },
        ],
      },
    ],
  },
  {
    id: "pp2-chain",
    title: "Walk the chain",
    outcome:
      "After this you have the poster workflow running, and you can explain what each of its 10 nodes does and why it is there.",
    lessons: [
      {
        id: "pp2-1-import",
        moduleId: "pp2-chain",
        title: "Import it and connect your accounts",
        estMinutes: 15,
        device: "laptop",
        why: "This workflow has long Gemini request bodies that are easy to mistype. You start from the finished version, connect your own accounts, and then study it node by node. Reading a real workflow is a skill on its own.",
        steps: [
          "Download the workflow below. In n8n, create a workflow, open the ⋯ menu, and choose Import from File.",
          "Open Gemini - write copy and Gemini image - draw background. In each URL, replace YOUR_PROJECT_ID with your Project ID.",
          "In both Gemini nodes, pick your Google Service Account credential.",
          "In Google Drive, create a folder for your posters and copy its ID from the address bar (the part after folders/).",
          "Open Save to gallery. Set Authentication to OAuth2, sign in with your own Google account, and paste the folder ID.",
          "Save. None of the nodes should show a warning triangle.",
        ],
        download: {
          label: "The Prompt to Poster workflow",
          href: "/workflows/prompt-to-poster.json",
          filename: "prompt-to-poster.json",
        },
        tryIt:
          "Before running anything, follow the connection lines from the form to the end and guess what each node does from its name alone.",
        check: "All 10 nodes are connected and none shows a warning.",
        pitfall: {
          title: "\"Service Accounts do not have storage quota\"",
          body: "If Save to gallery uses the service account, Drive refuses: robot users have no Drive storage. Gemini uses the robot; Drive uses you, through OAuth2.",
        },
      },
      {
        id: "pp2-2-form",
        moduleId: "pp2-chain",
        title: "The form and the first safety check",
        estMinutes: 12,
        device: "phone",
        why: "The Form Trigger gives anyone a web form without building a website. Because strangers type into it, the very next node checks for blocked words. It is instant, free, and runs before any paid model is called.",
        steps: [
          "Open Talk idea form. It has three fields: Talk title, Topic, and Vibe, a dropdown with five options.",
          "Click Execute workflow. n8n starts listening for one test submission.",
          "On your phone, open your test form URL (it contains /form-test/) and submit the example below.",
          "Back in n8n, open Blocked words?. It is an IF node with one regular expression that checks the title and topic.",
          "Look at which branch your submission took. A clean idea goes on, a blocked one stops quietly.",
        ],
        snippets: [
          {
            label: "A test submission",
            code: `Talk title: Teaching Robots to Salsa
Topic: Reinforcement learning for motion, explained with dance
Vibe: retro`,
          },
        ],
        tryIt:
          "Submit an idea with a blocked word in the title. Check the Executions tab: the run stopped at Blocked words? and no Gemini call was made.",
        check:
          "You can find your submission's data in the form node's output and see which IF branch it took.",
        pitfall: {
          title: "The form page is blank in desktop Chrome",
          body: "During the build, the test form showed an empty page in a desktop Chrome while the same URL worked fine on phones. We never confirmed the cause (likely an extension). Test forms on your phone, which is also what your users will use.",
        },
      },
      {
        id: "pp2-3-chain",
        moduleId: "pp2-chain",
        title: "One model writes the prompt for another",
        estMinutes: 15,
        device: "laptop",
        why: "People describe a vibe, like 'retro'. Image models work best with art direction: subject, style, palette, lighting, composition. The first Gemini call translates one into the other, and decides whether the idea is safe at all. This is prompt chaining.",
        steps: [
          "Open Gemini - write copy. It is an HTTP Request node calling Vertex AI directly, so you can see the whole request.",
          "Read the system instruction in the body: it asks for a safety decision first, then a headline, a tagline, and an image_prompt.",
          "Find responseSchema in the body. It forces Gemini to answer in exactly that JSON shape, with is_appropriate first so it decides before it writes.",
          "Open Read Gemini copy. Each field uses JSON.parse on Gemini's answer to pull out one value.",
          "Open Is it appropriate?. It is the second safety check: an IF that stops the run when Gemini said no.",
          "Run a submission and read Gemini's image_prompt in Read Gemini copy. Compare it with the vibe you picked.",
        ],
        links: [
          {
            label: "The full prompt and response schema",
            href: `${REPO}/blob/main/prompts/gemini-prompt.md`,
          },
        ],
        tryIt:
          "Submit an idea that dodges the word list, for example with a misspelled political word. See whether Gemini's check catches it, and read its reason in the output.",
        check:
          "You can explain why there are two safety checks and what each one catches.",
        pitfall: {
          title: "A 404 that looks like 'model does not exist'",
          body: "The current Gemini models only run on the global location, not on regional ones like us-central1. Calling the right model on the wrong location returns a 404. Two older models were also retired weeks before the event, so when a model is 'not found', check its page for retirement and locations first.",
        },
      },
      {
        id: "pp2-4-image",
        moduleId: "pp2-chain",
        title: "Draw the picture, then let n8n write the words",
        estMinutes: 15,
        device: "laptop",
        why: "The image model draws only the background. n8n adds the headline and tagline itself, so the text is always spelled exactly as written and lands in the same place on every card. Use AI for what it is good at, and plain nodes for what must be exact.",
        steps: [
          "Open Gemini image - draw background. Its body sends the image_prompt and asks for a 3:4 image.",
          "Open Pick image data. It finds the part of Gemini's answer that holds the image, as base64 text.",
          "Open Base64 to image. It turns that text into a real image file.",
          "Open Add headline and tagline. It is an Edit Image node with several steps: resize, draw a dark band, write the headline, write the tagline.",
          "Run a submission and click View on the final image in the output.",
        ],
        images: [
          {
            src: "/images/poster/n8n.jpg",
            caption: "Text added by n8n: exact spelling, same position on every card.",
            afterStep: 4,
          },
          {
            src: "/images/poster/model-text.jpg",
            caption: "Text drawn by the image model: it can look good, but you do not control it.",
            afterStep: 4,
          },
        ],
        tryIt:
          "Change the band color or the font size in Add headline and tagline and run again. Small, exact changes like this are why the text step is not AI.",
        check:
          "Your poster has your headline and tagline on a dark band at the bottom.",
        pitfall: {
          title: "\"Cannot read properties of undefined\" after the image step",
          body: "When the image model refuses a prompt, for example for safety, its answer has no image part, and Pick image data finds nothing. Open the image node's output to read what Gemini said instead.",
        },
      },
    ],
  },
  {
    id: "pp3-yours",
    title: "Make it yours",
    outcome:
      "After this your form is live for real users, and you know how to point the same chain at a different output.",
    lessons: [
      {
        id: "pp3-1-publish",
        moduleId: "pp3-yours",
        title: "Publish it and change what it makes",
        estMinutes: 15,
        device: "laptop",
        why: "The test URL only works while the editor is listening, for one submission at a time. Publishing gives you a permanent form URL. After that, prompt chaining works far beyond posters.",
        steps: [
          "Click Publish at the top right.",
          "Your permanent form URL is the test URL without -test: /form/ instead of /form-test/.",
          "Close the editor, submit from your phone, and check that a new card lands in your Drive folder.",
          "From now on, submissions do not appear on the canvas. Find them in the Executions tab.",
        ],
        tryIt:
          "Change what the chain makes. Edit the Vibe options in the form, then rewrite the art director instructions in Gemini - write copy for a different output: product photos, YouTube thumbnails, event badges, or illustrations for a doc.",
        check:
          "A submission from your phone, with the editor closed, creates a new file in Drive.",
        asides: [
          {
            title: "Swap the pieces",
            body: [
              "Swap the trigger: a Schedule Trigger with a list of ideas makes a poster every day.",
              "Swap the destination: send the image with a Telegram node (Send Photo) instead of saving it to Drive.",
              "Swap the model: any image model with an HTTP API fits in the same spot. Only the request body and the Pick image data path change.",
            ],
            tone: "violet",
          },
        ],
      },
    ],
  },
];
