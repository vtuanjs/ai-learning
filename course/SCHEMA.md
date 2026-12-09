# Lesson data schema

Each chapter is one file `course/data/chNN.js` (NN = 01..11; ch11 = Afterword) containing exactly one call:

```js
COURSE.register({
  num: 1,                                  // chapter number
  title: "Getting Started",                // short module title (<= 22 chars) for sidebar
  fullTitle: "Getting Started with AI Agents",
  lessons: [ /* one lesson per book section x.y (skip "Chapter Summary" / "Thought Questions") */ ],
  practice: {
    quiz: [ // 6-10 multiple-choice questions grounded in the chapter
      { q: "Question?", options: ["A","B","C","D"], answer: 1, why: "1-2 sentence explanation" }
    ],
    thought: ["Thought question copied/condensed from the book's 'Thought Questions' section", "..."]
  },
  cheatsheet: [ // 6-12 crisp takeaways for a one-page cheat sheet
    { term: "Agent = LLM + Context + Tools", def: "One-sentence definition / rule of thumb." }
  ]
});
```

## Lesson

```js
{
  id: "1.1",                          // book section number
  title: "Agent = LLM + Context + Tools",   // <= 40 chars
  subtitle: "One sentence hook, like 'Everything fails eventually. Design so that…'",
  minutes: 12,                         // estimated read time
  level: "Beginner" | "Intermediate" | "Advanced",
  pages: "17-31",                      // PDF page numbers (printed book page = PDF page - 8); shown as "PDF p."
  stats: [                             // 2-4 headline facts shown as cards above the diagram
    { icon: "brain", label: "COMPONENTS", value: "3" }
  ],
  learn: ["Outcome 1", "Outcome 2", "Outcome 3"],   // 3-5 "You'll learn" bullets
  diagram: { nodes: [...], edges: [...], groups: [...] },
  steps: [ ... ]                       // 6-12 steps; the lesson's narrative
}
```

### Diagram (SVG canvas 1000 x 560)

```js
nodes: [{
  id: "llm",
  label: "LLM",                 // <= 14 chars, may use "\n" for 2 lines
  sub: "reasoning engine",      // optional caption under node, <= 24 chars
  icon: "brain",                // lucide icon name (see list below)
  kind: "llm",                  // color: llm | context | tool | env | user | data | process | memory | eval | model | warn | neutral
  shape: "box",                 // box (default) | cyl (database/store) | people (users crowd) | doc (document/prompt) | chip (small pill)
  x: 500, y: 280,               // CENTER coordinates on the 1000x560 canvas. Keep nodes within x 90..910, y 70..490
  w: 140, h: 84,                // optional size (defaults: box 140x84, cyl 110x96, people 150x90, doc 120x96, chip 120x36)
  at: 1                         // step number (1-based) at which node first appears. default 1
}]
edges: [{
  id: "e1", from: "user", to: "llm",
  label: "prompt",              // optional short pill label
  style: "solid" | "dashed",    // default solid
  bend: 0,                      // optional curvature in px (positive/negative) to avoid overlaps / draw a return arrow
  at: 1                         // step at which it appears
}]
groups: [{                      // dashed zones behind nodes
  id: "g1", label: "AGENT BOUNDARY", x: 300, y: 120, w: 420, h: 300, at: 1   // x,y = top-left
}]
```

Leave >= 60px space between node boxes. Use 4-10 nodes. Edges must not pass through other nodes (use `bend`); give two-way edge pairs the same positive `bend` so they curve apart. Lay out left-to-right or as a loop; the diagram must be legible.

### Step

```js
{
  title: "Zone A goes dark — failover",   // step headline, <= 44 chars
  short: "Zone fails",                    // timeline label, <= 12 chars
  tag: "CONCEPT" | "EXAMPLE" | "PITFALL" | "SOLUTION" | "RECAP",
  body: ["Paragraph 1 (2-4 sentences).", "Paragraph 2 (optional)."],   // explains the idea in the book's terms, concrete
  key: "KEY IDEA box text: the single insight to remember (1-3 sentences). optional",
  changes: [ { t: "+", text: "Zone A offline" } ],    // optional WHAT CHANGED list; t: "+" added, "-" removed/failed, "~" changed
  code: "optional short code/prompt/JSON snippet (<= 12 lines), use \n",
  stats: ["99.99%", null, "0"],        // optional: overrides stat card values (by index) at this step; null = keep
  active: ["llm","e1"],                // node/edge ids to highlight (glow). edges listed here get flowing dots
  down:   ["app"],                     // nodes shown failed/greyed with DOWN badge; edges here shown red dashed
  dim:    ["db"],                      // nodes faded (de-emphasised)
  badges: { "llm": "thinking…" }       // small pill above a node for this step
}
```

Step 1 usually sets the scene; the last step is a RECAP. Steps should build the diagram progressively with `at`.

### Icons (lucide names; use only these)
brain, bot, user, users, wrench, hammer, database, file-text, folder, search, code, terminal, globe, cloud, server,
cpu, book-open, shield, shield-alert, triangle-alert, check, x, clock, settings, layers, eye, mic, monitor, mouse-pointer,
bar-chart-3, target, repeat, zap, key, lock, mail, bell, list-checks, image, flask-conical, trophy, git-branch, link,
puzzle, sparkles, filter, box, message-square, messages-square, hard-drive, network, workflow, scissors, archive,
gauge, graduation-cap, lightbulb, map, phone, radio, scale, scroll-text, send, timer, trending-up, video, volume-2,
hand, sliders-horizontal, package, plug, route, split, merge, recycle, notebook-pen, calculator, binary, history

## Problem → Technique → Solution structure

Every lesson teaches from a problem. Restructure with `node tools/pst.js plans/chNN.json` (see the header of `tools/pst.js` for the plan format); it refuses to write unless every original paragraph, key idea and code block survives verbatim.

- **Step 1 is `PROBLEM`**: a concrete pain the lesson resolves (an incident, a failing naive approach, a task a simpler system cannot do). Use facts already in the lesson or the book; never invent numbers, products or incidents.
- **Middle steps**: `TECHNIQUE` (a mechanism or idea), `SOLUTION` (applying it to fix the problem, with measured results), `PITFALL` (where it still breaks), `EXAMPLE` (a worked case). `CONCEPT` is allowed but should be rare.
- Every `TECHNIQUE`, `SOLUTION` and `CONCEPT` step has `problem`: one sentence (≤160 chars) naming the specific problem it answers. It is shown as a red “THE PROBLEM” box above the body. Order steps so each problem follows naturally from the previous step.
- **Last step is `RECAP`** with `pst: [["problem", "technique / solution"], …]` (2–10 rows, each cell ≤60 chars), shown as a two-column table.
- 6–13 steps. Add a new opening step only if no existing step can serve as the problem; otherwise retag and lightly retitle an existing one.
- Diagram reveal order (`at`) is recomputed by the tool from the new step order.
