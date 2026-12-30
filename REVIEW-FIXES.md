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

---

## Third pass: full re-verification after the Problem → Technique → Solution restructure (2026-12-09)

Every visible string (lessons, problem lines, recap tables, stats, badges, diagram labels, quiz, thought questions, cheatsheets) was re-checked against the PDF text, with extra scrutiny on the ~1,300 strings the restructure added. Every finding below was confirmed against a quoted passage of the book before it was applied. Fixes were applied by script: each replacement had to match exactly once, and the same edit was mirrored into `plans/chNN.json`.

**Clean:** every quiz answer key, every number and named product/person, all thought-question sets, and all `pages` fields except the two below.

**High (1)**
- 2.7 step 1: "~165,000 tokens (102.1% of budget)". 102.1% is the compression-ratio column of Figure 2-16 (PDF p.90), not a share of the budget; ~165K is ~129% of the 128K limit. → "passed the 128K limit (~165,000 tokens)".

**Medium (14)**
- 2.7 stat cards: overrides carry forward, so step 8 showed "BEST TOKENS (CTX-AWARE) 174,601 · TOKEN REDUCTION 76%" (174,601 is Adaptive Window). Label → "TOKENS USED"; steps 6/8 reduction → "—".
- 1.1 recap: "Widen observation / action spaces first" → book says find the bottleneck first (p.19, p.45).
- 3.2 recap: "Chunk size and lost surroundings" paired with chunk size, but lost surroundings is fixed by Contextual Retrieval (p.108).
- 5.1c recap: search order "glob → grep → semantic → symbols" reversed the book's semantic → regex → symbol (p.171).
- ch05 quiz Q9 option C was true per the book (Proposer only receives suggestions, p.180) → replaced.
- 6.3 step 7 problem: "a cascade cannot truly stream" → the limit is on the ASR model, and streaming perception works inside a cascade (p.214).
- 7.8 step 5 problem said raw traces don't surface cost spikes; the book says tracing does (p.263) → reframed around the closed loop.
- 8.1 step 9 problem ("can never teach"), 8.4 subtitle ("no amount of demos or rewards helps"), 8.5 step 1 ("cannot be requested reliably at all") overstated the book (p.280, p.278/298, p.294).
- 8.10 step 6 problem invented "leaked task set gets exploited… faster than anything else" (p.307); 8.12 step 2 problem presented the three reward dimensions as a cure for proxy-chasing (p.311–312); 8.13 recap said RL and DPO "failed on sparse rewards" (four different failure modes, p.316).
- Afterword step 8 problem ("is Harness work wasted?") made the body's "yes" read as the opposite of the book's view (p.383).

**Low (177):** mostly hedges dropped in new problem lines and recap cells ("may", "often", "usually", "not merely", "in some benchmarks"), plus: 2.2 pages 49-59 → 49-60; 6.1 pages + 230-231 (its control-skeleton step is from 6.6); ch08 thought questions 12/13 swapped back to book order; 2.6 subtitle invented "10,000-token"; 2.2 learn "about 20 lines of Python" (no line count in book); 10.6 "John Lin the pharmacist" → pharmacy owner (p.374); 10.2 "SWARM VS SOLO" → independent Agents (p.348); 8.11 subtitle merged two figures (+10 at step 5, not 20); 5.2b "MAX ROUNDS 5" → "e.g. 5"; 4.2 accuracy stat → "~72% to 90%".

**Reviewed and kept:** ch04 quiz Q10 key (the book introduces idempotency keys with exactly this transfer-timeout example, p.152); 7.7's "task-difficulty variance" explanation of paired analysis (correct statistics, consistent with the book's recommendation).

Totals: 192 findings, 188 applied (199 text replacements + 4 structural edits), 4 kept as-is.


---

## Fourth pass: smart-format migration and Vietnamese translation (2026-12-21)

The course moved from `course/` (one diagram per lesson, English only) to the "smart" single-file format (`index.html`, built from `src/` by `node tools/build.js`). Every lesson, quiz, card and thought question was translated into Vietnamese (default language; English stays available). Translators were told to restore any hedge the English had dropped, against the PDF text, and to change the English only for clear mismatches with the book; each change below names its page and was mirrored in Vietnamese. `node tools/check.js` (EN/VI structure, numbers, labels) reports 0 errors, 0 warnings.

### Text fixes against the book (92)

**ch01 + ch11**
- 1-1 step 10, p.22: "and previews or human confirmation" → "and, when necessary, previews and human confirmation".
- 1-1 step 11, p.24: "rules cannot express" → "rules cannot fully express"; "It generalizes broadly" → "It can generalize broadly".
- 1-2 step 1, p.31: "Models hallucinate…" → "The model may hallucinate…".
- 1-2 step 6, p.35: "lag by no more than about six months" → "At the time of writing, open-source models lag by no more than six months".
- 1-2 step 7, p.36: "Agents trade latency and cost for performance" → "Agent systems typically trade latency and cost for better performance".
- 1-2 step 11, p.43: "There are two triggers" → "There are typically two triggers".
- A step 4, p.381: "A living Agent listens and speaks while thinking…" → "A truly living Agent should be able to listen and speak while thinking…".

**ch02**
- 2-1 step 10, p.48: "lets a mid-size model beat" → "can often let…".
- 2-2 step 11, p.51: "performs tool calling" → "can perform".
- 2-3 step 1, p.60: "forced recomputation" → "often forced recomputation of everything that followed".
- 2-3 step 2, p.60: "providers call" → "usually call".
- 2-3 step 9, p.67: "Agents fell into loops" → "often fell".
- 2-3 step 10, p.61: "bigger the hit" → "bigger the typical hit".
- 2-3 step 12, p.69: "KV contributes" → "often contributes".
- 2-4 step 1, p.75: "Agent refunded" → "sometimes refunded".
- 2-4 step 8, p.73: "examples beat" → "often beat"; "systems prepare" → "typically prepare"; key "beat ten" → "usually beat".
- 2-5 step 1, p.77: "prompt grows" → "tends to grow".
- 2-6 step 3, p.75: "can pull" → "can often pull".
- 2-6 step 5, p.76: "brings…cuts" → "can bring…can cut".
- 2-6 step 9, p.79: "15 iterations" → "15 iterations on average".
- 2-6 step 10, p.79: "Maintain the bar with code." → "…whenever possible.".

**ch03**
- 3-1 step 1, p.105: "the logs hold personal data" → "the logs may hold personal data".
- 3-1 step 12, p.105: "because the logs themselves are sensitive" → "…may contain sensitive information".
- 3-2 step 8, p.103: "10 occurrences give less than twice…" → "…usually give…"; "implementations clamp it to a floor" → "…usually clamp…".
- 3-2 step 10, p.105: "“HTTP-403” returns generic…" → "…may return…".
- 3-3 step 6, p.122: "you can't guarantee it stays out of the answer" → "it is hard to guarantee…".
- 3-3 step 8, p.125: "returns only the Honda" → "may return only the Honda"; "The isolated chunks look like…" → "…may look like…".

**ch04**
- 4-2 chip, p.136: "up to ~100x" → "potentially ~100x".
- 4-2 step 8, p.136: "a local mistake stays local" → "a small mistake is usually local".
- 4-3 step 8, p.140: "later update adds… / remote server is compromised" → "may add… / can be compromised".
- 4-5 step 8, p.147–148: "this is cheaper… text takes a few hundred" → "this often uses fewer tokens… text usually takes only a few hundred".
- 4-6 step 1, p.148: "takes down a service… costs real money" → "can take down… can cost".
- 4-6 step 4, p.149: "won't make the same mistake" → "are unlikely to make the same mistake".
- 4-6 step 7, p.150: "This takes a few hundred milliseconds" → "This normally takes…".
- 4-6 step 9, p.151: "(over 200 lines or 10,000 characters)" → "(e.g., over…)".
- 4-6 step 10, p.151–152: "Trusted local development can use process-level…" → "…is usually enough".
- 4-7 step 9, p.154: "go into… / become post-training data" → "can go into… / can become…".

**ch05**
- 5-1a step 7, p.159: "It seems counterintuitive" → "It may seem counterintuitive".
- 5-1a step 11, p.162: "(measured in Chapter 7, explained by post-training in Chapter 8)" → "(measured in Chapter 7; Chapter 8 explains how post-training may write it into the parameters)".
- 5-1b step 10, p.166: "it has readable text" → "it usually has readable text".
- 5-1c step 6, p.170: glob patterns had been turned into bold by the migration's markdown step; restored as code: **/*.test.ts, src/components/**/Button.tsx.
- 5-1c step 9 and step 10 (problem), p.173: "Input filtering barely helps" → "Input filtering alone barely helps".
- 5-2c step 10, p.192: "Code models … show four flaws" → "may show four flaws".
- ch05 thought question 1, p.195: "Code execution brings … sandboxing mitigates this" → "may bring … mitigates some of this".

**ch06**
- 6-1 step 2, p.197: "organized" → "generally organized".
- 6-3 step 8, p.215: "Cascades lose…" → "may lose"; "preserving … that are lost" → "which can preserve … that may be lost"; "reliant on VAD" → "generally reliant on VAD".
- 6-3 step 10, p.216: "get processed twice" → "may be processed twice".
- 6-3 step 12, p.218: "sounds artificial" → "can sound artificial" (problem box and text); "emits" → "can emit".
- 6-4 summary table, p.224: "no short-term fix" → "hard to fix short-term".
- 6-5 step 3, p.226: "never emits arbitrary joint angles" → "should not emit".
- 6-5 step 6, p.228: → "usually express smooth motion better".
- 6-5 step 7, p.228: → "can usually run only 1-10 inferences", "a controller may update", "hiding part of the inference wait".
- 6-5 step 8, p.228: → "do not necessarily transfer", "A VLA mainly answers".
- 6-5 step 9, p.229: → "Error usually grows".
- 6-5 step 11, p.230: → "may break".
- 6-5 summary + ch06 card 12, p.228/230: "trade smoothness for reactivity" → "trade off smoothness against reactivity" (old wording reversed the trade-off).

**ch07**
- 7-5 step 6, p.249: "the Agent can learn the judge's preferences" → "the Agent may learn…".
- 7-5 step 7, p.251: "Later errors are usually chain reactions" → "Later errors are often just chain reactions"; "Cases surface via…" → "Cases usually surface via…".

**ch08 part 1 (8-1…8-8)**
- 8-1 step 2, p.274: "splits into four parts" → "can usually be divided into four parts".
- 8-1 step 4, p.277: "it computes loss over whole documents" → "it usually computes…".
- 8-1 step 11, p.276 (Table 8-1): "gaps with loss on every token" → "gaps, usually with loss on every token".
- 8-2 step 5, p.283: "Atari exposes" → "Atari typically exposes".
- 8-3 step 2, p.289: "Training follows" → "Training generally follows".
- 8-4 step 2, p.291: "The robust recipe:" → "A robust recipe is usually:".
- 8-4 step 3, p.291: "keeps improving downstream performance" → "can continue improving…".
- 8-5 step 2, p.293: "A few thousand… establish" → "Typically, a few thousand… are enough to establish".
- 8-5 step 7, p.294: "Two dimensions combine in production" → "Two dimensions, often combined in production".
- 8-6 step 1, p.296: "They combine" → "They usually combine".
- 8-6 step 3, p.296: "widen coverage" → "can further widen coverage".
- ch08 thought question 8, p.322: "weak supervision can unlock" → "can sometimes unlock".
- Note: book Figure 8-7 (p.288) says "Kimi K2 … Episode 1 (17 steps)" while the body says Kimi K3 and 18 steps; course follows the body text.

**ch08 part 2 (8-9…8-15)**
- 8-11 step 3, p.308: "step-by-step feedback … eases long-horizon credit assignment" → "… is observed to ease …".
- 8-12 step 6, p.313: "GRPO spreads one trajectory advantage over all tokens" → "one trajectory-level advantage over the generated tokens".
- 8-14 step 7, p.319: "edit_file(…) matches by exact string" → "usually matches by exact string".
- 8-15 step 6, p.320: "may need weights" → "often still need weights".
- 8-15 step 7 (Summary), p.320–321: "Robust systems combine methods" → "Robust systems generally combine methods".
- 8-13 step 5 + summary row + scene, p.316 (my fix): "DPO and four RL variants failed (…)" → "were limited by …, respectively" (book: "limited by … respectively"). Problem line "where sparse rewards failed" → "fall short".

**ch09**
- 9-1 step 1, p.323: "does not change its parameters after inference" → "does not automatically change its parameters after an inference"; "Raw trajectories are lengthy and mix…" → "may be lengthy and contain…"; "can be retrieved, but nothing compares them" → "may help retrieve a case, but they do not automatically compare cases".
- 9-1 step 2, p.323: "Unverified feedback and Prompt injection could become entrenched" → "With unverified feedback, erroneous experience and Prompt injection could become entrenched".
- 9-1 step 3, p.325: "are more reliable than" → "are generally more reliable than".
- 9-2a step 5, p.327: "A formal document states" → "typically states".
- 9-3 steps 1 and 10, p.342: "fires… spreads… keeps approving" → "may fire… can spread… may keep approving".
- 9-2b step 1, p.332 (my fix): "That repeated exploration is pure waste." → "There is no need to call the model again to rediscover the whole path."; "Knowledge documents and Prompts (9.2a) cannot fix this, and some capabilities are hard to write down at all…" → "Knowledge, instructions and programs all assume the capability can be adequately represented outside the model… Yet capabilities such as … are difficult to compress…" (book p.333 §9.2.4).

**ch10**
- 10-1 step 6, p.347: "means" → "generally means".
- 10-2 step 7, p.348: "they search shallowly" → "they tend to search shallowly".
- 10-3 step 1, p.349: "responsibilities change" → "may change".
- 10-3 step 4, p.349: "friendlier to KV/prompt caching" → "usually friendlier".
- 10-4a step 12, p.354: "The Manager or runtime sets" → "Usually the Manager or runtime sets".
- 10-4b step 8, p.358: "independent review … trades" → "can trade" (book: "suggests … can trade").
- 10-4c step 1, p.361: "makes it 'get lost': it forgets…" → "makes it prone to 'getting lost': it may forget…".
- 10-5 step 9, p.372: "they no longer understand their own system" → "they may no longer understand".
- 10-6 step 5, p.375: "Expect behavior to become less plausible." → "watching for any decline in behavioral plausibility".

### "Update 2026" steps

49 new steps (marked **Cập nhật 2026 / Update 2026**, teal) cover work published after the book or not in it. Each was checked by grepping `book.txt` first, cites primary sources with dates and links, and sits just before the lesson's Summary step. The book's own text is unchanged by them. Review edits:

- upd/ch10 10-2 (Kim et al.): added the authors' own caveat that the 17.2× vs 4.4× error-amplification effect was not statistically significant in their regression (body + table cell, EN+VI).
- upd/ch02 2-4: dropped the CaMeL paragraph and source; points to the 5-2a update instead. upd/ch05 5-2a points back to 2-4 for the six patterns.
- upd/ch09 9-3: ASI06 paragraph now cross-references the 3-1 update.
- VI dates in upd/ch02 and upd/ch03 spelled as month words, to match EN numbers.
- upd/ch09: removed duplicate RL's Razor step under 9-2b (already covered under 8-8 in upd/ch08).
- upd/ch11: removed METR time-horizon step under A (duplicate of upd/ch07 7-2).


---

## 2026-12-30: results the author withdrew or replaced

The PDF (v3.0, built 2026-11-25) is older than the English text now in github.com/bojieli/ai-agent-book. Checked every number in
`src/` against `book-en/` at commit `2531d2b` (2026-12-10) and the per-chapter experiment ledgers. EN and VI changed together.
The older copy in `course/` was not changed and still shows the PDF numbers.

| Step | PDF result, removed | Current result |
|---|---|---|
| 1-1 #6, ch01 quiz 4 | No tools: confident answer from memory. No reasoning: inconsistent decisions | No tools: said it had no converter. No past reasoning: same correct total. No results: 9 calls. No history: 15 calls. Both hit the 5-round limit |
| 2-3 #1, #2, #9, #10, #12, ch02 quiz 4, upd/ch02, test T2 | Incident: TTFT 0.5 s to 3-5 s, bill nearly doubled, 100K conversations | Example without figures. Exp 2-3: baseline 768 of 7,567 tokens cached, reordered tools 256, sliding window 67.9% but unfinished |
| 2-4 #1, #12, ch02 quiz 6, thought 5, card 8 | Success down over 30%, tool errors +45% | 6 to 9 of 10 tasks in every group, no ranking possible |
| 2-6 #5, #9, #11 | TODO 15 vs 21 iterations, recovery 60% to 95%, 0.6B model often keeps calling | Five cases per setting: timestamps 5/5 vs 3/5, TODO 0/5 vs 1/5, errors 4/5 vs 5/5. Exp 2-8: refused 2/3 vs 3/3 |
| 2-7 #1, #6, #7, #8, #12, ch02 quiz 8, card 12 | No compression overflowed 128K and failed; 76% saving | Old safeguard summed the input of all requests, so the 76% comparison is dropped |
| 3-1 #7 | Advanced JSON Cards win on Levels 2 and 3 | 48, 52, 51, 49 of 60; Advanced Cards cost about 1.55M tokens vs 990K |
| 3-1 #12 | Local model over 95% recall | About 50% regex, 69% model, 78% both |
| 3-2 #11, ch03 quiz 7 | Reranker promotes relevant documents | MRR 1 to about 0.903, +43 ms, nothing new found (12 questions) |
| 3-3 #8 | Windows of about 20 turns; Agent finds the Tesla | Eight turns, overlap two; logged run missed the Tesla; 47 of 60 |
| 4-4 #10 | Large gains expected from discovery | Both groups passed all three tasks; 1,853 to 3,939 tokens added instead of 50,597 |
| 5-2a #4, #5, #11 | Code lifts accuracy; K&K target over 90% | AIME 11 to 16 of 30; K&K 63 down to 33 of 84 |
| 7-6 #8 | $0.002707 | $0.002708 |
| 8-2 #8 | 18 steps, 1-2 minutes per game, 10 s for Q-learning | 17 steps, 6 min 56 s, 2.12 s |
| 10-4c #8, #12 | About 15x faster (illustrative timeline) | 44.971 s vs 24.022 s, 1.87x |

Left as they are, because the current text drops them without contradicting them: Mem0 benchmark scores (3-1), attention weights in 2-3,
95% cache hit and layer scores (4-4), Claude Code call counts (5-1b), voice latencies and Qwen3-Omni / Step-Audio scores (6-3),
tau2-bench counts (7-5), SWE-bench Verified 71% (7-4), sample dashboards (7-8), teacher recovery and clean-data figures (8-5), AWorld 14.6x (8-11),
15x tokens and 80% variance (10-2), Kimi 200-300 calls (1-1).
