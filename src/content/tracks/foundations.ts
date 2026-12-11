// Foundations: the core mechanics every project track builds on.
// Order matters: data flow first, then logic, then testing and reliability.
// AI only shows up in the project tracks, after these habits are in place.

import type { Module } from "../types";

export const foundationsModules: Module[] = [
  {
    id: "f1-data",
    title: "How data moves",
    outcome:
      "After this you can start a workflow, see how many items each step passes on, and map a value from one node into another.",
    lessons: [
      {
        id: "f1-1-triggers",
        moduleId: "f1-data",
        title: "Every workflow starts with a trigger",
        estMinutes: 8,
        device: "laptop",
        why: "A trigger decides when your workflow runs: when you click a button, on a timer, when someone submits a form, or when another app calls it. Picking the right trigger is the first design choice in every project in this academy.",
        steps: [
          "Open n8n and create a new workflow.",
          "Click the + in the middle of the canvas and search for Manual Trigger. This one only runs when you click Execute, which is perfect while you learn.",
          "Click Execute workflow at the bottom of the canvas. The trigger turns green.",
          "Double-click the trigger and look at the output panel on the right. One empty item came out. Every run starts with at least one item.",
          "Open the + again and scroll through the Trigger list. Find Schedule Trigger, On form submission, and Webhook. You will use the first two in the projects.",
        ],
        tryIt:
          "Write down which trigger you would use for something you do by hand every week, like a report or a reminder. Keep that idea; you will build it at the end.",
        check:
          "Your Manual Trigger shows a green check, and you can name one trigger for timers and one for forms.",
        asides: [
          {
            title: "Which trigger does each project use?",
            body: [
              "Morning brief uses a Schedule Trigger: it runs every day at 7 AM with no one clicking anything.",
              "Prompt to poster uses a Form Trigger: a person fills in a form on their phone and the workflow starts.",
              "Job hunter uses a Schedule Trigger too, because job posts appear while you sleep.",
            ],
            tone: "sky",
          },
        ],
      },
      {
        id: "f1-2-items",
        moduleId: "f1-data",
        title: "One item in, many items out",
        estMinutes: 12,
        device: "laptop",
        why: "n8n passes data between nodes as a list of items, and most nodes run once per item. When a step suddenly runs 90 times, or only once when you expected 90, this is why. The number on each connection line tells you how many items went through.",
        watch: {
          src: "/videos/f1-2-items.mp4",
          caption: "One item with a list of snacks goes into Split Out, and three items come out.",
        },
        steps: [
          "After the Manual Trigger, add an Edit Fields (Set) node.",
          "Add a field named snacks, change its type to Array, and paste the value below into the value box.",
          "Execute the step. The output shows one item that holds a list of three snacks.",
          "Add a Split Out node after it. In Fields To Split Out, type snacks.",
          "Execute the step. Look at the line between the two nodes: it now says 3 items. One item went in, three came out.",
          "In the output panel, switch between Table, JSON, and Schema. Same data, three ways to read it.",
        ],
        snippets: [
          {
            label: "Value for the snacks field (type: Array)",
            code: `["apple", "pretzels", "chocolate"]`,
          },
        ],
        tryIt:
          "Change the list to five snacks and run it again. Predict the number on the connection line before you look.",
        check:
          "The connection after Split Out shows the same number of items as your list has entries.",
        asides: [
          {
            title: "When to use each view",
            body: [
              "Table is best for scanning many items at once.",
              "JSON shows the exact shape, including brackets and quotes. Use it when an expression does not find a value.",
              "Schema shows the field names and types. You can drag a field from it straight into another node.",
            ],
            tone: "violet",
          },
        ],
      },
      {
        id: "f1-3-mapping",
        moduleId: "f1-data",
        title: "Map data from one node to the next",
        estMinutes: 12,
        device: "laptop",
        why: "Mapping is how one node uses what another node produced. In n8n you do it with expressions inside double curly braces. Most broken workflows are broken mappings, so this skill pays off in every project.",
        watch: {
          src: "/videos/f1-3-mapping.mp4",
          caption: "Drag a field into a box, and n8n writes the expression for you. Then read a value from an earlier node by its name.",
        },
        steps: [
          "After Split Out, add another Edit Fields (Set) node.",
          "Add a field named message.",
          "In the input panel on the left, find the snacks field and drag it into the message value box. n8n writes the expression for you.",
          "Type around it so the value reads like the first snippet below.",
          "Execute the step. You get one message per snack, because the node ran once per item.",
          "Add a second field named total_snacks and paste the second snippet. It reads from the first Edit Fields node by its name, not from the item right before it.",
        ],
        snippets: [
          {
            label: "message (expression)",
            code: `Today's snack: {{ $json.snacks }}`,
          },
          {
            label: "total_snacks (expression that reads another node by name)",
            code: `{{ $('Edit Fields').first().json.snacks.length }}`,
          },
        ],
        tryIt:
          "In total_snacks, change the name inside the quotes to one that doesn't exist, like 'Edit Feilds'. Run the node and read the error. Then fix the name so it matches the node exactly.",
        check:
          "Every output item has a message with its own snack in it, and a total_snacks of 3.",
        pitfall: {
          title: "$json only sees the node right before",
          body: "$json means the item coming into this node now. To reach further back, use $('Node name'). That is why clear node names matter. If you rename a node, n8n updates the expressions that use it, but a name you type by hand has to match the node's name exactly.",
        },
      },
    ],
  },
  {
    id: "f2-logic",
    title: "Make decisions",
    outcome:
      "After this you can send items down different paths, drop the ones you do not need, and join two paths back together.",
    lessons: [
      {
        id: "f2-1-if-filter",
        moduleId: "f2-logic",
        title: "IF splits, Filter drops",
        estMinutes: 12,
        device: "laptop",
        why: "Real workflows treat data differently depending on what it says. IF sends each item to a true path or a false path. Filter keeps the items that pass and quietly drops the rest. The poster project uses IF twice as a safety check.",
        steps: [
          "Go back to your snacks workflow. After Split Out, add an IF node.",
          "Set the condition: drag snacks into the first box, pick String → is equal to, and type chocolate in the second box.",
          "Execute the step. Open the output and switch between the true branch and the false branch: one item on true, the rest on false.",
          "Now add a Filter node on a new branch after Split Out, with the condition String → is not equal to → chocolate.",
          "Execute it. The Filter output has only the healthy snacks, and there is no false branch to handle.",
        ],
        tryIt:
          "Change the IF condition to contains with the letter p. Predict which snacks land on the true branch before you run it.",
        check:
          "You can explain when you would reach for IF (both paths matter) and when for Filter (you only want the survivors).",
      },
      {
        id: "f2-2-merge",
        moduleId: "f2-logic",
        title: "Bring two paths back together",
        estMinutes: 10,
        device: "laptop",
        why: "Once you split items, you often need them back in one list, for example to send a single summary. The Merge node waits for both paths and combines them.",
        watch: {
          src: "/videos/f2-2-merge.mp4",
          caption: "The IF true and false paths meet in a Merge node, and Aggregate turns the snacks into one item.",
        },
        steps: [
          "Add a Merge node. Connect the IF true output to its Input 1 and the IF false output to its Input 2.",
          "Set Mode to Append.",
          "Execute the workflow. The Merge output has all the snacks again, in one list.",
          "Now add an Aggregate node after the Merge, and choose to aggregate all item data into a field named all_snacks.",
          "Execute it. Many items became one item that holds a list. You will use this exact move in Morning brief to hand an AI agent one tidy list instead of 90 separate items.",
        ],
        tryIt:
          "Count the items on each connection line from Split Out to Aggregate and write the numbers down. The pattern is many → split → many → one.",
        check:
          "The Aggregate node outputs exactly one item that contains every snack.",
      },
    ],
  },
  {
    id: "f3-reliable",
    title: "Test, debug, and keep it safe",
    outcome:
      "After this you can test without re-triggering, read a failed run, protect your keys, and leave a workflow others can understand.",
    lessons: [
      {
        id: "f3-1-pin",
        moduleId: "f3-reliable",
        title: "Pin test data so you stop re-triggering",
        estMinutes: 8,
        device: "laptop",
        why: "Re-submitting a form or waiting for a timer every time you change one node is slow, and calling a paid AI model on every test costs money. Pinning freezes a node's output so the next steps can be tested again and again with the same data.",
        steps: [
          "Run your snacks workflow once so every node has output.",
          "Open the Split Out node. In the output panel, click the pin icon.",
          "Close the node. It now shows a pin badge on the canvas.",
          "Change something in a later node and run the workflow again. Split Out is skipped and its pinned items are reused.",
          "Open the node and click the pin icon again to unpin it when you want fresh data.",
        ],
        tryIt:
          "Pin the output of the IF node, then edit the pinned data in the JSON view to add a snack that does not exist. Run the next nodes and watch them use your fake test data.",
        check:
          "A node shows the pin badge and later nodes run without it executing again.",
        pitfall: {
          title: "Pinned data only applies to manual test runs",
          body: "When the workflow is published and runs on its own, n8n ignores pinned data and uses the real input. That is good, but it means a test can pass with pinned data while the live run fails. Before publishing, unpin and run once with real data.",
        },
      },
      {
        id: "f3-2-debug",
        moduleId: "f3-reliable",
        title: "Read a failed run",
        estMinutes: 12,
        device: "laptop",
        why: "Every workflow fails sometimes: a site is down, a key expired, a field changed name. The skill is reading what n8n tells you instead of guessing. Every project track has a pitfall that came from a real failed run.",
        steps: [
          "Break your workflow on purpose: in the message expression, change $json.snacks to $json.snack.",
          "Run it. The output now says Today's snack: with nothing after it. No red error, just a quietly wrong value. These are the bugs to watch for.",
          "Now break it loudly: in total_snacks, change the node name to one that does not exist and run it. The node turns red.",
          "Double-click the red node and read the message in the output panel. It names the node it could not find.",
          "Open the Executions tab at the top of the editor. Every run is listed, with its status. Click a failed one to see exactly which node stopped it.",
        ],
        tryIt:
          "Fix both bugs. Then open your workflow's Settings (the ⋯ menu at the top) and find Error Workflow and Timeout Workflow. Write down what each would do for you.",
        check:
          "You can find a failed run in Executions and name the node that failed.",
        asides: [
          {
            title: "Three safety nets for live workflows",
            body: [
              "Timeout Workflow (in workflow Settings) stops a run that hangs. Morning brief uses 3 minutes, because one slow news feed once froze a run.",
              "On Error (in a node's Settings tab) lets a single node fail without stopping the run. Morning brief uses Continue on the feed reader, so one broken feed does not cancel your whole brief.",
              "Error Workflow (in workflow Settings) runs another workflow when this one fails, for example to message you.",
            ],
            tone: "emerald",
          },
        ],
      },
      {
        id: "f3-3-structure",
        moduleId: "f3-reliable",
        title: "Credentials, names, and notes",
        estMinutes: 10,
        device: "laptop",
        why: "A workflow you can read in three months, and share without leaking a password, is worth more than a clever one. These are small habits that every project in this academy follows.",
        steps: [
          "Rename every node so it says what it does: Split Out becomes One item per snack, IF becomes Is it chocolate?. Click a node's title, or select it and press F2.",
          "Add a sticky note next to anything that is not obvious, explaining why it is there.",
          "Open Overview → Credentials. This is where API keys and logins live, encrypted. Nodes only point to a credential by name.",
          "Open the ⋯ menu and download your workflow as a file. Open it in a text editor and search for your password or key: it is not there. Exports carry credential names, never secrets.",
          "Notice how long your workflow is. When one grows past what fits on a screen, split it into smaller workflows and call them with the Execute Workflow node.",
        ],
        tryIt:
          "Give your snacks workflow a clear name, add one sticky note, and export it. You now have the same kind of file each project track gives you to download.",
        check:
          "Every node has a name that explains its job, and your exported file contains no secrets.",
        pitfall: {
          title: "Never paste a key into a node field",
          body: "If you paste an API key straight into a URL or header instead of a credential, it ends up in every export, screenshot, and shared copy. Always create a credential, even when a quick paste would work.",
        },
      },
    ],
  },
];
