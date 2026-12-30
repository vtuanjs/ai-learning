# Course sources (smart format)

The course is one self-contained page, `index.html`, built from these sources by `node tools/build.js`.
It follows the "smart" course template (lesson tree | stage + timeline | step card; tabs Learn · Practice ·
Cards · Summary · Self-check; VI/EN toggle). Check sources with `node tools/check.js` before building.

```
src/shell.html        page template: CSS and markup; tools/build.js injects data + engine at <!--@SCRIPTS@-->
src/engine.js         the page engine (smart template + the isometric `graph` scene)
src/vendor/           lucide icons; only the icons the diagrams use are inlined
src/dg.json           diagram geometry per lesson id, shared by both languages
src/en/<id>.json      one lesson, English (faithful to AI-Agents-in-Depth-en.pdf)
src/vi/<id>.json      the same lesson in Vietnamese: identical structure, translated text
src/en/chNN.json      chapter meta: module name, quiz, thought questions, flashcards, refs
src/vi/chNN.json      the same in Vietnamese
src/upd/chNN.json     "Update 2026" steps from research beyond the book, both languages, with sources
src/test.json         the self-check (both languages)
src/sheet.json        Summary-tab extras (both languages)
```

All text fields are HTML fragments: `<b>`, `<i>` (highlighted quote), `<code>`, and the entities `&lt; &gt; &amp;`.
In Vietnamese, a parenthesised English term after a Vietnamese one, e.g. `ngữ cảnh (context)`, is shown in teal.

## Lesson `src/<lang>/<id>.json`

```js
{
  "id": "1-1", "m": 1,                 // lesson id (book section, "." -> "-"), module = chapter number
  "t": "Agent = LLM + Context + Tools",// title (<= 60 chars)
  "sub": "One-sentence hook",
  "min": 25, "lv": "Beginner",         // VI: Cơ bản | Trung cấp | Nâng cao
  "pg": "17-31",                       // PDF pages (printed page = PDF page - 8)
  "chips": [["Components", "3"]],      // 2-4 headline facts above the stage [label, value]
  "learn": ["Outcome", "..."],         // "What you'll learn" checklist
  "gt": {                              // diagram text (geometry lives in dg.json)
    "n": { "llm": ["LLM", "reasoning engine"] },   // node id -> [label (<=14/line, \n ok), caption (<=24)]
    "e": { "e1": "context" },                      // edge id -> label
    "g": { "gA": "AGENT BOUNDARY" }                // group id -> label
  },
  "steps": [ Step, ... ]               // the last step is a Summary
}
```

## Step

```js
{
  "k": "Technique",       // kind. EN: Problem Technique Solution Pitfall Example Concept Summary "Update 2026"
                          //       VI: Vấn đề Kỹ thuật Giải pháp Bẫy Ví dụ Khái niệm Tóm tắt "Cập nhật 2026"
  "sh": "Formula",        // timeline label (<= 14 chars)
  "t": "Step title",
  "p": "The problem this step answers (red box). optional",
  "b": ["Paragraph", "..."],
  "key": "Key idea box. optional",
  "ch": [["+", "added"], ["-", "removed/failed"], ["~", "changed"]],  // optional
  "cv": [null, "99.99%"], // optional per-step override of chip values
  "gs": { "a": ["llm","e1"], "d": [], "m": [], "bd": { "llm": "badge" } },  // diagram state: active, down, dim, badges
  "s": { "sc": "graph" }, // the stage scene (see below); any non-graph scene gets a "diagram" toggle when gs exists
  "src": [["Citation", "https://…"]]  // Update steps only
}
```

## Scenes (`s`)

| sc | fields | use for |
|---|---|---|
| `graph` | (uses the step's `gs`) | architecture, flows, where something sits |
| `term` | `title`, `lines: ["text" or ["text","ok/no/wa/hi/c/dim"]]` | code, prompts, logs, JSON (never translated) |
| `table` | `h: [headers]`, `r: [[cells]]`, `hi` (row idx/array/"all"), `bad: [idx]`, `cap` | comparisons with 2-5 columns; cells starting ✓ ✗ ⚠ ◆ are coloured |
| `cards` | `n` (2-4 columns), `items: [{h, p` or `li: [..], t}]`, `t`: good/bad/pu/or/bl/mid/te | 2-8 parallel ideas, pros/cons |
| `ba` | `a`, `b` (before/after text), `at`, `bt` (chips), `al`, `bl` (labels), `ap`, `bp` (pills) | before → after |
| `layers` | `items: [[title, small]]`, `hi`, `flat: 1` (no stair), `bad: [idx]` | stacks, ordered lists, levels |
| `tline` | `items: [[title, small]]`, `hi` | stages over time, pipelines |
| `bars` | `items: [{n, v, t, c}]`, `max`, `mark: {v, t}`, `cap`, `hi` | numbers from the book (benchmarks, costs) |
| `quad` | `y`, `x` (axis labels), `cells: [[h, p, tone] x4]`, `hi` | 2x2 matrices |
| `cycle` | `c` (centre), `items: [[title, small] x4]`, `hi` | 4-stage loops |
| `meter` | `o` (title), `krs: [{n, s: 0..1, v, c, k}]`, `small`, `tag` | progress/score meters |

Colours `c`: ae (green) am (amber) rd (red) bl (blue) pu (purple) or (orange) te (teal) mu (grey).

## Chapter meta `src/<lang>/chNN.json`

```js
{ "n": 1, "name": "Getting Started", "full": "Getting Started with AI Agents", "lessons": ["1-1", ...],
  "quiz": [{ "q": "?", "o": ["A","B","C","D"], "a": 1, "e": "why" }],
  "thought": ["Thought question from the book"],
  "cards": [{ "f": "front (term)", "b": "back (definition)" }],
  "refs": ["Author, <i>Title</i>, venue year. https://…"] }
```

## Update steps `src/upd/chNN.json`

```js
[{ "l": "2-1",                                   // lesson to extend (inserted before its Summary)
   "src": [["Anthropic, “Effective context engineering for AI agents”, Sep 2025", "https://…"]],
   "en": { "k": "Update 2026", "sh": "…", "t": "…", "b": ["…"], "key": "…", "s": { … } },
   "vi": { "k": "Cập nhật 2026", "sh": "…", "t": "…", "b": ["…"], "key": "…", "s": { … } } }]
```

Book steps stay faithful to the PDF (keep its hedges: may, often, usually). One exception: where the author
later withdrew or replaced an experiment result, the step follows the current `book-en/` text at commit
`2531d2b` of github.com/bojieli/ai-agent-book. Those steps are listed at the end of REVIEW-FIXES.md; do not
put the PDF numbers back. Anything from outside the book goes only into Update steps, with sources. An Update step may carry `gs` (ids from that lesson's
diagram) to get the "Show diagram" toggle; the diagram then shows what the book's last step revealed.

## Summary extras `src/sheet.json`

```js
{ "vi": { "diag": "…",                            // the formula box at the top of the Summary tab
          "frames": [{ "h": "heading",
                       "items": [["title", "text", ["1-2", "2-3"]]],   // lesson ids become links
                       "note": "optional line under the frame" }] },
  "en": { … same shape … } }
```

## Commands

```
node tools/check.js [N | lessonIds | test] [--no-vi]   structure, numbers and label checks (EN vs VI)
node tools/build.js [--strict] [--out file.html]       write index.html (--strict: fail on a missing VI file)
```
