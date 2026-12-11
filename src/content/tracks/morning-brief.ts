// Morning Brief: a daily news brief, picked by an AI agent, sent to your phone.
// First AI project in the academy. The numbers in the asides (tokens, seconds)
// come from the real test runs on December 11, 2026.

import type { Module } from "../types";

export const morningBriefModules: Module[] = [
  {
    id: "mb1-collect",
    title: "Collect the news",
    outcome:
      "After this you have a workflow that wakes up every morning, reads your news feeds, and hands over one short, clean list of stories.",
    lessons: [
      {
        id: "mb1-1-settings",
        moduleId: "mb1-collect",
        title: "Put your settings in one place",
        estMinutes: 10,
        device: "laptop",
        why: "Your topics and news sources will change. If they live in one node at the top, anyone can adapt the workflow without touching the logic. This is the 'swappable pieces' habit from Foundations.",
        steps: [
          "Create a new workflow and name it Morning Brief.",
          "Add a Schedule Trigger. Set Trigger Interval to Days and Trigger at Hour to 7am. Rename it Every morning at 7.",
          "Add an Edit Fields (Set) node and rename it Your brief settings.",
          "Add three fields: topics (String), feeds (Array), and max_items (Number). Use the values below.",
          "Execute the step and check the output: one item with your three settings.",
          "Pin this output, so you can test the next steps without the trigger.",
        ],
        snippets: [
          {
            label: "topics (String) — write your own",
            code: `AI agents, n8n and automation, Seattle tech`,
          },
          {
            label: "feeds (Array) — any RSS feeds you like",
            code: `["https://blog.n8n.io/rss/", "https://news.ycombinator.com/rss", "https://www.geekwire.com/feed/", "https://www.theverge.com/rss/ai-artificial-intelligence/index.xml"]`,
          },
          {
            label: "max_items (Number)",
            code: `5`,
          },
        ],
        tryIt:
          "Replace the topics with three things you actually care about, and swap at least one feed for a site you read. Most news sites and blogs have an RSS feed at /feed or /rss.",
        check:
          "Your settings node outputs one item with topics, a list of feeds, and max_items.",
      },
      {
        id: "mb1-2-read",
        moduleId: "mb1-collect",
        title: "Read every feed",
        estMinutes: 10,
        device: "laptop",
        why: "One settings item holds a list of feeds. Split Out turns it into one item per feed, and the RSS Read node then runs once per feed. This is the 'one in, many out' idea from Foundations, doing real work.",
        steps: [
          "Add a Split Out node after the settings. In Fields To Split Out, type feeds. Rename it One item per feed.",
          "Execute it. The connection line says 4 items.",
          "Add an RSS Read node. In URL, switch to expression and use the snippet below. Rename it Read each feed.",
          "Open its Settings tab and set On Error to Continue. A broken feed should not cancel your whole brief.",
          "Execute it. The line now shows dozens of items: every story from every feed.",
        ],
        snippets: [
          {
            label: "URL (expression)",
            code: `{{ $json.feeds }}`,
          },
        ],
        tryIt:
          "Add a feed URL that does not exist to your settings and run again. Check that the other feeds still come through.",
        check:
          "Read each feed outputs stories from every feed, each with a title and a link.",
        pitfall: {
          title: "One slow feed can freeze the whole run",
          body: "During testing, the hnrss.org Hacker News feed never answered and the run sat waiting for over a minute. On Error only helps when a feed fails, not when it hangs. The fix: we switched to the official news.ycombinator.com/rss feed, and in lesson 3.2 you add a workflow timeout as a safety net.",
        },
      },
      {
        id: "mb1-3-short",
        moduleId: "mb1-collect",
        title: "Keep the short version",
        estMinutes: 12,
        device: "laptop",
        why: "Feeds send far more than you need, often the full article. AI models charge by the amount of text you send them. Trimming every story to a title, link, date, and short snippet is the single biggest cost saving in this project.",
        steps: [
          "Add an Edit Fields (Set) node after the feed reader and rename it Keep the short version.",
          "Add four String fields: title, link, date, and snippet, with the expressions below. Leave Include Other Input Fields off, so everything else is dropped.",
          "Execute it and compare the JSON view with the feed reader's. Each story is now a few lines.",
          "Add an Aggregate node. Choose All Item Data, and put it in a field named stories. Rename it Put stories in one list.",
          "Execute it. Dozens of items became one item with a list inside. That one item is what the agent will read.",
        ],
        snippets: [
          { label: "title", code: `{{ $json.title }}` },
          { label: "link", code: `{{ $json.link }}` },
          { label: "date", code: `{{ $json.isoDate }}` },
          {
            label: "snippet (first 280 characters only)",
            code: `{{ ($json.contentSnippet || '').slice(0, 280) }}`,
          },
        ],
        tryIt:
          "Change 280 to 100 and decide whether the snippets still tell you what each story is about.",
        check:
          "Put stories in one list outputs exactly 1 item with a stories list inside.",
        asides: [
          {
            title: "Real numbers from our first build",
            body: [
              "The first version let the AI read the feeds itself, full articles included. One run used about 612,000 tokens.",
              "With this trimming step, the same brief used about 20,000 tokens: roughly 30 times less, and faster too.",
            ],
            tone: "emerald",
          },
        ],
      },
    ],
  },
  {
    id: "mb2-agent",
    title: "Add the agent",
    outcome:
      "After this an AI agent reads your list, decides which stories matter for your topics, and opens a few to understand them before it writes.",
    lessons: [
      {
        id: "mb2-1-agent",
        moduleId: "mb2-agent",
        title: "An agent and its model",
        estMinutes: 15,
        device: "laptop",
        why: "So far every step did exactly what you told it. An agent is different: you give it a goal and rules, and it decides the steps. It needs two parts: the AI Agent node (the decision loop) and a chat model (the brain it thinks with).",
        steps: [
          "Add an AI Agent node after Put stories in one list. Rename it Morning brief agent.",
          "Set Source for Prompt to Define below and paste the prompt below. Notice it reads your topics from the settings node by name.",
          "Under Options, add System Message and paste the system message below.",
          "Click the + under Chat Model and pick the model you have access to. We used Google Vertex Chat Model with gemini-3.8-flash; OpenAI and the Gemini API work the same way.",
          "Create the model's credential when n8n asks. If you use Vertex AI, set Region to Global.",
          "Execute the agent step and read the output: a draft of your brief.",
        ],
        snippets: [
          {
            label: "Prompt (expression)",
            code: `Make my morning brief for today, {{ $now.toFormat('cccc, LLLL d') }}.

My topics: {{ $('Your brief settings').first().json.topics }}

Pick the {{ $('Your brief settings').first().json.max_items }} stories that matter most for my topics.

Today's stories (title, link, date, snippet):
{{ JSON.stringify($json.stories) }}`,
          },
          {
            label: "System Message",
            code: `You are a morning news scout.

How to work:
1. Scan the list of stories. Keep only ones from the last 48 hours that match the user's topics. Skip duplicates.
2. If a snippet is too thin to say why a story matters, open it with the Read a story tool. Open at most 3 stories.
3. Pick the best ones and write the brief.

Reply in plain text for a phone screen, no markdown symbols:
- First line: Good morning! + one short sentence on the overall theme.
- Then each story as: a number, the headline, one sentence on why it matters, and the link on its own line.
- Nothing after the last story.

Never invent stories or links. Use only the list and what the tool returned.`,
          },
        ],
        tryIt:
          "Change the System Message so the brief is written for someone new to tech. Run again and compare the tone.",
        check:
          "The agent outputs a brief with real headlines and links that exist in your stories list.",
        pitfall: {
          title: "\"Function call is missing a thought_signature\"",
          body: "With Gemini 3 models, an older AI Agent node version failed on its second model call with this error. The fix was using the latest AI Agent node. If you import an old workflow and see it, replace the agent with a fresh one from the node panel.",
        },
        asides: [
          {
            title: "Prompt vs System Message",
            body: [
              "The prompt is today's request, with today's data mapped in.",
              "The System Message is the job description: how to work, what format to use, and what never to do. It stays the same every day.",
            ],
            tone: "violet",
            after: "steps",
          },
        ],
      },
      {
        id: "mb2-2-tool",
        moduleId: "mb2-agent",
        title: "Give the agent one tool",
        estMinutes: 12,
        device: "laptop",
        why: "A tool lets the agent act, not just write. Here it can open a story's page when the snippet is too thin. The agent decides when to use it, which is what makes it an agent and not a fixed chain.",
        steps: [
          "Click the + under Tool on the agent and choose HTTP Request Tool. Rename it Read a story.",
          "In Description, write when the agent should use it (snippet below). The agent reads this to decide.",
          "In URL, paste the $fromAI expression below. It lets the agent fill in the link itself.",
          "Turn on Optimize Response. Set Expected Response Type to HTML, turn on Return Only Content, and turn on Truncate Response with Max Response Characters set to 6000.",
          "Run the agent step again. In the Logs panel, open the agent's row: you can see every model call and every time it chose to open a story.",
        ],
        snippets: [
          {
            label: "Description",
            code: `Opens one story link and returns the page text. Use it only when the snippet is not enough to explain why the story matters.`,
          },
          {
            label: "URL (expression)",
            code: `{{ $fromAI('url', 'The link of the story to open, copied exactly from the list', 'string') }}`,
          },
        ],
        tryIt:
          "Change 'at most 3 stories' to 'at most 1' in the System Message. Run it and count the tool calls in the Logs.",
        check:
          "The Logs show at least one Read a story call, and the brief still only uses links from your list.",
        asides: [
          {
            title: "Why the size limit",
            body: [
              "A web page can be huge. Without Truncate Response, one page could cost more than the whole rest of the brief.",
              "6000 characters is enough for the first part of an article, which is usually where the point is.",
            ],
            tone: "sky",
          },
        ],
      },
    ],
  },
  {
    id: "mb3-deliver",
    title: "Deliver it and let it run",
    outcome:
      "After this the brief arrives on your phone every morning, and the workflow protects itself from hangs.",
    lessons: [
      {
        id: "mb3-1-telegram",
        moduleId: "mb3-deliver",
        title: "Send it to your phone",
        estMinutes: 15,
        device: "laptop",
        why: "An automation is only useful if the result reaches you where you already are. Telegram bots are free, n8n has a built-in node, and setup takes a few minutes on your phone.",
        steps: [
          "In Telegram, open @BotFather and send /newbot. Pick a name and a username ending in bot. BotFather replies with a token.",
          "In n8n, create a Telegram API credential and paste the token there, never into a node field.",
          "Open your new bot in Telegram and send /start. A bot can only message people who wrote to it first.",
          "Message @userinfobot and copy the Id number it sends back. That is your chat ID.",
          "Add a Telegram node after the agent: Resource Message, Operation Send Message. Rename it Send to my phone.",
          "Paste your chat ID, set Text to the expression below, and under Additional Fields turn off Append n8n Attribution.",
          "Execute the workflow. Your phone should buzz.",
        ],
        snippets: [
          {
            label: "Text (expression)",
            code: `{{ $json.output }}`,
          },
        ],
        links: [
          { label: "Open @BotFather", href: "https://t.me/BotFather" },
          { label: "Open @userinfobot", href: "https://t.me/userinfobot" },
        ],
        tryIt:
          "Swap the delivery: replace the Telegram node with Gmail, Slack, or Discord. The agent's output stays the same; only the last node changes.",
        check:
          "The brief arrives in Telegram with five stories and working links.",
        pitfall: {
          title: "Check which bot a credential belongs to",
          body: "n8n never shows a token again after you save it. In our build, a credential we thought was one bot turned out to be another. The Telegram node's output shows the sender's username under from, so check it after your first message.",
        },
      },
      {
        id: "mb3-2-publish",
        moduleId: "mb3-deliver",
        title: "Publish it, with a safety net",
        estMinutes: 8,
        device: "laptop",
        why: "Until you publish, the workflow only runs when you click. Publishing lets the Schedule Trigger fire on its own. Before that, two settings make sure it runs at the right time and can never hang forever.",
        steps: [
          "Unpin Your brief settings and run the whole workflow once with real data.",
          "Open the ⋯ menu at the top and choose Settings.",
          "Check Timezone. 7 AM means 7 AM in this time zone, so make sure it is yours.",
          "Turn on Timeout Workflow and set it to 3 minutes. A normal run takes under a minute.",
          "Save the settings, then click Publish at the top right.",
          "Tomorrow morning, open the Executions tab to see the run that sent your brief.",
        ],
        tryIt:
          "Use the finished workflow below as a reference, or import it and compare it node by node with yours.",
        check:
          "The workflow shows Published, and the Executions tab lists a run the next morning.",
        download: {
          label: "The finished Morning Brief workflow",
          href: "/workflows/morning-brief.json",
          filename: "morning-brief.json",
        },
        asides: [
          {
            title: "After importing the file",
            body: [
              "Credentials are never inside a workflow file, so pick your model and Telegram credentials again.",
              "Replace YOUR_PROJECT_ID in the model node and PUT_YOUR_CHAT_ID_HERE in Send to my phone.",
            ],
            tone: "rose",
          },
        ],
      },
    ],
  },
];
