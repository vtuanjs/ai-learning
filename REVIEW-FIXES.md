# Course review — fix list

Reviewed `course/` (index.html, app.js, data/ch01–ch10.js) against `AI-Agents-in-Depth-en.pdf` (v3.0).
Every lesson, quiz, thought question and cheatsheet entry was fact-checked against the book text.
Overall the content is very faithful: no wrong quiz answer keys, no major hallucinations. Fixes below.

Page references: "PDF p.N" = PDF page N = printed book page N-8.

---

## A. Content fixes (fact-check vs book)

### Medium

1. **ch10.js — lesson 10.4b, step 5 "LongHorizon-Harness: Manage-Execute-Audit"**
   Text says "Tokens rose 2.3× and 3.6× on the first two" — conflates two different metrics.
   Book (PDF p.356): "consumed 2.3× the baseline's total tokens and 3.6× its output tokens respectively, while token use on Terminal-Bench 2.1 fell by 24%."
   Fix → "On the first two benchmarks total tokens rose 2.3× and output tokens 3.6× respectively, while token use on Terminal-Bench fell 24%."

2. **ch07.js — quiz #4 (SWE-bench FAIL_TO_PASS)**
   Distractor D "The Agent to break unrelated features undetected, but nothing else" is half-true (checking only FAIL_TO_PASS *does* let regressions slip; the quiz's own `why` supports it).
   Fix → replace D with a clearly false option, e.g. "Flaky tests to be detected automatically".

### Low

3. **ch09.js — lesson A (Afterword), stats card "HARNESS-ONLY GAIN"**: value `"52.8>66.5%"` reads as "greater than". Fix → `"52.8→66.5%"`.

4. **ch08.js — lesson 8.6 diagram, edge `e6`** (line ~739): `{ id:"e6", from:"sft", to:"pref", label:"fail + fix" }` draws failures flowing out of the "passed only" SFT node, contradicting step 4 and the book (PDF p.296: failed trajectories are not SFT data; they build preference pairs).
   Fix → `from: "verify"`, label `"fail"`. Keep `at: 4`; step 5's `active` already lists `verify`.

5. **ch08.js — `pages`**: 8.4 `"290-292"` → `"291-292"`; 8.5 `"292-296"` → `"293-296"` (section headings start on PDF p.291 and p.293).

6. **ch08.js — lesson 8.1 stat "SFT DATA" ("1K-10K pairs") and lesson 8.5 stat "TYPICAL DATA" ("1K-10K")**: book says thousands to *tens of thousands* (PDF p.274, 276, 293). Fix → "1K–tens of K".

7. **ch08.js — lesson 8.1 stat "RL COST VS SFT" ("10-100x")**: Tables 8-1/8-2 say "tens to hundreds of times", and step 7's body says the same. Fix → "10s–100s ×" in 8.1 (keep "10-100x" in 8.15, which quotes Pitfall 10).

8. **ch08.js — lesson 8.2 step 3**: "cannot be enumerated" overstates the book. Book: "difficult to enumerate at once" (PDF p.282). Fix wording.

9. **ch08.js — practice.thought**: the book has 13 thought questions; the course has 10. Missing: Q6 (autonomous learning with scarce samples / no clear reward), Q8 (OpenAI Weak-to-Strong Generalization, "small model teaches large model"), Q12 (ReTool long-tail responses → low GPU utilization) (PDF p.314). Add them.

10. **ch01.js — lesson 1.1 coverage**: omits the book's 5-product comparison table (Cursor, Deep Research, Browser Use, Doubao, Pine AI × Working Context / Action Interfaces / Strategy; shared traits: open-ended action space, internal reasoning, continuous interaction — PDF p.20-21). Thought Q5 depends on this framework. Fix → add to step 3 or add a short step.

11. **ch04.js — lesson 4.6 step 8**: badge `"side": "3 rejects: ask user"` (line ~995) invents "3"; book says "several" (PDF p.150). Fix → `"repeated rejects: ask user"`.

12. **ch04.js — lesson 4.2 stat "CODE ORCHESTRATION SAVING" "~100x"**: the book hedges it: "potentially … about two orders of magnitude" (PDF p.136). Fix → "up to ~100x".

13. **ch07.js — lesson 7.2 diagram node `wonder`, sub "compiler, CVE, Manus"**: book says "serious security hole", not CVE (PDF p.238). Fix → "compiler, sec hole, Manus" (≤24 chars).

14. **ch10.js — lesson 10.4c step 3 "Sequential coordination"**: badges call sa/sb/sc "Glossary/Translation/Proofreading step 1/2/3", but the body and Figure 10-4 use Data Collection → Analysis → Report (PDF p.361). Fix → badges "collect" / "analyze" / "report", or remove them.

15. **ch10.js — lesson 10.3 step 6, code**: the fixed handoff order and per-role tools ("# search tools only", "length check <= 120") are invented. Book only: each of 5 roles exposes its own tools + transfer_to_agent (PDF p.349). Fix → mark `# illustrative`, or drop the per-role comments.

16. **ch03.js — lesson 3.1 step 2**: "eight capability categories from [LoCoMo]". Book: drawn from LoCoMo, its peers, and commercial products — the author's own synthesis (PDF p.97). Fix wording.

17. **ch03.js — lesson 3.1 step 6, code**: example JSON card has invented specifics ("Huashan Hospital", "booked his follow-up after chest pain"). Fix → label `// illustrative`, or use placeholders.

18. **ch02.js — lesson 2.3 step 5**: "first token often absorbs over 70% of attention". Book: often absorbs an abnormally high share, *sometimes* over 70% (PDF p.63). Fix → "…an abnormally large share of attention (sometimes over 70%)…".

19. **ch06.js — lesson 6.1 stat "EXPANSION AXES: 3" and cheatsheet "Three expansion axes"**: contradicts the lesson title "Two Axes". Book: two axes (modality, timing) + content = "three directions" (PDF p.197, 230). Fix → "EXPANSION DIRECTIONS: 3" / "Three expansion directions".

20. **ch05.js — lesson 5.1c step 2, code**: the "[2,318 lines truncated, full log: /tmp/out.txt]" and "test_timeout" lines are invented specifics. Fix → mark illustrative, or use "[N lines truncated; full output saved to temp file]".

Optional coverage gaps: 3.3 skips Experiment 3-7 (RAPTOR/GraphRAG on an Intel CPU manual); 10.6 skips Experiment 10-5 (Stanford AI Town).

---

## B. Quiz design issue (all chapters) — Medium

Across 100 quiz questions the correct answer is almost always option B or C (A: 2, B: 68, C: 29, D: 1). It is also the **longest option in 87/100**. Learners can game the quiz without reading.
Fix → in every chapter's `practice.quiz`: shuffle option order so answers spread over A–D (update `answer`), and lengthen distractors or trim correct options so length gives no clue.

---

## C. Structural / schema issues

21. **ch09.js — lesson id `"A"` (Afterword, pages 381-383)** sits inside Chapter 9 ("Continual Evolution"), so it appears *before* Chapter 10 in navigation and is counted as a ch9 lesson. Fix → move it to the end of ch10.js, or register it as its own module (e.g. `num: 11, title: "Afterword"`).

22. **`pages` fields use PDF page numbers, not printed book page numbers** (offset +8: book p.9 = PDF p.17). SCHEMA.md says "book pages". Fix → either subtract 8 from every `pages` value, or keep the values and change the crumb label in app.js:361 from `p.` to `PDF p.`. Pick one.

23. **Edges appear before their nodes** (an arrow pointing at nothing):
    - ch04.js 4.4: edges `e_idx1`, `e_idx2` have `at: 5` but their node appears at step 7 → set `at: 7`.
    - ch07.js 7.9: edge `e_co` has `at: 1` but its node appears at step 2 → set `at: 2`.

24. **Schema limits exceeded**:
    - ch03.js 3.1 and ch06.js 6.1 have 10 diagram nodes (limit 4–9).
    - ch08.js 8.8 node `task` label "Cards [7,J,3,5]" is 15 chars (limit 14).

25. **Diagram edges drawn through unrelated nodes** (straight/curved path crosses another node's box → add `bend` or move nodes):
    - 4.6 `e_lm` (lint→main) through `val`
    - 5.2b `e_fb` (rev→prop) through `render`
    - 6.4 `e6` (wm→model) through `exec`
    - 8.3 `e5` (loss→llm) through `dist`
    - 8.10 `e4` (real→llmenv) through `policy`
    - 8.11 `cr` (s5→s1) through `s3`, `s4`
    - 9.3 `e_hr` (human→regress) through `canary`
    - 10.4b `e_pr` / `e_rp` (prop↔rvw) through `evid`
    - 10.4c `e_bm` (mbus→mgr) through `sc`
    - 10.4d `e_pe` (pjm→eng) through `pool`
    - 10.6 `e_jp` (judge→player) through `wolves`

26. **Likely edge-label collisions** (heuristic, so check visually; label pills collide with each other or sit on top of nodes):
    - Pill vs pill: 2.2 `e_req`/`e_resp`, 2.7 `e_del`/`e_back`, 3.3 `e_pr`/`e_rej`, 5.1a `e_ag_tests`/`e_tests_ag`, 5.1b `e_rec`/`e_rec_back`, 5.2a `e_interp`/`e_interp_back`, 6.5 `e8`/`e9`, 10.1 `e_ft`/`e_tf`, 10.4d `e_eq`/`e_qe` (two-way edge pairs need a `bend` of opposite sign).
    - Pill on node (short edge with a long label): 1.2 `e3`, `e8`; 2.3 `e_tmpl`; 3.1 `e_conv`, `e_code`; 3.3 `e_rap`; 4.4 `e_inject`, `e_need`; 6.2 `e8`; 6.5 `e3`; 7.5 `s2`; 7.7 `e_td`; 8.1 `e3`; 8.4 `e1`; 8.7 `e2`; 9.1 `e_es`; 9.2a `e_rp`; 9.2b `e_ri`, `e_ia`; 9.3 `e_cs`, `e_tl`; A `e_hm`.

---

## D. App code (app.js) — minor

27. app.js:489: `$('#main .page').scrollTop` save/restore after answering a quiz question is a no-op if the scroller is `#main`/window, so the page may jump to the top on every answer. Verify in the browser; if it jumps, save/restore the real scroll container.
28. Quiz answers live only in memory (`state.quiz`) and reset on reload, while lesson progress is persisted. Optional: persist them with `store`.

Verified OK: all JS files load; every lesson id is unique; every quiz `answer` index is valid; every icon used exists in the bundled lucide v0.460; no node overlaps; every `active`/`down`/`dim`/`badges` id refers to a node that is visible at that step; every book section (except the summaries) has a lesson.

---

## Resolution (2026-11-27)

All data files were normalized to JSON-formatted `COURSE.register(...)` and every fix applied by a checked script (each replacement asserts its target text exists).

- **A1–A20** fixed as specified. A10: book's 5-product comparison + three shared traits added to 1.1 step 3 (text + compact table). A9: book Q6, Q8, Q12 inserted in book order (ch8 now has 13 thought questions).
- **Optional gaps:** 10.6 gained a step for Experiment 10-5 (Stanford AI Town). 3.3 is already at the 12-step cap, so Experiment 3-7 was not added.
- **B** options rewritten so length gives no clue (correct option strictly longest: 88 → 19/100), then shuffled with a fixed seed: answers now A/B/C/D = 25/25/25/25. The rewrite moved 3 correct answers to the wrong slot (2:8, 3:4, 10:8); those were caught by comparing against the original answers and repaired. ch07 Q4's half-true distractor was replaced.
- **C21** Afterword moved to its own module (`data/ch11.js`, "11. Afterword"); Practice/Cheatsheets skip modules without entries.
- **C22** kept PDF page values; crumb now reads `PDF p.` and SCHEMA.md documents the offset.
- **C23** edge `at` values fixed. **C24** 3.1 reduced to 9 nodes ("User as Code" merged into Storage Formats); 8.8 label → "Cards 7,J,3,5". 6.1 keeps 10 nodes (all four scenarios + three directions are needed); SCHEMA.md limit raised to 4–10.
- **C25/C26** fixed in the renderer and data: new shared `geom.js` (used by app.js and the checker) places each edge label at the first spot along its path clear of nodes, captions and other labels; two-way pairs curve apart; 44 bends were chosen by a search that minimizes crossings and clashes; 4.6, 10.6 and 10.4b were re-laid out by hand. A geometry check now reports 0 edge-through-node crossings and 0 label clashes.
- **D27** the quiz now restores both the page-card and window scroll positions. **D28** quiz answers are persisted (`aiad-quiz`).

### Second pass (re-check feedback)

- 8.1 step 7 stat override now `10s–100s ×` (it was re-asserting the old value). 7.2 `wonder` sub → "compiler, vuln, Manus". 7.9 step 1 no longer highlights `e_co` before it appears.
- 10.4c `e_bm` and 8.11 `cr` re-routed. The first geometry check only flagged paths more than 3px inside a box, so grazing paths passed. It now requires 8px clearance from every unrelated node. That found 9 more near-misses (2.1, 2.4, 4.2, 4.3, 6.4, 8.3, 8.6, 9.3, 10.4d), all fixed; 2.1 was re-laid out (the instruction node now sits above the context document).
- The validator now also checks: ids referenced before their `at` step, stat overrides, caption length (≤24), per-line label length (≤14), and edges appearing before their nodes. Result: 0 issues.
- 6.1 keeps 10 nodes by decision (see C24; SCHEMA.md now allows 4–10).
- Edge labels: the renderer no longer puts labels at the midpoint. It places each one at a clear spot along its edge, so a midpoint-based heuristic over-reports. The placement-aware check (same `geom.js` the page uses) reports 0 label clashes.
