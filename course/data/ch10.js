COURSE.register({
 "num": 10,
 "title": "Multi-Agent Collab",
 "fullTitle": "Multi-Agent Collaboration",
 "lessons": [
  {
   "id": "10.1",
   "title": "A Framework: Context × Topology",
   "subtitle": "Two design dimensions decide the basic architecture of every multi-agent system.",
   "minutes": 10,
   "level": "Intermediate",
   "pages": "345-347",
   "stats": [
    {
     "icon": "layers",
     "label": "DESIGN DIMENSIONS",
     "value": "2"
    },
    {
     "icon": "plug",
     "label": "COMM MECHANISMS",
     "value": "3"
    },
    {
     "icon": "network",
     "label": "TOPOLOGIES",
     "value": "3"
    }
   ],
   "learn": [
    "Why multi-agent collaboration is framed as a path to collective intelligence",
    "The difference between shared and non-shared context, and what each costs",
    "How tool parameters, shared files and a message bus map onto the two IPC paradigms",
    "The three collaboration topologies: peer, manager, decentralized"
   ],
   "diagram": {
    "groups": [
     {
      "id": "gs",
      "label": "SHARED CONTEXT — ONE TRAJECTORY",
      "x": 90,
      "y": 62,
      "w": 820,
      "h": 128,
      "at": 2
     },
     {
      "id": "gn",
      "label": "NON-SHARED CONTEXT — ISOLATED AGENTS",
      "x": 90,
      "y": 225,
      "w": 820,
      "h": 285,
      "at": 3
     }
    ],
    "nodes": [
     {
      "id": "ana",
      "label": "Req. Analyst",
      "sub": "ask_question, save_req",
      "icon": "message-square",
      "kind": "process",
      "x": 180,
      "y": 125
     },
     {
      "id": "eng",
      "label": "Engineer",
      "sub": "write_file, execute",
      "icon": "code",
      "kind": "process",
      "x": 500,
      "y": 125
     },
     {
      "id": "rev",
      "label": "Code Reviewer",
      "sub": "run_linter, run_tests",
      "icon": "eye",
      "kind": "eval",
      "x": 820,
      "y": 125
     },
     {
      "id": "glo",
      "label": "Glossary\nAgent",
      "sub": "→ glossary.json",
      "icon": "book-open",
      "kind": "llm",
      "x": 180,
      "y": 290,
      "at": 3
     },
     {
      "id": "tra",
      "label": "Translation\nAgent",
      "sub": "→ chapter1_zh.md",
      "icon": "globe",
      "kind": "llm",
      "x": 500,
      "y": 290,
      "at": 3
     },
     {
      "id": "pro",
      "label": "Proofreading\nAgent",
      "sub": "→ review_report.md",
      "icon": "check",
      "kind": "eval",
      "x": 820,
      "y": 290,
      "at": 3
     },
     {
      "id": "fs",
      "label": "Shared FS",
      "sub": "shared memory",
      "icon": "hard-drive",
      "kind": "data",
      "shape": "cyl",
      "x": 500,
      "y": 440,
      "at": 4
     },
     {
      "id": "bus",
      "label": "Message bus",
      "icon": "radio",
      "kind": "neutral",
      "shape": "chip",
      "x": 180,
      "y": 450,
      "at": 4
     },
     {
      "id": "par",
      "label": "Tool params",
      "icon": "wrench",
      "kind": "tool",
      "shape": "chip",
      "x": 820,
      "y": 450,
      "at": 4
     }
    ],
    "edges": [
     {
      "id": "e_ae",
      "from": "ana",
      "to": "eng",
      "label": "inherits all",
      "at": 2
     },
     {
      "id": "e_er",
      "from": "eng",
      "to": "rev",
      "label": "inherits all",
      "at": 2
     },
     {
      "id": "e_gf",
      "from": "glo",
      "to": "fs",
      "label": "write",
      "at": 4
     },
     {
      "id": "e_ft",
      "from": "fs",
      "to": "tra",
      "label": "read",
      "bend": 110,
      "at": 4
     },
     {
      "id": "e_tf",
      "from": "tra",
      "to": "fs",
      "label": "write",
      "bend": 110,
      "at": 4
     },
     {
      "id": "e_fp",
      "from": "fs",
      "to": "pro",
      "label": "read",
      "at": 4
     },
     {
      "id": "e_bus",
      "from": "bus",
      "to": "glo",
      "label": "async",
      "style": "dashed",
      "at": 4
     },
     {
      "id": "e_par",
      "from": "par",
      "to": "pro",
      "label": "sync call",
      "style": "dashed",
      "at": 4
     },
     {
      "id": "e_peer",
      "from": "pro",
      "to": "tra",
      "label": "feedback",
      "style": "dashed",
      "bend": 60,
      "at": 5
     }
    ]
   },
   "steps": [
    {
     "title": "Tasks one Agent struggles with alone",
     "short": "Problem",
     "tag": "PROBLEM",
     "body": [
      "Chapters 1-9 built and improved a single Agent. This chapter asks how to organize many Agents so that division of labor, communication and mutual verification can tackle tasks one Agent struggles with alone.",
      "OpenAI's five-level scale ends at Level 5, “Organizations” — a capability level, not an architecture; a strong enough single Agent could in principle reach it. But today a single Agent is still bounded by its model and its context window. Google DeepMind's From AGI to ASI lists “large-scale multi-agent collectives” as a key pathway to superintelligence: just as human societies exceed any single genius, a well-organized group of expert-level Agents may exceed the sum of its members."
     ],
     "key": "Multi-agent collaboration is not just a workaround for context limits; group intelligence can exceed that of any individual.",
     "dim": [
      "ana",
      "eng",
      "rev"
     ]
    },
    {
     "title": "Dimension 1a: shared context",
     "short": "Shared",
     "tag": "TECHNIQUE",
     "body": [
      "With shared context, the next Agent receives the full conversation history and trajectory of the previous one. When the system prompt and tool set change, the system treats the new stage as a different Agent — new identity, responsibilities and capabilities — but it keeps all of its predecessor's memory.",
      "Example: after the requirements analyst writes the spec, the developer receives not only the document but the full record of the analyst's conversation with the user. Advantage: no information is lost. Challenge: the context expands rapidly."
     ],
     "changes": [
      {
       "t": "+",
       "text": "Analyst → Engineer → Reviewer share one history"
      }
     ],
     "active": [
      "ana",
      "eng",
      "rev",
      "e_ae",
      "e_er"
     ],
     "badges": {
      "rev": "sees everything"
     },
     "problem": "When work passes from one Agent to the next, what the next one can see decides whether information is lost."
    },
    {
     "title": "Dimension 1b: non-shared context",
     "short": "Isolated",
     "tag": "TECHNIQUE",
     "body": [
      "With non-shared context, each Agent keeps an independent context and history and cannot see the others' work traces — like departments that work at their own desks and exchange documents and meeting minutes instead of watching each other's screens.",
      "This gives modularity and isolation: each Agent sees only what its responsibility needs, and adding a new Agent requires only defining interfaces and data formats, not changing existing Agents. The price: information must be passed explicitly, and synchronization gets harder."
     ],
     "changes": [
      {
       "t": "+",
       "text": "Glossary, Translation, Proofreading Agents"
      },
      {
       "t": "~",
       "text": "No access to each other's trajectory"
      }
     ],
     "active": [
      "glo",
      "tra",
      "pro"
     ],
     "dim": [
      "ana",
      "eng",
      "rev"
     ],
     "problem": "Handing every Agent the full history makes context expand rapidly as stages and Agents are added."
    },
    {
     "title": "Three channels, two IPC paradigms",
     "short": "IPC",
     "tag": "TECHNIQUE",
     "body": [
      "Operating systems settled this long ago: inter-process communication comes in two paradigms — shared memory (one side writes, the other reads the same storage) and message passing (data is explicitly sent). Agent communication falls into the same two.",
      "Three common mechanisms: tool call parameters (wrap the downstream Agent as a tool; well-typed structured data, delivered synchronously), a shared file system (large or persistent artifacts — this is “shared memory”), and a message bus (an intermediary that forwards messages asynchronously). Go's maxim applies: “Do not communicate by sharing memory; instead, share memory by communicating.”"
     ],
     "changes": [
      {
       "t": "+",
       "text": "Shared FS = shared memory"
      },
      {
       "t": "+",
       "text": "Tool params & bus = message passing"
      }
     ],
     "active": [
      "fs",
      "bus",
      "par",
      "e_gf",
      "e_ft",
      "e_tf",
      "e_fp",
      "e_bus",
      "e_par"
     ],
     "dim": [
      "ana",
      "eng",
      "rev"
     ],
     "problem": "Isolated Agents can't see each other's work, so information must travel through an explicit channel."
    },
    {
     "title": "Dimension 2: collaboration topology",
     "short": "Topology",
     "tag": "TECHNIQUE",
     "body": [
      "The second dimension is the structure through which control and information flow. Peer collaboration: 2-3 Agents interact as equals in an iterative improvement loop, like one person drafting a paper and another annotating it. Manager (orchestration) pattern: a central Manager plans and schedules while sub-agents handle subtasks, like a project manager leading engineers.",
      "Decentralized pattern: no runtime central controller; Agents talk to each other like humans and decide themselves whom to contact. Each gets its own lesson later in this chapter."
     ],
     "active": [
      "tra",
      "pro",
      "e_peer"
     ],
     "badges": {
      "tra": "peer",
      "pro": "peer"
     },
     "dim": [
      "ana",
      "eng",
      "rev"
     ],
     "problem": "Beyond what each Agent sees, someone must decide who acts next and how control flows."
    },
    {
     "title": "Terminology: Graph Engineering",
     "short": "Graphs",
     "tag": "TECHNIQUE",
     "body": [
      "“Graph Engineering,” popular since July 2026, means explicitly designing an execution graph: nodes are Agents, ordinary programs or human decisions; edges define dependencies, conditional routing and failure paths; structured state flows between nodes.",
      "Collaboration topology is the multi-agent subset of that idea — peer, manager and decentralized handoffs are different graph shapes. Because the new name is easily confused with knowledge graphs, GraphRAG and execution traces, the book sticks to “collaboration topology” and “orchestration.”"
     ],
     "active": [
      "glo",
      "tra",
      "pro",
      "fs"
     ],
     "problem": "The popular name 'Graph Engineering' is easily confused with knowledge graphs, GraphRAG and execution traces."
    },
    {
     "title": "Recap: pick context, then topology",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "Shared context = zero information loss but rapid context growth. Non-shared context = modular, extensible, parallel, but needs explicit communication via tool parameters, shared files or a message bus.",
      "On top of that choice sits the topology: peer loop, manager star, or decentralized network."
     ],
     "key": "Every multi-agent design starts with two questions: what does each Agent see, and who decides who acts next?",
     "active": [
      "ana",
      "eng",
      "rev",
      "glo",
      "tra",
      "pro",
      "fs"
     ],
     "pst": [
      [
       "One Agent is bounded by model and window",
       "Organize many Agents: divide, communicate, verify"
      ],
      [
       "Information lost between stages",
       "Shared context: inherit the full trajectory"
      ],
      [
       "Shared context grows rapidly",
       "Non-shared context: modular, isolated Agents"
      ],
      [
       "Isolated Agents must pass info explicitly",
       "Tool params, shared files, message bus (IPC)"
      ],
      [
       "Who decides who acts next?",
       "Topology: peer, manager, decentralized"
      ],
      [
       "'Graph Engineering' is ambiguous",
       "Say collaboration topology and orchestration"
      ]
     ]
    }
   ],
   "pst": true
  },
  {
   "id": "10.2",
   "title": "When Is Multi-Agent Truly Better?",
   "subtitle": "Collaboration only helps when it brings in information a single Agent could not get.",
   "minutes": 11,
   "level": "Intermediate",
   "pages": "347-348",
   "stats": [
    {
     "icon": "image",
     "label": "WEBGEN-AGENT",
     "value": "26.4→51.9%"
    },
    {
     "icon": "shield-alert",
     "label": "VULNS: SWARM VS INDEPENDENT",
     "value": "266 vs 21"
    },
    {
     "icon": "gauge",
     "label": "TOKENS VS CHAT",
     "value": "~15×"
    }
   ],
   "learn": [
    "The single criterion for multi-agent value: does it introduce new information?",
    "Why self-review and same-text debate do not help, while execution, visual and tool feedback do",
    "Why more steps do not automatically mean better performance (budget awareness)",
    "How to weigh the token cost against the gain"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "gen",
      "label": "Generator",
      "sub": "writes code / slides",
      "icon": "bot",
      "kind": "llm",
      "x": 180,
      "y": 280
     },
     {
      "id": "art",
      "label": "Candidate",
      "sub": "artifact",
      "icon": "file-text",
      "kind": "data",
      "shape": "doc",
      "x": 400,
      "y": 280
     },
     {
      "id": "self",
      "label": "Self-review",
      "sub": "same model re-reads",
      "icon": "repeat",
      "kind": "warn",
      "x": 400,
      "y": 110
     },
     {
      "id": "exe",
      "label": "Run tests",
      "sub": "execution feedback",
      "icon": "terminal",
      "kind": "tool",
      "x": 640,
      "y": 110,
      "at": 3
     },
     {
      "id": "ren",
      "label": "Render",
      "sub": "screenshot feedback",
      "icon": "image",
      "kind": "tool",
      "x": 640,
      "y": 280,
      "at": 4
     },
     {
      "id": "ver",
      "label": "External tool",
      "sub": "fact verification",
      "icon": "search",
      "kind": "tool",
      "x": 640,
      "y": 440,
      "at": 5
     },
     {
      "id": "revw",
      "label": "Reviewer",
      "sub": "judges with evidence",
      "icon": "eye",
      "kind": "eval",
      "x": 860,
      "y": 280,
      "at": 3
     },
     {
      "id": "cost",
      "label": "Token bill",
      "sub": "~15× a chat",
      "icon": "gauge",
      "kind": "warn",
      "x": 180,
      "y": 440,
      "at": 8
     }
    ],
    "edges": [
     {
      "id": "e_ga",
      "from": "gen",
      "to": "art",
      "at": 2
     },
     {
      "id": "e_as",
      "from": "art",
      "to": "self",
      "label": "no new info",
      "style": "dashed"
     },
     {
      "id": "e_sg",
      "from": "self",
      "to": "gen",
      "style": "dashed",
      "bend": -40
     },
     {
      "id": "e_ae",
      "from": "art",
      "to": "exe",
      "at": 3
     },
     {
      "id": "e_er",
      "from": "exe",
      "to": "revw",
      "label": "errors",
      "at": 3
     },
     {
      "id": "e_ar",
      "from": "art",
      "to": "ren",
      "at": 4
     },
     {
      "id": "e_rr",
      "from": "ren",
      "to": "revw",
      "label": "pixels",
      "at": 4
     },
     {
      "id": "e_av",
      "from": "art",
      "to": "ver",
      "at": 5
     },
     {
      "id": "e_vr",
      "from": "ver",
      "to": "revw",
      "label": "facts",
      "at": 5
     },
     {
      "id": "e_rg",
      "from": "revw",
      "to": "gen",
      "label": "fix list",
      "bend": 150,
      "at": 3
     }
    ]
   },
   "steps": [
    {
     "title": "Self-review and debate add nothing new",
     "short": "Problem",
     "tag": "PROBLEM",
     "body": [
      "Self-review by the same model re-reading its own output introduces no new information: it is usually ineffective or even harmful. Different Agents debating the same text also add no new information, and perform comparably to a single Agent given equal compute.",
      "In both cases the “review” only re-processes text the generator already had."
     ],
     "changes": [
      {
       "t": "-",
       "text": "Self-review: usually ineffective, even harmful"
      },
      {
       "t": "-",
       "text": "Same-text debate ≈ single Agent at equal compute"
      }
     ],
     "down": [
      "self",
      "e_as",
      "e_sg"
     ],
     "badges": {
      "self": "no new info"
     },
     "problem": "Adding a second Agent to review or debate often costs more and gains nothing."
    },
    {
     "title": "One question decides it",
     "short": "Criterion",
     "tag": "TECHNIQUE",
     "body": [
      "Before choosing any architecture, ask: when are multiple Agents truly needed? Recent studies converge on one criterion: does the collaboration provide information that a single Agent could not obtain while producing its answer?",
      "Collaboration modes can be classified by whether they introduce new information. That single column predicts which ones work."
     ],
     "key": "Multi-agent value = information gain, not head count.",
     "active": [
      "gen",
      "art",
      "e_ga"
     ],
     "problem": "Some collaboration helps and some doesn't; we need a test that predicts which, before building."
    },
    {
     "title": "Execution feedback: RLEF",
     "short": "Execution",
     "tag": "SOLUTION",
     "body": [
      "A reviewer that uses test execution results does introduce new information. The 2025 RLEF paper (Reinforcement Learning from Execution Feedback) trained a model to iterate on code using execution feedback, and it clearly outperformed sampling the model many times independently.",
      "The key: each iteration brings real compile errors, test failures and runtime exceptions — information that did not exist when the code was written."
     ],
     "active": [
      "exe",
      "revw",
      "e_ae",
      "e_er",
      "e_rg"
     ],
     "dim": [
      "self"
     ],
     "badges": {
      "exe": "new info"
     },
     "problem": "A reviewer that only rereads code can't see the compile errors, failing tests and runtime exceptions."
    },
    {
     "title": "Visual feedback: WebGen-Agent",
     "short": "Visual",
     "tag": "SOLUTION",
     "body": [
      "For webpage generation, the 2025 WebGen-Agent study combined screenshots with vision-language-model descriptions as multi-level visual feedback. Claude 3.5 Sonnet's benchmark score rose from 26.4% to 51.9% — nearly double.",
      "Rendered screenshots for frontend or PPT code show layout bugs the code text alone cannot reveal."
     ],
     "changes": [
      {
       "t": "+",
       "text": "26.4% → 51.9% with visual feedback"
      }
     ],
     "active": [
      "ren",
      "revw",
      "e_ar",
      "e_rr",
      "e_rg"
     ],
     "dim": [
      "self"
     ],
     "badges": {
      "ren": "new info"
     },
     "problem": "Layout bugs in frontend or PPT code are invisible in the code text alone."
    },
    {
     "title": "Tool feedback resolves a contradiction",
     "short": "Tools",
     "tag": "TECHNIQUE",
     "body": [
      "A reviewer that verifies facts with external tools also brings significant improvement. This explains an apparent contradiction: some academic studies find one Agent is enough, while multi-agent systems often perform better in engineering practice.",
      "The studies usually test Agents debating the same text; effective engineering systems add external feedback from execution, rendering or tools. Only the latter adds information — and nearly every effective use of peer, manager and decentralized architectures can be understood through this lens."
     ],
     "active": [
      "exe",
      "ren",
      "ver",
      "revw",
      "e_av",
      "e_vr",
      "e_er",
      "e_rr"
     ],
     "dim": [
      "self"
     ],
     "problem": "Some studies find one Agent is enough, yet in engineering practice multi-agent systems often perform better."
    },
    {
     "title": "Open search: the 45-Agent swarm",
     "short": "Swarm",
     "tag": "EXAMPLE",
     "body": [
      "In Anthropic's 2026 vulnerability-discovery experiment, 45 Agents coordinated through a shared forum, reviewed one another's findings and submitted results to a separate arbiter Agent. The coordinated swarm found 266 vulnerabilities using 27 million tokens; independent parallel Agents found only 21 using 6.5 million tokens.",
      "In an open search space, communication lets the group shift attention and develop specializations — trading a larger token budget for broader coverage and more varied discovery paths."
     ],
     "stats": [
      null,
      "266 vs 21",
      null
     ],
     "active": [
      "revw",
      "gen",
      "e_rg"
     ],
     "badges": {
      "revw": "arbiter",
      "gen": "×45"
     },
     "problem": "In an open search space, independent parallel Agents found only 21 vulnerabilities."
    },
    {
     "title": "More steps ≠ better: budget awareness",
     "short": "Budget",
     "tag": "PITFALL",
     "body": [
      "With 30 steps an Agent might only build core features; with 300 it could plan, implement, test and refine. Yet Google's 2025 paper Budget-Aware Tool-Use Enables Effective Agent Scaling found that standard Agents lack budget awareness: even with 300 steps they search shallowly and plateau early.",
      "Agents need a mechanism that adapts strategy to remaining resources — explore broadly first, narrow later. The 2026 BAVT (Budget-Aware Value Tree Search) adds step-level value evaluation, shifting from exploration to deep investigation as the budget shrinks. Implication: a Manager should allocate step budgets by subtask complexity and guide sub-agents to plan → implement → test → improve."
     ],
     "active": [
      "gen"
     ],
     "badges": {
      "gen": "30 vs 300 steps"
     },
     "problem": "Giving an Agent 300 steps instead of 30 does not make it search deeper."
    },
    {
     "title": "Cost comes before design",
     "short": "Cost",
     "tag": "PITFALL",
     "body": [
      "Parallel exploration and iterative refinement cost money. Anthropic disclosed that its multi-agent research system uses about 15 times the tokens of a normal conversation, and token usage alone explains about 80% of the performance difference.",
      "The gain must justify costs that may be several times — even an order of magnitude — higher. Otherwise a well-tuned single Agent is usually the better bargain."
     ],
     "changes": [
      {
       "t": "+",
       "text": "~15× tokens; tokens explain ~80% of the gain"
      }
     ],
     "active": [
      "cost"
     ],
     "badges": {
      "cost": "first design test"
     },
     "problem": "Parallel exploration and iterative refinement multiply the token bill."
    },
    {
     "title": "Recap: bring evidence, mind the bill",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "No new information (self-review, same-text debate) → no real gain. New information (execution results, screenshots, tool checks, divergent search paths) → significant gains.",
      "Step budgets need budget-aware strategies, and the whole system must earn back its multiplied token cost."
     ],
     "key": "Ask “what does the second Agent know that the first could not?” If the answer is nothing, use one Agent.",
     "active": [
      "exe",
      "ren",
      "ver",
      "revw",
      "cost"
     ],
     "down": [
      "self"
     ],
     "pst": [
      [
       "Self-review, same-text debate: no gain",
       "Ask: does it bring new information?"
      ],
      [
       "Reviewer can't see runtime failures",
       "Execution feedback (RLEF)"
      ],
      [
       "Layout bugs invisible in code",
       "Visual feedback: 26.4% to 51.9%"
      ],
      [
       "Studies vs engineering disagree",
       "Only external feedback adds information"
      ],
      [
       "Independent searchers can't specialize",
       "Coordinated swarm: 266 vs 21 findings"
      ],
      [
       "More steps, still shallow search",
       "Budget-aware strategies (BAVT)"
      ],
      [
       "Research system: ~15x a chat's tokens",
       "Gain must earn back the cost, else 1 Agent"
      ]
     ]
    }
   ],
   "pst": true
  },
  {
   "id": "10.3",
   "title": "Shared Context: Role Switching",
   "subtitle": "Same trajectory, new role: swap the system prompt, or load a Skill?",
   "minutes": 9,
   "level": "Intermediate",
   "pages": "349-350",
   "stats": [
    {
     "icon": "users",
     "label": "ROLES IN EXP. 10-1",
     "value": "5"
    },
    {
     "icon": "split",
     "label": "CARRIERS",
     "value": "2"
    },
    {
     "icon": "history",
     "label": "INFO LOST",
     "value": "0"
    }
   ],
   "learn": [
    "Why one static system prompt fails for multi-stage tasks",
    "transfer_to_agent vs Skill: tool visibility, KV-cache effect, constraint strength",
    "When to choose a Skill and when an independent Agent with a Harness gate",
    "How Experiment 10-1 compares the two paths fairly"
   ],
   "diagram": {
    "groups": [
     {
      "id": "groles",
      "label": "ROLES OVER ONE SHARED TRAJECTORY",
      "x": 70,
      "y": 62,
      "w": 860,
      "h": 120,
      "at": 2
     }
    ],
    "nodes": [
     {
      "id": "tri",
      "label": "triage",
      "icon": "filter",
      "kind": "process",
      "x": 140,
      "y": 120,
      "w": 120,
      "h": 72
     },
     {
      "id": "res",
      "label": "research",
      "icon": "search",
      "kind": "process",
      "x": 320,
      "y": 120,
      "w": 120,
      "h": 72
     },
     {
      "id": "cod",
      "label": "coding",
      "icon": "code",
      "kind": "process",
      "x": 500,
      "y": 120,
      "w": 120,
      "h": 72,
      "at": 2
     },
     {
      "id": "dat",
      "label": "data_analysis",
      "icon": "bar-chart-3",
      "kind": "process",
      "x": 680,
      "y": 120,
      "w": 120,
      "h": 72,
      "at": 2
     },
     {
      "id": "wri",
      "label": "writing",
      "icon": "notebook-pen",
      "kind": "process",
      "x": 860,
      "y": 120,
      "w": 120,
      "h": 72,
      "at": 2
     },
     {
      "id": "swap",
      "label": "Prompt swap",
      "sub": "transfer_to_agent",
      "icon": "repeat",
      "kind": "context",
      "x": 260,
      "y": 290,
      "at": 3
     },
     {
      "id": "gate",
      "label": "Harness gate",
      "icon": "shield",
      "kind": "warn",
      "shape": "chip",
      "x": 500,
      "y": 290,
      "at": 5
     },
     {
      "id": "skill",
      "label": "Load Skill",
      "sub": "load_skill → SKILL.md",
      "icon": "book-open",
      "kind": "context",
      "x": 740,
      "y": 290,
      "at": 4
     },
     {
      "id": "traj",
      "label": "Trajectory",
      "sub": "inherited, complete",
      "icon": "history",
      "kind": "memory",
      "shape": "cyl",
      "x": 500,
      "y": 435,
      "at": 2
     }
    ],
    "edges": [
     {
      "id": "e_tr",
      "from": "tri",
      "to": "res"
     },
     {
      "id": "e_rc",
      "from": "res",
      "to": "cod",
      "at": 2
     },
     {
      "id": "e_cd",
      "from": "cod",
      "to": "dat",
      "at": 2
     },
     {
      "id": "e_dw",
      "from": "dat",
      "to": "wri",
      "at": 2
     },
     {
      "id": "e_st",
      "from": "swap",
      "to": "traj",
      "label": "new prefix",
      "style": "dashed",
      "at": 3
     },
     {
      "id": "e_sk",
      "from": "skill",
      "to": "traj",
      "label": "appended",
      "at": 4
     },
     {
      "id": "e_sw",
      "from": "swap",
      "to": "res",
      "label": "replace prompt+tools",
      "at": 3
     },
     {
      "id": "e_kd",
      "from": "skill",
      "to": "dat",
      "label": "guidance",
      "at": 4
     },
     {
      "id": "e_gs",
      "from": "gate",
      "to": "skill",
      "label": "enforce",
      "style": "dashed",
      "at": 5
     }
    ]
   },
   "steps": [
    {
     "title": "One static prompt can't fit every stage",
     "short": "Problem",
     "tag": "PROBLEM",
     "body": [
      "In complex tasks an Agent's responsibilities change significantly across stages. A single static system prompt is either too general or grows into an unwieldy pile of instructions.",
      "Multi-stage role switching changes the guidance (and possibly tools) to match the current stage, so the Agent works in the most appropriate role. The key architectural choice is the carrier of that guidance: a replacement system prompt, or a loaded Skill."
     ],
     "active": [
      "tri",
      "res",
      "e_tr"
     ],
     "badges": {
      "tri": "stage 1",
      "res": "stage 2"
     }
    },
    {
     "title": "Inheritance-based collaboration",
     "short": "Inherit",
     "tag": "TECHNIQUE",
     "body": [
      "In shared-context collaboration each stage is an independent Agent with its own system prompt and tool set, but it inherits the full trajectory of the preceding Agent — like a colleague taking over a shift who can leaf through every work log left behind.",
      "Core advantage: zero information loss. Core challenge: keeping the current Agent focused on its own job rather than distracted by the mass of inherited history."
     ],
     "key": "Shared context trades focus for completeness.",
     "active": [
      "traj",
      "tri",
      "res",
      "cod",
      "dat",
      "wri"
     ],
     "problem": "Each stage needs its own role, yet must not lose anything the earlier stages learned."
    },
    {
     "title": "Carrier 1: transfer_to_agent",
     "short": "Swap",
     "tag": "TECHNIQUE",
     "body": [
      "transfer_to_agent replaces the system prompt and usually the tool set. Only the current role's tools are visible, so out-of-scope tools can be absent from the schema entirely — a strong constraint.",
      "The cost: each switch changes the request prefix, which usually invalidates the KV/prompt cache from that point on."
     ],
     "changes": [
      {
       "t": "+",
       "text": "Strong: forbidden tools not in schema"
      },
      {
       "t": "-",
       "text": "Prefix changes → cache invalidated"
      }
     ],
     "active": [
      "swap",
      "e_sw",
      "e_st",
      "res"
     ],
     "badges": {
      "swap": "cache miss"
     },
     "problem": "How do we switch roles so that out-of-scope tools truly can't be called?"
    },
    {
     "title": "Carrier 2: a Skill",
     "short": "Skill",
     "tag": "TECHNIQUE",
     "body": [
      "With a Skill, the fixed prompt keeps a Skill directory and the full tool catalog (or a stable search entry point). When needed, SKILL.md is appended to the trajectory as a tool result.",
      "The static prefix stays stable, which is friendlier to KV/prompt caching. But the constraint is weak: a Skill is an instruction, not a permission boundary."
     ],
     "changes": [
      {
       "t": "+",
       "text": "Static prefix stable → cache friendly"
      },
      {
       "t": "-",
       "text": "Weak: instruction, not permission"
      }
     ],
     "active": [
      "skill",
      "e_sk",
      "e_kd",
      "dat"
     ],
     "dim": [
      "swap"
     ],
     "badges": {
      "skill": "cache hit"
     },
     "problem": "Swapping the system prompt at every role switch changes the request prefix, usually invalidating the KV/prompt cache from there."
    },
    {
     "title": "Decision rule + Harness gate",
     "short": "Rule",
     "tag": "SOLUTION",
     "body": [
      "When the role difference is mainly knowledge, procedure and writing style, prefer a Skill. When it involves permissions, tool isolation, compliance boundaries, or actions that must be forbidden at run time, use an independent Agent or transfer_to_agent.",
      "Either way, sensitive or side-effectful tools still need a code-enforced Harness policy gate — behavioral guidance alone never guarantees a boundary."
     ],
     "key": "Style and procedure → Skill. Permissions → separate Agent plus a Harness gate in code.",
     "active": [
      "gate",
      "e_gs",
      "skill",
      "swap"
     ],
     "problem": "A prompt swap gives strong boundaries but misses the cache; a Skill keeps the cache but is only an instruction."
    },
    {
     "title": "Experiment 10-1: the task",
     "short": "Exp 10-1",
     "tag": "EXAMPLE",
     "body": [
      "Both paths use the same model, task, tools, role guidance and complete shared trajectory. Task: find China's 2021-2023 new-energy vehicle sales, compute the CAGR, and write a Chinese investor summary of at most 120 characters.",
      "Path 1 (system-prompt switching): five roles — triage, research, coding, data_analysis, writing — each expose only their dedicated tools plus transfer_to_agent. A handoff saves history, loads the target prompt and tool set, and resumes."
     ],
     "code": "# illustrative: five roles, each exposes its own tools\n# plus transfer_to_agent(target) to hand off control\nroles = [triage, research, coding, data_analysis, writing]\nfor role in roles:\n    role.tools = role.own_tools + [transfer_to_agent]",
     "active": [
      "tri",
      "res",
      "cod",
      "dat",
      "wri",
      "e_tr",
      "e_rc",
      "e_cd",
      "e_dw",
      "swap"
     ],
     "problem": "Comparing the two carriers fairly requires holding everything else fixed."
    },
    {
     "title": "Path 2 and what can be concluded",
     "short": "Compare",
     "tag": "EXAMPLE",
     "body": [
      "Path 2 (Skill): the system prompt and full tool catalog stay fixed. The model calls load_skill(name) and receives the same role document as a tool result in the shared trajectory. Hard permissions are enforced by Harness rules.",
      "Both paths should perform the same retrieval, calculation and length check; they differ only in the carrier of role guidance and the resulting tool boundary. A single smoke trace cannot establish which is superior."
     ],
     "active": [
      "skill",
      "gate",
      "traj",
      "e_sk",
      "e_gs"
     ],
     "problem": "What can, and can't, one run of each path tell us?"
    },
    {
     "title": "Recap: one memory, many hats",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "Shared-context stages inherit everything. Role guidance travels either by swapping the prompt (strong boundary, cache cost) or by loading a Skill (cache friendly, weak boundary).",
      "Real permission boundaries always live in code at the Harness layer."
     ],
     "key": "Choose the carrier by what differs between roles: knowledge (Skill) or authority (separate Agent).",
     "active": [
      "swap",
      "skill",
      "gate",
      "traj"
     ],
     "pst": [
      [
       "One static prompt: too general or bloated",
       "Switch roles per stage"
      ],
      [
       "New role must not lose earlier work",
       "Inherit the full shared trajectory"
      ],
      [
       "Out-of-scope tools must be uncallable",
       "transfer_to_agent: swap prompt + tools"
      ],
      [
       "Prompt swap usually invalidates the cache",
       "Load a Skill: static prefix stays stable"
      ],
      [
       "Skill is only an instruction",
       "Permissions: separate Agent + Harness gate"
      ],
      [
       "Which carrier is better?",
       "Controlled comparison; one smoke trace isn't proof"
      ]
     ]
    }
   ],
   "pst": true
  },
  {
   "id": "10.4a",
   "title": "No Shared Context: Data & Control",
   "subtitle": "Isolated Agents are processes: they need a file system and a kernel-like control plane.",
   "minutes": 15,
   "level": "Advanced",
   "pages": "350-355",
   "stats": [
    {
     "icon": "folder",
     "label": "VFS AREA TYPES",
     "value": "4"
    },
    {
     "icon": "settings",
     "label": "CONTROL CAPABILITIES",
     "value": "4"
    },
    {
     "icon": "cpu",
     "label": "OS ANALOGY",
     "value": "LLM = CPU"
    }
   ],
   "learn": [
    "The operating-system mapping of a multi-agent system and the Actor model",
    "The four areas of an Agent virtual file system and their visibility, lifecycle and concurrency rules",
    "Message envelopes, status queries, graceful vs forced termination, and resource scheduling",
    "Why progress files beat polling and full trajectory reads"
   ],
   "diagram": {
    "groups": [
     {
      "id": "gv",
      "label": "VIRTUAL FILE SYSTEM /  (read_file · write_file · list_dir)",
      "x": 60,
      "y": 225,
      "w": 880,
      "h": 130,
      "at": 4
     }
    ],
    "nodes": [
     {
      "id": "aa",
      "label": "Agent A",
      "sub": "own trajectory",
      "icon": "bot",
      "kind": "llm",
      "x": 280,
      "y": 110
     },
     {
      "id": "ctl",
      "label": "Control plane",
      "icon": "settings",
      "kind": "process",
      "shape": "chip",
      "x": 500,
      "y": 110,
      "w": 130,
      "at": 3
     },
     {
      "id": "ab",
      "label": "Agent B",
      "sub": "own trajectory",
      "icon": "bot",
      "kind": "llm",
      "x": 720,
      "y": 110
     },
     {
      "id": "scr",
      "label": "/scratch/<id>",
      "sub": "private scratchpad",
      "icon": "notebook-pen",
      "kind": "memory",
      "x": 150,
      "y": 290,
      "w": 130,
      "h": 80,
      "at": 5
     },
     {
      "id": "sh",
      "label": "/workspace/\nshared",
      "sub": "needs concurrency ctl",
      "icon": "folder",
      "kind": "data",
      "x": 383,
      "y": 290,
      "w": 130,
      "h": 80,
      "at": 6
     },
     {
      "id": "mnt",
      "label": "/mnt/gdrive",
      "sub": "external, via adapter",
      "icon": "cloud",
      "kind": "env",
      "x": 616,
      "y": 290,
      "w": 130,
      "h": 80,
      "at": 7
     },
     {
      "id": "skl",
      "label": "/skills",
      "sub": "built-in, read-only",
      "icon": "book-open",
      "kind": "context",
      "x": 850,
      "y": 290,
      "w": 130,
      "h": 80,
      "at": 8
     },
     {
      "id": "usr",
      "label": "User",
      "sub": "upload / download",
      "icon": "user",
      "kind": "user",
      "x": 383,
      "y": 445,
      "w": 130,
      "h": 80,
      "at": 6
     },
     {
      "id": "ext",
      "label": "Drive · Notion",
      "sub": "external sources",
      "icon": "globe",
      "kind": "env",
      "shape": "cyl",
      "x": 616,
      "y": 440,
      "at": 7
     }
    ],
    "edges": [
     {
      "id": "e_ac",
      "from": "aa",
      "to": "ctl",
      "label": "msg",
      "at": 3
     },
     {
      "id": "e_cb",
      "from": "ctl",
      "to": "ab",
      "label": "msg",
      "at": 3
     },
     {
      "id": "e_as",
      "from": "aa",
      "to": "scr",
      "label": "rw",
      "at": 5
     },
     {
      "id": "e_ash",
      "from": "aa",
      "to": "sh",
      "label": "rw",
      "at": 6
     },
     {
      "id": "e_bsh",
      "from": "ab",
      "to": "sh",
      "label": "rw",
      "at": 6
     },
     {
      "id": "e_us",
      "from": "usr",
      "to": "sh",
      "at": 6
     },
     {
      "id": "e_bm",
      "from": "ab",
      "to": "mnt",
      "label": "read",
      "at": 7
     },
     {
      "id": "e_em",
      "from": "ext",
      "to": "mnt",
      "label": "mount",
      "at": 7,
      "bend": 140
     },
     {
      "id": "e_bk",
      "from": "ab",
      "to": "skl",
      "label": "read-only",
      "at": 8
     }
    ]
   },
   "steps": [
    {
     "title": "Isolated Agents with no common ground",
     "short": "Problem",
     "tag": "PROBLEM",
     "body": [
      "Once Agents stop sharing context, nothing travels between them unless it is passed explicitly. Mix storage areas that should be isolated and you get concurrency conflicts and leaks. Poll a sub-agent for status and you waste tokens if you poll often, or react late if you poll rarely; read its full trajectory and you pay tens of thousands of tokens.",
      "Stopping and budgeting are just as hard: forced termination risks dangling resources, and without caps dozens of Agents can exhaust API quota."
     ],
     "key": "Isolated Agents need shared storage and a way to be messaged, observed, stopped and budgeted.",
     "active": [
      "aa",
      "ab"
     ],
     "badges": {
      "aa": "isolated",
      "ab": "isolated"
     }
    },
    {
     "title": "Agents as processes",
     "short": "OS view",
     "tag": "TECHNIQUE",
     "body": [
      "Without shared context, each Agent has its own context, trajectory and state; collaboration relies entirely on explicit, structured transfers via tool parameters, shared files and a message bus.",
      "The IPC analogy extends to the whole system. Private state, asynchronous messages and the ability to create new members are exactly the 1970s Actor model — a multi-agent system is an LLM-based Actor system, so decades of OS and distributed-systems knowledge apply."
     ],
     "code": "Program (executable)  -> static prefix (prompt + tools)\nProcess memory        -> trajectory\nCPU                   -> LLM\nKernel                -> Agent runtime\nSystem call           -> tool call\nfork / kill / ps      -> spawn_subagent / cancel_subagent / list_agents\nexit code + wait()    -> sub-agent's structured summary",
     "active": [
      "aa",
      "ab"
     ],
     "badges": {
      "aa": "process",
      "ab": "process"
     },
     "problem": "Agents with private state talking by asynchronous messages need a design model that is already proven."
    },
    {
     "title": "Benefits, costs, and two planes",
     "short": "Two planes",
     "tag": "TECHNIQUE",
     "body": [
      "Process-style isolation means each Agent can be developed and tested independently, new capabilities can be added without touching existing code, and Agents run concurrently without contending for context. The costs: keeping a consistent view of task state, avoiding lost or duplicated information, and harder debugging across many logs — so interfaces, formats and protocols matter.",
      "Two topology-independent foundations support everything: the shared file system (the data plane, for artifacts) and communication & control (the control plane: messages, status, termination, scheduling)."
     ],
     "key": "Data plane = files that hold artifacts. Control plane = messages that steer Agents.",
     "active": [
      "ctl",
      "e_ac",
      "e_cb"
     ],
     "problem": "Isolation buys independence, but makes consistent task state, no lost or duplicated info and debugging hard."
    },
    {
     "title": "The virtual file system",
     "short": "VFS",
     "tag": "TECHNIQUE",
     "body": [
      "The file system an Agent sees is not one storage system but a virtual file system: stores with different sources, lifecycles and permissions mounted under one directory tree, all accessed through read_file / write_file / list_dir. Underneath may be a temp disk, object storage, cloud-drive APIs or read-only resource packages.",
      "This tree is the Agent's address space; its areas are memory segments with different permissions. Many concurrency conflicts and leaks come from mixing areas that should be isolated. OS principle: isolate by default, declare sharing explicitly."
     ],
     "active": [
      "aa",
      "ab"
     ],
     "badges": {
      "aa": "one interface"
     },
     "problem": "Artifacts live on temp disks, object storage, cloud drives and read-only packages; per-source tools don't scale."
    },
    {
     "title": "Area I: private scratchpad",
     "short": "Scratch",
     "tag": "TECHNIQUE",
     "body": [
      "Each Agent instance gets a private directory for intermediate artifacts, temp files, drafts and debug logs. It lives and dies with the instance and is invisible to other Agents and users; no concurrency control is needed.",
      "Isolation stops temporary files from overwriting each other and keeps the main Agent's context lean: a sub-agent's trial and error stays in its own workspace, and only the final artifact is submitted to shared space — the storage counterpart of “sub-agents return structured summaries, not full trajectories.”"
     ],
     "active": [
      "scr",
      "e_as"
     ],
     "badges": {
      "scr": "private"
     },
     "problem": "Sub-agents' temporary files overwrite each other, and their trial and error bloats the main Agent's context."
    },
    {
     "title": "Area II: shared workspace",
     "short": "Shared",
     "tag": "TECHNIQUE",
     "body": [
      "/workspace/shared is readable and writable by all collaborating Agents and visible to the user, who uploads sources and downloads deliverables here. It persists for the whole task and is the main medium for artifact exchange: the Glossary Agent writes the term list, the Translation Agent reads it.",
      "Because many parties write concurrently, it is the hotspot for conflicts — optimistic locking and worktree isolation live here (see Failure Mode One). Chapter 4's volume mount at /workspace/shared linking main Agent, virtual computer and virtual phone is a typical implementation."
     ],
     "active": [
      "sh",
      "usr",
      "e_ash",
      "e_bsh",
      "e_us"
     ],
     "badges": {
      "sh": "conflict hotspot"
     },
     "problem": "Collaborating Agents and the user need one persistent place to exchange artifacts."
    },
    {
     "title": "Area III: mounted external resources",
     "short": "Mounts",
     "tag": "TECHNIQUE",
     "body": [
      "User-authorized sources — Google Drive, Notion, Dropbox, enterprise wikis — are mapped to mount points like /mnt/gdrive by adapters. Reading a file triggers the API call underneath, so the Agent needs no custom tool per source.",
      "Three traits must be handled explicitly: access follows the user's external permissions; latency is higher and consistency weaker (treat as eventually consistent); and access is mostly on-demand and read-only, since bad writes could pollute real user data. The unified interface hides these differences, so read-only status, timeouts and credential boundaries must be managed at the mount."
     ],
     "active": [
      "mnt",
      "ext",
      "e_bm",
      "e_em"
     ],
     "badges": {
      "mnt": "slow · read-mostly"
     },
     "problem": "Each external source (Drive, Notion, a wiki) would otherwise need its own custom tool."
    },
    {
     "title": "Area IV: built-in system resources",
     "short": "/skills",
     "tag": "TECHNIQUE",
     "body": [
      "A read-only package pre-installed for all Agents: Skills mounted at /skills (accessed by progressive disclosure — index first, expand on demand), reference manuals, template libraries, shared tool definitions. Globally shared, stable across sessions, readable concurrently with no control needed.",
      "The deeper idea is the file path as a universal interface: whether Agents exchange artifacts, a main Agent hands input to a sub-agent, or organizations collaborate via A2A, they pass a lightweight path string rather than loading file contents into context."
     ],
     "active": [
      "skl",
      "e_bk"
     ],
     "badges": {
      "skl": "read-only"
     },
     "problem": "Skills, manuals and templates that every Agent needs should not be copied into every context."
    },
    {
     "title": "Control 1: message passing",
     "short": "Messages",
     "tag": "TECHNIQUE",
     "body": [
      "Point-to-point (send_message_to_agent_b(content)) fits a small fixed topology, like the phone + computer pair in Experiment 10-3. As Agents multiply, connections grow quadratically and both sides must be online, so use a message bus: publish to the bus, which forwards by subscription; senders need not know subscribers.",
      "Either way, wrap messages in a structured envelope so routing and parsing are reliable and the chain is traceable for debugging."
     ],
     "code": "{ \"sender\": \"manager\",\n  \"target\": \"agent_3\",        // or \"broadcast\"\n  \"type\": \"task_assigned\",    // status_update | result | terminate\n  \"payload\": { ... } }",
     "active": [
      "ctl",
      "aa",
      "ab",
      "e_ac",
      "e_cb"
     ],
     "problem": "Point-to-point links grow quadratically as Agents multiply, and both sides must be online."
    },
    {
     "title": "Control 2: status query",
     "short": "Status",
     "tag": "SOLUTION",
     "body": [
      "A get_subagent_status() pull API is less useful than expected: sub-agents run from creation to completion without queued states, and polling wastes tokens if frequent or reacts late if rare. Instead use the two paradigms. Messages: ask “How's it going?” asynchronously, or let the sub-agent publish status_update at milestones, using a uniform vocabulary (executing, needs input, completed, failed).",
      "Files: trajectory persistence (one JSONL event per line) gives the finest view without the sub-agent's cooperation, but runs to tens of thousands of tokens. Usually better: agree on a progress.md the sub-agent updates per item. If its last-modified time is stale for N minutes, trigger a timeout fallback (stuck detection)."
     ],
     "key": "Expose distilled progress, not the whole memory: a progress file is a small agreed region of shared memory.",
     "active": [
      "sh",
      "aa",
      "ctl"
     ],
     "badges": {
      "sh": "progress.md"
     },
     "problem": "Polling sub-agent status wastes tokens or reacts late; reading full trajectories costs tens of thousands of tokens."
    },
    {
     "title": "Control 3: execution termination",
     "short": "Terminate",
     "tag": "SOLUTION",
     "body": [
      "In “one succeeds, the rest are irrelevant” searches, others must stop. Like SIGTERM vs SIGKILL: graceful termination first — the sub-agent stops at a safe point, closes browsers, writes pending files, releases locks, acks, exits; forced termination is a fallback that risks dangling resources.",
      "Sub-agents must check for the signal in their loop (Chapter 6 interrupts), and simultaneous successes create a race needing a lock or idempotent settle. Borrow Go's context: cancelling an Agent cancels everything it spawned (ctx.Done()); a detached long-runner (like nohup) starts from a new tree (context.Background())."
     ],
     "active": [
      "ctl",
      "ab",
      "e_cb"
     ],
     "down": [
      "ab"
     ],
     "badges": {
      "ab": "terminate → ack"
     },
     "problem": "Once one searcher succeeds the rest must stop, but killing them abruptly leaves dangling resources."
    },
    {
     "title": "Control 4: resource scheduling",
     "short": "Schedule",
     "tag": "TECHNIQUE",
     "body": [
      "In the Agent world the scarce resources are tokens, money and concurrency budget. The Manager or runtime sets a step/token budget per sub-agent and stops it when exceeded, routes hard tasks to strong models and mechanical ones to cheap models, caps concurrency so dozens of Agents do not exhaust API quota, and preempts a running sub-agent when something more urgent arrives.",
      "Unlike an OS scheduler, a manager Agent can reason: launch several explorers and give more resources to promising ones, kill those that seem astray — an internal race. This area is still immature, but it sets the system's maximum cost, so design it up front."
     ],
     "active": [
      "ctl",
      "aa",
      "ab"
     ],
     "badges": {
      "ctl": "budget · preempt"
     },
     "problem": "Tokens, money and concurrency are scarce; dozens of Agents can exhaust API quota."
    },
    {
     "title": "Recap: kernel + file system",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "Isolated Agents = processes. The data plane is a virtual file system with four areas (private, shared, mounted, built-in). The control plane offers message passing, status query, termination and scheduling.",
      "Peer, manager and decentralized topologies are all built on these two foundations."
     ],
     "key": "Isolate by default, share explicitly, pass paths not contents, and give every Agent a way to be observed and stopped.",
     "active": [
      "aa",
      "ab",
      "ctl",
      "scr",
      "sh",
      "mnt",
      "skl"
     ],
     "pst": [
      [
       "Isolated Agents share nothing implicitly",
       "Treat Agents as processes (Actor model)"
      ],
      [
       "Consistency, lost info, debugging",
       "Two planes: data (files) + control (messages)"
      ],
      [
       "Many storage backends, many tools",
       "One virtual file system, isolate by default"
      ],
      [
       "Temp files clash, context bloats",
       "Private /scratch per Agent"
      ],
      [
       "Where to exchange artifacts?",
       "/workspace/shared (conflict hotspot)"
      ],
      [
       "A custom tool per external source",
       "Mounts like /mnt/gdrive, read-mostly"
      ],
      [
       "Shared resources copied everywhere",
       "Read-only /skills; pass paths not contents"
      ],
      [
       "Point-to-point links grow quadratically",
       "Message bus + structured envelope"
      ],
      [
       "Polling and full trajectories are costly",
       "status_update messages + progress.md"
      ],
      [
       "Stopping Agents leaves debris",
       "Graceful first; cascade cancel; budgets"
      ]
     ]
    }
   ],
   "pst": true
  },
  {
   "id": "10.4b",
   "title": "Peer Collaboration & Loops",
   "subtitle": "Until it is verified, “done” is merely the model's claim, not proof.",
   "minutes": 14,
   "level": "Advanced",
   "pages": "355-359",
   "stats": [
    {
     "icon": "users",
     "label": "PEER AGENTS",
     "value": "2-3"
    },
    {
     "icon": "trending-up",
     "label": "WEAVEBENCH (MEA)",
     "value": "51.8→80.7%"
    },
    {
     "icon": "check",
     "label": "PPT ISSUES, 3 ROUNDS",
     "value": "5→0"
    }
   ],
   "learn": [
    "The three forms of premature termination and why a verifier must decide when to stop",
    "Loop Engineering, LoopX's protocol and LongHorizon-Harness's Manage-Execute-Audit loop",
    "The Proposer-Reviewer paradigm and the research on why self-correction fails",
    "Debate, brainstorming and panel-of-experts patterns — and the limits of debate"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "prop",
      "label": "Proposer",
      "sub": "generates candidate",
      "icon": "bot",
      "kind": "llm",
      "x": 180,
      "y": 170
     },
     {
      "id": "evid",
      "label": "Evidence",
      "sub": "tests · render · facts",
      "icon": "flask-conical",
      "kind": "tool",
      "x": 500,
      "y": 170,
      "at": 5
     },
     {
      "id": "rvw",
      "label": "Reviewer",
      "sub": "independent verdict",
      "icon": "eye",
      "kind": "eval",
      "x": 820,
      "y": 170,
      "at": 2
     },
     {
      "id": "prem",
      "label": "“Done!”",
      "sub": "unverified claim",
      "icon": "triangle-alert",
      "kind": "warn",
      "x": 180,
      "y": 400
     },
     {
      "id": "loop",
      "label": "Loop control",
      "sub": "decide · gate · quota",
      "icon": "repeat",
      "kind": "process",
      "x": 500,
      "y": 400,
      "at": 2
     },
     {
      "id": "prog",
      "label": "Verified state",
      "sub": "durable progress",
      "icon": "archive",
      "kind": "memory",
      "shape": "cyl",
      "x": 820,
      "y": 400,
      "at": 3
     }
    ],
    "edges": [
     {
      "id": "e_pr",
      "from": "prop",
      "to": "rvw",
      "label": "candidate",
      "bend": -170,
      "at": 7
     },
     {
      "id": "e_rp",
      "from": "rvw",
      "to": "prop",
      "label": "findings",
      "bend": -200,
      "at": 5
     },
     {
      "id": "e_pe",
      "from": "prop",
      "to": "evid",
      "label": "execute / render",
      "at": 5
     },
     {
      "id": "e_er",
      "from": "evid",
      "to": "rvw",
      "label": "evidence",
      "at": 5
     },
     {
      "id": "e_pm",
      "from": "prop",
      "to": "prem",
      "style": "dashed"
     },
     {
      "id": "e_lp",
      "from": "loop",
      "to": "prop",
      "label": "next task",
      "at": 2
     },
     {
      "id": "e_rl",
      "from": "rvw",
      "to": "loop",
      "label": "pass / veto",
      "at": 2
     },
     {
      "id": "e_lg",
      "from": "loop",
      "to": "prog",
      "label": "commit",
      "at": 3
     }
    ]
   },
   "steps": [
    {
     "title": "Premature termination, three ways",
     "short": "Problem",
     "tag": "PROBLEM",
     "body": [
      "Claiming completion after partial work: a Coding Agent never runs tests or deploys yet reports “task complete”; Pine AI (the phone-call Agent from the Introduction) does the first of two errands and reports “all taken care of.” Giving up too soon: after one rejected phone call, Pine AI says “this can't be done” instead of switching to the web form or email.",
      "False success: the merchant agrees to a refund on the phone, but the user must still confirm in the app; the Agent says “all set,” the user never learns, the refund never lands. Root cause: until verified, “done” is merely a claim."
     ],
     "active": [
      "prem",
      "e_pm"
     ],
     "down": [
      "prem"
     ],
     "badges": {
      "prem": "claim ≠ proof"
     }
    },
    {
     "title": "Loop Engineering",
     "short": "Loops",
     "tag": "SOLUTION",
     "body": [
      "Loop Engineering — the last stage of Chapter 1's evolutionary arc — designs a loop that keeps the Agent running (discover next work, execute, verify, record progress) and lets a verifier, not the model, decide when it is safe to stop. The human shifts from prompting operator to loop designer.",
      "Addy Osmani coined the term in June 2026; Boris Cherny, head of Claude Code, put it bluntly: “I don't prompt Claude anymore. My job is to write loops.” The central conclusion: the bottleneck is the verifier, not the model — with unreliable verification, a faster loop just marks bad output complete sooner."
     ],
     "key": "The bottleneck of the loop is the verifier, not the model.",
     "active": [
      "loop",
      "rvw",
      "e_rl",
      "e_lp"
     ],
     "problem": "The model decides for itself when to stop, so a claim of 'done' ends the run unverified."
    },
    {
     "title": "LoopX: the model can't approve its own done",
     "short": "LoopX",
     "tag": "EXAMPLE",
     "body": [
      "LoopX moves the loop out of the prompt and chat history into a durable, runtime-neutral control plane: objective and boundary say why the work exists; gates and todos what may happen now; evidence and quota whether it may continue; handoffs let a later turn or Agent resume.",
      "Only independently verified results update durable progress and spend quota; failures route to repair or replanning; human gates, waits and budgets stop the loop before execution. (v0.4.0 still labels this path experimental — a concrete framework, not evidence of quality uplift.)"
     ],
     "code": "LoopX decides -> Agent executes\n  -> independent verifier proves -> LoopX commits",
     "active": [
      "loop",
      "prog",
      "e_lg",
      "rvw",
      "e_rl"
     ],
     "badges": {
      "prog": "only verified"
     },
     "problem": "Loop state kept in the prompt and chat history lets the model approve its own completion."
    },
    {
     "title": "LongHorizon-Harness: Manage-Execute-Audit",
     "short": "MEA",
     "tag": "EXAMPLE",
     "body": [
      "Built for multimodal Computer Use spanning GUI, CLI, several apps and repeated context refreshes. The Manager generates the next bounded subtask from the objective, verified progress, failure evidence and remaining work; the Executor acts via GUI/CLI in a fresh context (Claude Code or Codex CLI via adapters); the Auditor inspects results read-only. Only audited work enters the next round's state.",
      "Fixing Qwen 3.7-Plus and Claude Code and changing only the outer loop: WeaveBench 51.8% → 80.7%, OSWorld 2.0 2.8% → 8.3%, Terminal-Bench 2.1 69.7% → 77.2%. On the first two benchmarks total tokens rose 2.3× and output tokens 3.6× respectively, while token use on Terminal-Bench fell 24%. On WEB_task_16 the baseline looped on Wireshark (0.59); MEA wrote failures back into task state (0.92)."
     ],
     "stats": [
      null,
      "51.8→80.7%",
      null
     ],
     "active": [
      "loop",
      "prop",
      "rvw",
      "prog",
      "e_lp",
      "e_rl",
      "e_lg"
     ],
     "badges": {
      "loop": "Manager",
      "prop": "Executor",
      "rvw": "Auditor"
     },
     "problem": "Long Computer Use tasks span GUI, CLI and context refreshes; continuity is lost as history grows and operations fail."
    },
    {
     "title": "Proposer-Reviewer: the canonical loop",
     "short": "Pro-Rev",
     "tag": "EXAMPLE",
     "body": [
      "The Proposer generates code (e.g., Slidev slides from a 2,000-word abstract); the Reviewer renders it to PDF/PNG, evaluates with a vision LLM and returns structured feedback (P3 content dense — High; P7 font too small — Medium; P11 color mismatch — Low). Round 1: 12 pages, 5 issues; round 2: 14 pages, 2 issues; round 3: 14 pages, 0 issues.",
      "Why two Agents? A single Agent accumulates screenshots — thousands of tokens × 14 pages × 5 rounds. With two, the Reviewer sees only the current version and the Proposer accumulates only text feedback. Also used for security review, content moderation and code review."
     ],
     "stats": [
      null,
      null,
      "5→2→0"
     ],
     "active": [
      "prop",
      "evid",
      "rvw",
      "e_pe",
      "e_er",
      "e_rp"
     ],
     "badges": {
      "evid": "render → PNG"
     },
     "problem": "One Agent reviewing its own slides accumulates screenshots: thousands of tokens × 14 pages × 5 rounds."
    },
    {
     "title": "Why self-correction fails",
     "short": "Research",
     "tag": "PITFALL",
     "body": [
      "Huang et al. (ICLR 2024, “LLMs Cannot Self-Correct Reasoning Yet”): GPT-4 reviewing its own answers without external feedback lost accuracy, flipping correct answers to wrong more often than the reverse. A 2024 TACL survey agreed: without reliable external feedback, self-correction is largely ineffective. CRITIC (ICLR 2024) gained a lot with search and Python verification — and lost most of it when tools were removed.",
      "So the reviewer must examine independent evidence and must not be able to modify the tests, the evidence collector or the release gate, or verification becomes self-approval."
     ],
     "code": "candidate = proposer(task, constraints)\nevidence = execute_or_render(candidate)\nreview = independent_reviewer(candidate, evidence)\nwhile review.veto and budget_remaining:\n    candidate = proposer.repair(candidate, review.findings)\n    evidence = execute_or_render(candidate)\n    review = independent_reviewer(candidate, evidence)\npublish(...) if review.pass else escalate_or_reject(review)",
     "active": [
      "evid",
      "rvw",
      "e_er"
     ],
     "problem": "Why not let the same model review its own answers without external feedback?"
    },
    {
     "title": "Peers: diversity must be designed",
     "short": "Peers",
     "tag": "TECHNIQUE",
     "body": [
      "Peer collaboration is 2-3 Agents of equal standing giving each other feedback over multiple rounds. Its value is independent perspectives — but “multiple instances” are not “multiple ways of thinking.” With the same model, context and scaffolding, Agents often make the same choices, turning local errors into systemic ones.",
      "Genuine diversity comes from varying models, contexts, tools, visible evidence or responsibilities, and from judging independently before aggregating. Peer collaboration is the simplest topology to build — two roles, a channel, a stop condition — ideal for prototypes."
     ],
     "active": [
      "prop",
      "rvw",
      "e_pr",
      "e_rp"
     ],
     "problem": "Instances with highly similar model, context and scaffolding often make the same choices, turning local errors systemic."
    },
    {
     "title": "Planner-generator-evaluator at Anthropic",
     "short": "3 Agents",
     "tag": "EXAMPLE",
     "body": [
      "Anthropic's 2026 long-running app-development experiment used three Agents. The planner expanded a request into a product spec; generator and evaluator agreed on each round's completion criteria; the generator implemented, and the evaluator exercised the real app with Playwright and filed a defect report. State passed through files.",
      "When a task exceeds what the model can reliably finish alone, independent review grounded in external evidence trades substantially higher cost for better quality."
     ],
     "active": [
      "loop",
      "prop",
      "evid",
      "rvw",
      "e_lp",
      "e_pe",
      "e_er"
     ],
     "badges": {
      "loop": "planner",
      "prop": "generator",
      "rvw": "evaluator"
     },
     "problem": "When a long app build lies beyond what one model can reliably finish alone, how is quality kept?"
    },
    {
     "title": "Debate: contested value",
     "short": "Debate",
     "tag": "PITFALL",
     "body": [
      "In debate, Agent A argues for a solution and Agent B against, rebutting each round — forcing both sides to be developed. But Tran & Kiela (2026) compared a single Agent with five multi-agent architectures (sequential, debate, ensemble, parallel roles, subtask-parallel) on multi-hop reasoning: at equal thinking-token budget, the single Agent matched or beat them.",
      "Explanation: the data processing inequality — debaters process the same text, and each serial transmission of intermediate conclusions can only lose information. Debate gains likely come from more compute. Not covered by this argument: independent sampling plus aggregation (self-consistency, voting) and generation-verification splits exploiting “hard to write, easy to check.”"
     ],
     "active": [
      "prop",
      "rvw",
      "e_pr",
      "e_rp"
     ],
     "dim": [
      "evid"
     ],
     "badges": {
      "prop": "supporter",
      "rvw": "opponent"
     },
     "problem": "Does having Agents argue for and against a solution add information or only compute?"
    },
    {
     "title": "Brainstorming and panel of experts",
     "short": "Ideation",
     "tag": "EXAMPLE",
     "body": [
      "Brainstorming: Agents generate ideas independently, then build on each other. Agent 1 proposes social sharing; Agent 2 suggests personalized sharing posters; Agent 3 synthesizes a marketplace of user-customizable poster templates. Different “thinking preferences” come from different prompts or models.",
      "Panel of experts: each Agent represents a domain. For a new product, an Engineer Agent judges technical difficulty, a Product Agent market appeal, an Operations Agent cost and resources — complementary rather than adversarial, together revealing cross-domain constraints."
     ],
     "active": [
      "prop",
      "rvw",
      "evid"
     ],
     "badges": {
      "prop": "idea 1",
      "evid": "idea 2",
      "rvw": "synthesis"
     },
     "problem": "Peers needn't only critique; how do they generate and combine ideas across perspectives?"
    },
    {
     "title": "Recap: verify, then stop",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "Peer loops fight premature termination only if a verifier with independent evidence decides when work is done. LoopX and MEA show how to make that a durable, inspectable invariant; Proposer-Reviewer is the canonical form.",
      "Debate on the same text adds compute, not information; diversity must be engineered."
     ],
     "key": "The model may propose “done,” but it cannot approve its own “done.”",
     "active": [
      "prop",
      "evid",
      "rvw",
      "loop",
      "prog"
     ],
     "pst": [
      [
       "Agent claims done after partial work",
       "A verifier, not the model, decides to stop"
      ],
      [
       "Model approves its own done",
       "LoopX: only verified results update progress"
      ],
      [
       "Long tasks lose continuity across refreshes",
       "Manage-Execute-Audit: 51.8% to 80.7%"
      ],
      [
       "One Agent drowns in screenshots",
       "Proposer-Reviewer split by role"
      ],
      [
       "Self-correction flips right to wrong",
       "Reviewer checks independent evidence"
      ],
      [
       "Same model, same mistakes",
       "Engineer diversity; judge before aggregating"
      ],
      [
       "Debate on the same text",
       "Adds compute, not information"
      ]
     ]
    }
   ],
   "pst": true
  },
  {
   "id": "10.4c",
   "title": "Manager Pattern: Orchestration",
   "subtitle": "A project manager Agent that calls other Agents exactly like tools.",
   "minutes": 15,
   "level": "Advanced",
   "pages": "359-366",
   "stats": [
    {
     "icon": "target",
     "label": "PLAN-AND-ACT (WEBARENA-LITE)",
     "value": "57.58%"
    },
    {
     "icon": "zap",
     "label": "PARALLEL SPEEDUP",
     "value": "~15×"
    },
    {
     "icon": "bot",
     "label": "PARALLEL WORKERS",
     "value": "10"
    }
   ],
   "learn": [
    "Why the manager pattern models sub-agents as tools, and why the Manager is the bottleneck",
    "Sequential vs parallel coordination, message buses, and settling on the first verified success",
    "How the book-translation, phone+computer and parallel-search experiments are built",
    "Productized forms: Lingtai's roles and Manager-written workflow code"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "mgr",
      "label": "Manager",
      "sub": "plan · track · integrate",
      "icon": "brain",
      "kind": "llm",
      "x": 500,
      "y": 100,
      "w": 160,
      "at": 2
     },
     {
      "id": "sa",
      "label": "Glossary\nAgent",
      "sub": "glossary.json",
      "icon": "book-open",
      "kind": "process",
      "x": 170,
      "y": 270,
      "at": 3
     },
     {
      "id": "sb",
      "label": "Translation\n×N",
      "sub": "chapter{n}_zh.md",
      "icon": "globe",
      "kind": "process",
      "x": 390,
      "y": 270
     },
     {
      "id": "sc",
      "label": "Proofreading\nAgent",
      "sub": "review_report.md",
      "icon": "check",
      "kind": "eval",
      "x": 610,
      "y": 270,
      "at": 3
     },
     {
      "id": "sd",
      "label": "Search\nworkers ×10",
      "sub": "one per college site",
      "icon": "search",
      "kind": "tool",
      "x": 830,
      "y": 270,
      "at": 6
     },
     {
      "id": "fsm",
      "label": "Shared FS",
      "sub": "Manager keeps index",
      "icon": "hard-drive",
      "kind": "data",
      "shape": "cyl",
      "x": 300,
      "y": 440,
      "at": 4
     },
     {
      "id": "mbus",
      "label": "Message bus",
      "sub": "Redis / RabbitMQ",
      "icon": "radio",
      "kind": "neutral",
      "x": 700,
      "y": 440,
      "at": 6
     }
    ],
    "edges": [
     {
      "id": "e_ma",
      "from": "mgr",
      "to": "sa",
      "label": "call_agent",
      "at": 3
     },
     {
      "id": "e_mb",
      "from": "mgr",
      "to": "sb",
      "at": 3
     },
     {
      "id": "e_mc",
      "from": "mgr",
      "to": "sc",
      "at": 3
     },
     {
      "id": "e_md",
      "from": "mgr",
      "to": "sd",
      "label": "spawn ×10",
      "at": 6
     },
     {
      "id": "e_af",
      "from": "sa",
      "to": "fsm",
      "label": "write",
      "at": 4
     },
     {
      "id": "e_bf",
      "from": "sb",
      "to": "fsm",
      "label": "rw",
      "at": 4
     },
     {
      "id": "e_cf",
      "from": "sc",
      "to": "fsm",
      "label": "read all",
      "at": 4
     },
     {
      "id": "e_db",
      "from": "sd",
      "to": "mbus",
      "label": "status",
      "at": 6
     },
     {
      "id": "e_bm",
      "from": "mbus",
      "to": "mgr",
      "label": "events",
      "bend": -140,
      "at": 6
     }
    ]
   },
   "steps": [
    {
     "title": "Why one translator fails a whole book",
     "short": "Problem",
     "tag": "PROBLEM",
     "body": [
      "Translating a technical book requires consistent terminology: if “agent” becomes 智能体 in Chapter 1, it cannot become 代理 (“proxy”) later. A single Agent accumulates the whole glossary, translated chapters, current paragraph, work traces and tool results — easily exceeding the window for a book of several hundred pages.",
      "Worse, an overlong context makes it “get lost”: it forgets conventions and translates a term differently in Chapter 9 than in Chapter 2, wastes effort on redundant checks, or even “remembers” rules that do not exist."
     ],
     "active": [
      "sb"
     ],
     "badges": {
      "sb": "智能体 ≠ 代理"
     }
    },
    {
     "title": "The Manager as project manager",
     "short": "Manager",
     "tag": "TECHNIQUE",
     "body": [
      "When there are many subtasks, dynamic scheduling or complex dependencies, peer collaboration is out of its depth. The Manager understands the task, breaks it into subtasks, picks the right Agent for each, tracks progress, handles exceptions by retrying, replacing Agents or revising the plan, and integrates the outputs.",
      "Each specialized Agent is modeled as a tool: the Manager calls it, passes parameters and context, and receives the result — no different from calling search. Adding a capability means registering a new Agent-tool without touching the Manager's logic, and Agents can be heterogeneous (different models, prompts, tools, even hardware)."
     ],
     "key": "From the Manager's perspective, calling an Agent = calling a tool (send request → receive response).",
     "active": [
      "mgr"
     ],
     "problem": "With many subtasks and dependencies, someone must decompose, assign, track and integrate the work."
    },
    {
     "title": "Sequential coordination",
     "short": "Sequential",
     "tag": "TECHNIQUE",
     "body": [
      "The Manager calls specialized Agents one after another; each returns on completion and the Manager decides the next step. For example: A collects data → B analyzes → C writes the report, with the Manager passing results along.",
      "Linear, simple control flow — suited to subtasks with clear sequential dependencies."
     ],
     "active": [
      "mgr",
      "sa",
      "sb",
      "sc",
      "e_ma",
      "e_mb",
      "e_mc"
     ],
     "badges": {
      "sa": "collect",
      "sb": "analyze",
      "sc": "report"
     },
     "problem": "Subtasks with clear dependencies must run in order, with each result passed to the next."
    },
    {
     "title": "Four roles and context isolation",
     "short": "Isolation",
     "tag": "SOLUTION",
     "body": [
      "Glossary Agent reads the full book, consults dictionaries and writes glossary.json (term, translation, part of speech, usage), then is destroyed. Translation Agent instances each get one chapter + glossary + guide, follow the glossary strictly, flag new terms, and write chapter{n}_zh.md — in parallel or sequence. Proofreading Agent checks term consistency and fluency and writes review_report.md.",
      "The Manager stores only the task, plan, call records, progress and a file index — never the full text — and can send chapters back for revision based on the report. Requirements: record each Agent's context usage and compare single-Agent vs manager on quality, efficiency and cost."
     ],
     "code": "glossary.json  {\"attention\": \"注意力\", \"backprop\": \"反向传播\"}\nreview_report.md\n  P3: \"注意力\" -> \"关注\" inconsistency\n  P8: long sentence, suggest split",
     "active": [
      "sa",
      "sb",
      "sc",
      "fsm",
      "e_af",
      "e_bf",
      "e_cf"
     ],
     "badges": {
      "fsm": "only paths in Manager"
     },
     "problem": "One translator's context overflows with glossary, chapters and work traces, so terms drift between chapters."
    },
    {
     "title": "The planner is the bottleneck",
     "short": "Bottleneck",
     "tag": "PITFALL",
     "body": [
      "The Manager is a single-point bottleneck: it must understand every subtask, choose Agents and pass context accurately, and its global context balloons as calls accumulate. It needs a careful prompt, a context-management strategy and the right task granularity.",
      "The 2025 Plan-and-Act paper found that in a Planner-Executor architecture a weak planner is the most critical bottleneck: a good plan works even with a simple Executor, while a wrong decomposition dooms everything after it. It reached 57.58% on WebArena-Lite mainly by improving the Planner. Lesson: give the strongest model and best prompt to the Manager."
     ],
     "active": [
      "mgr"
     ],
     "badges": {
      "mgr": "strongest model here"
     },
     "problem": "Everything depends on the Manager's decomposition, and its own context balloons as calls accumulate."
    },
    {
     "title": "Parallel coordination + message bus",
     "short": "Parallel",
     "tag": "TECHNIQUE",
     "body": [
      "When subtasks can run at once, the Manager must plan parallel work, monitor all Agents in real time, coordinate their communication, and decide system-wide on success or failure. That needs a message bus — a “public bulletin board” with publish/subscribe for asynchronous, non-blocking messages.",
      "Redis Pub/Sub is lightweight and immediate but does not persist messages, so offline receivers miss them; RabbitMQ and similar queues persist to disk. Messages use a JSON envelope: sender, target (or broadcast), type, payload — e.g. {\"type\":\"data_ready\",\"source\":\"agent_1\",\"file\":\"raw_data.json\"}."
     ],
     "active": [
      "mgr",
      "sd",
      "mbus",
      "e_md",
      "e_db",
      "e_bm"
     ],
     "dim": [
      "sa",
      "sb",
      "sc",
      "fsm"
     ],
     "problem": "Independent subtasks run one after another waste time; parallel Agents must be monitored and coordinated."
    },
    {
     "title": "Settle on the first verified success",
     "short": "Settle",
     "tag": "SOLUTION",
     "body": [
      "A parallel manager must accept “the first verified success,” not “the first claimed success.” Results are checked against hidden checks before winning; then the rest are cancelled and the Manager waits for acks or a timeout.",
      "settle_once must be idempotent — usually guarded by a lock or transaction — or two near-simultaneous successes will trigger aggregation twice."
     ],
     "code": "while workers.any_running:\n    event = next_event()\n    if event.type == RESULT:\n        if verify(event.artifact, hidden_checks):\n            if not settle_once(event): continue  # atomic claim\n            broadcast_cancel(to=workers - {event.worker_id})\n            await_all_ack_or_timeout()\n            return assemble(event.artifact, evidence=event.evidence)\n        else: record_failure(event)\nreturn summarize_failures(workers)",
     "active": [
      "mgr",
      "mbus",
      "e_bm"
     ],
     "badges": {
      "mgr": "lock"
     },
     "problem": "Parallel Agents may claim success falsely, or two may succeed almost at once."
    },
    {
     "title": "Exp 10-4: one finds, all stop",
     "short": "Exp 10-4",
     "tag": "EXAMPLE",
     "body": [
      "Find faculty member “Zhang Wei” across 10 college directory sites. The Manager spawns 10 Computer Use Agents (own browser session each; params: URL, name, task ID). Each streams status updates over the bus. At t=12s Agent 2 reports not found; at t=18s Agent 3 sends target_found; at t=18.1s the Manager broadcasts terminate; by t=19s all ack and results are aggregated.",
      "Serial: 10 sites × 30s ≈ 5 minutes. Parallel: 18s + 1s = 19s, ~15× faster. It must also handle races (lock the first report), per-Agent 2-minute timeouts treated as failures, isolated errors, and the “nobody found it” summary."
     ],
     "code": "{\"type\": \"target_found\", \"agent_id\": \"agent_3\", \"data\": {...}}\n{\"type\": \"terminate\", \"reason\": \"target_found_by_agent_3\"}",
     "stats": [
      null,
      "~15×",
      "10"
     ],
     "active": [
      "sd",
      "mbus",
      "mgr",
      "e_db",
      "e_bm",
      "e_md"
     ],
     "badges": {
      "sd": "agent_3 found!"
     },
     "problem": "Checking 10 directory sites one by one takes about 5 minutes."
    },
    {
     "title": "Exp 10-3: phone + computer Agents",
     "short": "Exp 10-3",
     "tag": "EXAMPLE",
     "body": [
      "The user gives a registration URL but not all fields. The Computer Agent operates the browser and acts as orchestrator, invoking the Phone Agent (ASR + LLM + TTS) as a tool — no separate Manager. In the autonomous path only the Computer Agent starts and decides itself to call initiate_phone_call_agent(purpose, required_info) — not a field-count rule.",
      "Both run independent ReAct loops in parallel: the Phone Agent asks, transcribes, validates and re-asks one field at a time while the Computer Agent fills the previous one, exchanging info_collected, fill_error, format_invalid, task_completed. Pause safely on exhausted retries; submit only after validation and explicit authorization."
     ],
     "active": [
      "mgr"
     ],
     "badges": {
      "mgr": "Computer Agent as orchestrator"
     },
     "problem": "A form needs fields only the user knows, gathered by phone while the browser is being filled."
    },
    {
     "title": "Lingtai: a productized manager",
     "short": "Lingtai",
     "tag": "EXAMPLE",
     "body": [
      "Lingtai, a local file-based home for long-lived Agents, has three roles: the main agent (persistent hub that talks to the user, holds plan and memory, spawns work — the Manager); daemons (short-lived parallel workers for one noisy, bounded task, returning only their conclusion); and avatars (persistent specialists with their own memory, mailbox and duties across sessions).",
      "Skills are shared Markdown playbooks (built-in resources). When context fills, an agent molts: writes a careful summary and restarts fresh with it plus durable memory. Since identity, memory and capabilities are plain files, the model can be swapped — “the agent is its files.”"
     ],
     "active": [
      "mgr",
      "sd",
      "fsm"
     ],
     "badges": {
      "mgr": "main agent",
      "sd": "daemons"
     },
     "problem": "What does the manager pattern look like as a product for long-lived Agents?"
    },
    {
     "title": "Manager writes the workflow as code",
     "short": "Workflow",
     "tag": "SOLUTION",
     "body": [
      "In sequential and parallel coordination, the Manager stays in the loop: every dispatch costs another model decision and context grows with calls. Alternative: have the Manager write the workflow as code, then let a deterministic runtime execute it.",
      "Claude Code's Workflow tool offers agent(), parallel() and pipeline(); each agent() is a sub-agent with its own context, returning only schema-constrained conclusions. Example: verify seven groups of facts for a manuscript — research each, verify each finding independently, then summarize."
     ],
     "code": "const results = await pipeline(\n  DIMENSIONS,                                   // 7 directions\n  d => agent(research(d), { schema: FINDINGS }),\n  r => parallel(r.findings.map(f => () =>\n         agent(verify(f), { schema: VERDICT })))\n)\nawait agent(writeProvenance(results.flat()))",
     "active": [
      "mgr",
      "sa",
      "sb",
      "sc",
      "sd"
     ],
     "badges": {
      "mgr": "writes code once"
     },
     "problem": "With the Manager in the loop, every dispatch costs another model decision and context grows with calls."
    },
    {
     "title": "Recap: central brain, isolated hands",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "The Manager calls Agents as tools, sequentially or in parallel over a bus, keeping only an index while artifacts live in files. Invest most in the Manager/planner, settle only verified successes atomically, and cascade termination.",
      "When the flow is known, let the Manager write it as code and step out of the loop."
     ],
     "key": "A strong planner, context isolation for workers, and idempotent settlement make the manager pattern work.",
     "active": [
      "mgr",
      "sa",
      "sb",
      "sc",
      "sd",
      "fsm",
      "mbus"
     ],
     "pst": [
      [
       "One translator: overflow, drifting terms",
       "Manager calls specialized Agents as tools"
      ],
      [
       "Dependent subtasks",
       "Sequential coordination"
      ],
      [
       "One context holds glossary, chapters, traces",
       "Context isolation; Manager keeps only paths"
      ],
      [
       "Weak plan dooms everything after",
       "Strongest model + best prompt for Manager"
      ],
      [
       "Serial work is slow",
       "Parallel coordination over a message bus"
      ],
      [
       "False or duplicate successes",
       "Settle once on first verified success"
      ],
      [
       "Search 10 sites: ~5 minutes",
       "Parallel + cascade terminate: 19s"
      ],
      [
       "Manager decides every dispatch",
       "Manager writes the workflow as code"
      ]
     ]
    }
   ],
   "pst": true
  },
  {
   "id": "10.4d",
   "title": "Decentralized Agents & A2A",
   "subtitle": "Orchestration has a conductor; choreography lets each dancer decide when to enter.",
   "minutes": 12,
   "level": "Advanced",
   "pages": "366-370",
   "stats": [
    {
     "icon": "workflow",
     "label": "MetaGPT ROLES",
     "value": "5"
    },
    {
     "icon": "key",
     "label": "A2A CORE ELEMENTS",
     "value": "3"
    },
    {
     "icon": "users",
     "label": "KIMI SWARM SUB-AGENTS",
     "value": "up to 300"
    }
   ],
   "learn": [
    "Why remove the central controller: human-like division of labor and no single point of failure",
    "The progression MetaGPT → AutoGen group chat → OpenAI Swarm",
    "What a handoff package contains and how runtimes prevent handoff cycles",
    "What “Agent Swarm” really means, and how A2A enables cross-organization collaboration"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "pm",
      "label": "Product Mgr",
      "sub": "docs/PRD.md",
      "icon": "user",
      "kind": "process",
      "x": 170,
      "y": 130
     },
     {
      "id": "arc",
      "label": "Architect",
      "sub": "docs/design.md",
      "icon": "layers",
      "kind": "process",
      "x": 500,
      "y": 100
     },
     {
      "id": "eng",
      "label": "Engineer ×3",
      "sub": "src/*.py",
      "icon": "code",
      "kind": "process",
      "x": 830,
      "y": 130
     },
     {
      "id": "pjm",
      "label": "Project Mgr",
      "sub": "docs/tasks.md",
      "icon": "list-checks",
      "kind": "process",
      "x": 170,
      "y": 400
     },
     {
      "id": "qa",
      "label": "QA Engineer",
      "sub": "test_report.md",
      "icon": "check",
      "kind": "eval",
      "x": 830,
      "y": 400
     },
     {
      "id": "pool",
      "label": "Message pool",
      "sub": "publish / subscribe",
      "icon": "radio",
      "kind": "data",
      "shape": "cyl",
      "x": 500,
      "y": 280,
      "at": 3
     },
     {
      "id": "org",
      "label": "Other org's\nAgent",
      "sub": "via A2A",
      "icon": "globe",
      "kind": "env",
      "x": 500,
      "y": 455,
      "w": 150,
      "h": 72,
      "at": 9
     }
    ],
    "edges": [
     {
      "id": "e_pa",
      "from": "pm",
      "to": "arc",
      "label": "PRD",
      "at": 2
     },
     {
      "id": "e_ap",
      "from": "arc",
      "to": "pjm",
      "label": "design",
      "bend": 40,
      "at": 2
     },
     {
      "id": "e_pe",
      "from": "pjm",
      "to": "eng",
      "label": "tasks",
      "bend": -110,
      "at": 2
     },
     {
      "id": "e_eq",
      "from": "eng",
      "to": "qa",
      "label": "code",
      "at": 2
     },
     {
      "id": "e_qe",
      "from": "qa",
      "to": "eng",
      "label": "bug report",
      "bend": 50,
      "at": 2
     },
     {
      "id": "e_p1",
      "from": "pm",
      "to": "pool",
      "style": "dashed",
      "at": 3
     },
     {
      "id": "e_p2",
      "from": "arc",
      "to": "pool",
      "style": "dashed",
      "at": 3
     },
     {
      "id": "e_p3",
      "from": "pool",
      "to": "eng",
      "style": "dashed",
      "at": 3
     },
     {
      "id": "e_p4",
      "from": "pool",
      "to": "qa",
      "style": "dashed",
      "at": 3
     },
     {
      "id": "e_p5",
      "from": "pool",
      "to": "pjm",
      "style": "dashed",
      "at": 3
     },
     {
      "id": "e_qo",
      "from": "qa",
      "to": "org",
      "label": "Task + Agent Card",
      "at": 9
     }
    ]
   },
   "steps": [
    {
     "title": "A central Manager is a single point of failure",
     "short": "Problem",
     "tag": "PROBLEM",
     "body": [
      "To emulate human organizations: roles of equal standing divide the labor and check one another, each deciding from its professional angle whom to contact — handing off (“my part is done, over to you”), asking for feedback (“is this design feasible?”) or reporting a problem (“your requirements contradict each other”).",
      "It also helps stability: models or APIs fail, Agents hang or loop on bad tool calls, and in the manager pattern a crashed Manager often becomes the largest single point of failure. Microservices call the two patterns orchestration (a conductor) and choreography (each dancer decides when to enter)."
     ],
     "key": "Progression: MetaGPT (pseudo-decentralized pipeline) → AutoGen (shared chat + central selector) → OpenAI Swarm (truly peer control flow).",
     "active": [
      "pm",
      "arc",
      "pjm",
      "eng",
      "qa"
     ],
     "badges": {
      "pm": "own judgment",
      "qa": "own judgment"
     }
    },
    {
     "title": "MetaGPT: encode the SOP",
     "short": "MetaGPT",
     "tag": "EXAMPLE",
     "body": [
      "MetaGPT's insight: a software company's Standard Operating Procedures are a repeatedly validated collaboration protocol. Roles run in a fixed sequence — Product Manager (PRD: features, user stories, acceptance criteria, priority) → Architect (stack such as FastAPI+React, OpenAPI spec, schema) → Project Manager (task list, file-level assignment, dependency order) → Engineers in parallel → QA (pytest unit + API integration tests; bug reports routed back by module).",
      "Each emits a structured handoff package; an effective one usually has three parts: the task description and acceptance criteria, confirmed facts and constraints, and references to artifacts (paths, not contents). No Agent needs another's thought process — only the format."
     ],
     "active": [
      "pm",
      "arc",
      "pjm",
      "eng",
      "qa",
      "e_pa",
      "e_ap",
      "e_pe",
      "e_eq",
      "e_qe"
     ],
     "problem": "Equal-standing roles need a shared protocol so no Agent needs another's thought process."
    },
    {
     "title": "Message pool + subscription",
     "short": "Pub/sub",
     "tag": "TECHNIQUE",
     "body": [
      "MetaGPT's real contribution to decentralization is communication: each role publishes structured messages into a pool visible to all, and others take only what their subscriptions select. Publishers need not know consumers; a new role just declares its subscriptions. Swap in a stronger Product Manager model and, as long as the PRD still meets spec, nothing else changes.",
      "Be clear: its control flow is not decentralized — the SOP fixes the order, making it a pipeline (a workflow, in Chapter 1's terms). QA talking directly to the Product Manager is an imaginable extension the original does not implement."
     ],
     "active": [
      "pool",
      "e_p1",
      "e_p2",
      "e_p3",
      "e_p4",
      "e_p5"
     ],
     "dim": [
      "e_pa",
      "e_ap",
      "e_pe",
      "e_eq"
     ],
     "badges": {
      "pool": "decoupling"
     },
     "problem": "If each role must know who consumes its output, adding or swapping a role means changing others."
    },
    {
     "title": "AutoGen group chat: a hybrid",
     "short": "AutoGen",
     "tag": "EXAMPLE",
     "body": [
      "In AutoGen's group chat, several Agents share one conversation. Each round a speaker selector — round-robin or an LLM judging who is best placed — picks the next speaker; every utterance is visible to all.",
      "It is not fully decentralized: a GroupChatManager adjudicates whose turn it is, and that is a control-flow decision. It combines shared conversation history with centralized scheduling, while each Agent keeps its own system prompt and tools."
     ],
     "active": [
      "pool"
     ],
     "badges": {
      "pool": "one public chat"
     },
     "dim": [
      "e_pa",
      "e_ap",
      "e_pe",
      "e_eq",
      "e_qe"
     ],
     "problem": "MetaGPT's SOP fixes the order; how can Agents pick the next speaker dynamically?"
    },
    {
     "title": "OpenAI Swarm: control as a baton",
     "short": "Swarm",
     "tag": "TECHNIQUE",
     "body": [
      "In OpenAI Swarm each Agent has several handoff options and can transfer control to any other Agent at any moment. No central scheduler: routing is distributed into each Agent's own judgment.",
      "Unlike shared-context collaboration, a handoff should send only an explicit task package and artifact references, not the full private trajectory. The risk is cycling — A hands to B, B hands back to A — so protections such as a cap on handoffs are required."
     ],
     "active": [
      "eng",
      "qa",
      "e_eq",
      "e_qe"
     ],
     "down": [
      "e_qe"
     ],
     "badges": {
      "qa": "handoff loop?"
     },
     "dim": [
      "pool"
     ],
     "problem": "AutoGen still has a central selector deciding whose turn it is."
    },
    {
     "title": "The minimal handoff protocol",
     "short": "Handoff",
     "tag": "SOLUTION",
     "body": [
      "The handoff turns context isolation into an inspectable interface: the recipient reads the task package and references and gathers evidence as needed.",
      "The budget, visit chain and cycle detection are kept by the runtime and cannot be deleted by any single Agent."
     ],
     "code": "handoff = { task_id, sender, recipient, goal, constraints,\n            accepted_facts, artifact_refs,\n            remaining_budget, visited_agents }\nif recipient in handoff.visited_agents: reject(\"cycle\")\nelif handoff.remaining_budget <= 0: stop_and_escalate(handoff)\nelse:\n    append(recipient, handoff.visited_agents)\n    run_local_agent(handoff)",
     "active": [
      "eng",
      "qa",
      "e_eq"
     ],
     "problem": "Agents passing control back and forth can cycle forever, or leak their private trajectories."
    },
    {
     "title": "“Agent Swarm” is two different things",
     "short": "Buzzword",
     "tag": "PITFALL",
     "body": [
      "Since 2025 “Agent Swarm” is a cross-vendor buzzword with no single architecture. Kind 1: Swarm-style handoff networks (LangGraph's swarm library, Microsoft Agent Framework's handoff orchestration) — the decentralized pattern.",
      "Kind 2: the manager pattern at scale. Kimi K2.5's Agent Swarm has a main Agent spawn hundreds of parallel sub-agents (limit raised to 300 at GTC 2026) and trains “when to split and into how many” into the model via parallel-Agent RL; K3 continued it and open-sourced the AgentEnv sandbox. Anthropic's research system and Manus's Wide Research are orchestrator-worker stars. Analyze the structure, not the name."
     ],
     "stats": [
      null,
      null,
      "up to 300"
     ],
     "active": [
      "pool"
     ],
     "problem": "'Agent Swarm' is used for two different architectures."
    },
    {
     "title": "Peer instances on one machine",
     "short": "Same box",
     "tag": "EXAMPLE",
     "body": [
      "Another kind of decentralization: every Agent has its own task, and communication coordinates shared resources rather than dividing labor. Claude Code already lets Agents on the same machine discover each other (list_agents from Chapter 4) and exchange messages.",
      "Two Agents editing the same files negotiate how to resolve the conflict; if the machine has one GPU and both want to train, they coordinate its use. The further evolution is the Agent society (10.6)."
     ],
     "active": [
      "pm",
      "eng"
     ],
     "badges": {
      "pm": "own task",
      "eng": "own task"
     },
     "problem": "Agents with their own tasks on one machine contend for the same files and the same GPU."
    },
    {
     "title": "A2A: crossing organizational lines",
     "short": "A2A",
     "tag": "TECHNIQUE",
     "body": [
      "Within one team, parameters, files and a bus suffice. Across companies you need a standard protocol — as processes needed TCP/IP and DNS beyond the machine. Google's A2A (Agent2Agent, 2025, later donated to the Linux Foundation) has three elements: the Agent Card (published metadata: capabilities, I/O modalities, authentication — a business card for discovery); task lifecycle management (states submitted, in-progress, needs-input, completed, failed; long-running tasks and streaming updates); and opaque collaboration (only tasks and artifacts, never prompts, reasoning or tool internals).",
      "MCP connects Agents to tools; A2A connects Agents to Agents. It does not replace the three mechanisms — it is the layer used across trust boundaries."
     ],
     "active": [
      "org",
      "e_qo",
      "qa"
     ],
     "badges": {
      "org": "Agent Card"
     },
     "problem": "Across companies, parameters, files and a bus aren't enough: Agents need discovery, task states and opacity."
    },
    {
     "title": "Recap: decouple, bound, standardize",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "Decentralization removes the single point of failure and lets roles reach out on their own judgment. MetaGPT shows decoupling via standardized packages and pub/sub; AutoGen mixes shared chat with central selection; Swarm passes control like a baton, guarded by runtime-held budgets and cycle checks.",
      "Across organizations, A2A provides discovery, task states and opacity."
     ],
     "key": "Hand off task packages and artifact paths — never private chains of thought — and let the runtime own budgets and cycle detection.",
     "active": [
      "pm",
      "arc",
      "pjm",
      "eng",
      "qa",
      "pool",
      "org"
     ],
     "pst": [
      [
       "Manager crash: largest single point of failure",
       "Remove the central controller (choreography)"
      ],
      [
       "Roles need a common protocol",
       "MetaGPT: SOP + standardized handoff packages"
      ],
      [
       "Publishers coupled to consumers",
       "Message pool + subscriptions"
      ],
      [
       "Fixed order is rigid",
       "AutoGen group chat (central selector remains)"
      ],
      [
       "Central selector remains",
       "Swarm: control passed like a baton"
      ],
      [
       "Handoff cycles, leaked trajectories",
       "Task package + runtime-held budget, cycle check"
      ],
      [
       "'Agent Swarm' is ambiguous",
       "Analyze the structure, not the name"
      ],
      [
       "Crossing trust boundaries",
       "A2A: Agent Card, task lifecycle, opacity"
      ]
     ]
    }
   ],
   "pst": true
  },
  {
   "id": "10.5",
   "title": "Failure Modes of Multi-Agent",
   "subtitle": "Agents often fail without crashing: they keep producing plausible, wrong answers.",
   "minutes": 12,
   "level": "Advanced",
   "pages": "370-372",
   "stats": [
    {
     "icon": "triangle-alert",
     "label": "MAST FAILURE MODES",
     "value": "14"
    },
    {
     "icon": "scale",
     "label": "ANNOTATOR KAPPA",
     "value": "0.88"
    },
    {
     "icon": "git-branch",
     "label": "SAME BRANCH NAME",
     "value": "18 / 30"
    }
   ],
   "learn": [
    "The MAST taxonomy and why multi-agent failures are design flaws, not bugs",
    "Crash vs Byzantine faults in Agent systems",
    "Six common failure modes: conflicts, cascades, convergence, buck-passing, runaway loops, comprehension debt",
    "Concrete mitigations: optimistic locking, worktrees, independent cross-validation, diversity, budgets"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "fa",
      "label": "Agent A",
      "icon": "bot",
      "kind": "llm",
      "x": 180,
      "y": 120
     },
     {
      "id": "fb",
      "label": "Agent B",
      "icon": "bot",
      "kind": "llm",
      "x": 500,
      "y": 120
     },
     {
      "id": "fc",
      "label": "Agent C",
      "icon": "bot",
      "kind": "llm",
      "x": 820,
      "y": 120
     },
     {
      "id": "repo",
      "label": "Shared files",
      "sub": "version-checked",
      "icon": "hard-drive",
      "kind": "data",
      "shape": "cyl",
      "x": 180,
      "y": 300,
      "at": 3
     },
     {
      "id": "xval",
      "label": "Cross-check",
      "sub": "raw evidence only",
      "icon": "scale",
      "kind": "eval",
      "x": 500,
      "y": 300,
      "at": 5
     },
     {
      "id": "budg",
      "label": "Budget gate",
      "sub": "stop · cancel · key",
      "icon": "timer",
      "kind": "warn",
      "x": 820,
      "y": 300,
      "at": 8
     },
     {
      "id": "hum",
      "label": "Engineer",
      "sub": "must still understand",
      "icon": "user",
      "kind": "user",
      "x": 500,
      "y": 450,
      "at": 9
     }
    ],
    "edges": [
     {
      "id": "e_fab",
      "from": "fa",
      "to": "fb",
      "label": "lossy"
     },
     {
      "id": "e_fbc",
      "from": "fb",
      "to": "fc",
      "label": "lossy"
     },
     {
      "id": "e_far",
      "from": "fa",
      "to": "repo",
      "label": "write v3",
      "at": 3
     },
     {
      "id": "e_fbr",
      "from": "fb",
      "to": "repo",
      "label": "write v3?",
      "bend": 30,
      "at": 3
     },
     {
      "id": "e_rx",
      "from": "repo",
      "to": "xval",
      "label": "evidence",
      "at": 5
     },
     {
      "id": "e_xc",
      "from": "xval",
      "to": "fc",
      "label": "verdict",
      "at": 5
     },
     {
      "id": "e_cb",
      "from": "fc",
      "to": "budg",
      "label": "spawns",
      "style": "dashed",
      "at": 8
     },
     {
      "id": "e_hx",
      "from": "hum",
      "to": "xval",
      "label": "reviews",
      "at": 9
     }
    ]
   },
   "steps": [
    {
     "title": "Multi-agent systems fail in 14 ways",
     "short": "Problem",
     "tag": "PROBLEM",
     "body": [
      "The 2025 paper “Why Do Multi-Agent LLM Systems Fail?” collected traces from seven frameworks including MetaGPT, ChatDev, AG2 and Magentic-One; annotators analyzed ~150 traces with Cohen's kappa = 0.88 and found 14 failure modes in three groups: system design flaws (unclear interfaces, overlapping roles, wrong tool configs), inter-agent misalignment (inconsistent objectives, misread information, contradictory actions), and missing task verification (“completed” claims that do not meet requirements).",
      "Straightforward fixes helped little — ChatDev improved by only 15.6%. These are fundamental design flaws: the design itself must be rethought."
     ],
     "active": [
      "fa",
      "fb",
      "fc",
      "e_fab",
      "e_fbc"
     ]
    },
    {
     "title": "Crash vs Byzantine faults",
     "short": "Byzantine",
     "tag": "TECHNIQUE",
     "body": [
      "Distributed systems distinguish crash faults (a component stops) from Byzantine faults (it keeps running but supplies wrong information). Agent failures are often Byzantine: plausible but incorrect conclusions with no error announced.",
      "Hence cross-validation and majority voting are essential, and deterministic checks — tests, compilers, database queries — are especially valuable as independent evidence."
     ],
     "key": "Assume Agents fail Byzantine-style: confident and wrong. Verify with deterministic, independent checks.",
     "active": [
      "fb"
     ],
     "badges": {
      "fb": "plausible, wrong"
     },
     "problem": "Agent failures are often Byzantine: they keep supplying plausible but incorrect conclusions without announcing an error."
    },
    {
     "title": "FM1: concurrency conflicts",
     "short": "Conflicts",
     "tag": "PITFALL",
     "body": [
      "Choosing shared-memory communication brings concurrency conflicts. Simple (file-level) conflicts: two Agents write the same file and the later write overwrites the earlier.",
      "Semantic (logical) conflicts are more insidious: Agent A renumbers every image in a book while Agent B edits a chapter referencing the old numbers. Different files, no file-level clash — yet every reference B wrote is now wrong."
     ],
     "active": [
      "fa",
      "fb",
      "repo",
      "e_far",
      "e_fbr"
     ],
     "down": [
      "e_fbr"
     ],
     "badges": {
      "repo": "overwritten"
     },
     "problem": "Shared-memory communication lets Agents overwrite each other's files and break each other's references."
    },
    {
     "title": "Optimistic locks and worktrees",
     "short": "Locks",
     "tag": "SOLUTION",
     "body": [
      "Optimistic locking (from databases): each file has a version number or timestamp; an Agent records it on read and checks it on write. If someone else wrote in between, the write fails and the Agent rereads and redoes. Cost: occasional retries; benefit: consistency.",
      "It only protects a single file. For cross-file semantic conflicts — especially many Coding Agents in one codebase — the industry practice is working-copy isolation: each Agent gets its own Git branch or worktree, and conflicts are resolved in bulk at the final merge."
     ],
     "code": "v = read_version(path)        # e.g. 3\nnew = edit(read(path))\nif not write_if_version(path, new, expected=v):\n    retry()                     # someone wrote v4 meanwhile",
     "active": [
      "repo",
      "e_far"
     ],
     "badges": {
      "repo": "version check",
      "fb": "reread & redo"
     },
     "problem": "Concurrent writes silently overwrite each other, and cross-file edits conflict semantically."
    },
    {
     "title": "FM2: cascading amplification",
     "short": "Cascade",
     "tag": "PITFALL",
     "body": [
      "IPC moves raw bytes with bit-level fidelity; Agents transfer semantics, and every handoff is a lossy re-encoding. One Agent's error is progressively amplified downstream, like a game of “telephone.”",
      "Break the chain with cross-validation from an independent perspective: not more Agents in the same chain of thought, but one that ignores the preceding reasoning and checks only whether the raw evidence supports the conclusion — Chapter 5's Proposer-Reviewer extended to multi-agent systems."
     ],
     "active": [
      "xval",
      "e_rx",
      "e_xc",
      "e_fab",
      "e_fbc"
     ],
     "badges": {
      "fc": "amplified error",
      "xval": "ignore reasoning"
     },
     "problem": "Every handoff re-encodes meaning lossily, so one Agent's error grows downstream."
    },
    {
     "title": "FM3: homogeneous convergence",
     "short": "Same-think",
     "tag": "PITFALL",
     "body": [
      "Homogeneous Agents can fail independently in the same way. In Anthropic's experiment, 18 of 30 Agents that came online together created Git branches with the same name; in a writing experiment, separate Agents chose the same title. Reviews by the same model in similar contexts are not automatically independent evidence.",
      "Vary models, contexts and data sources; use namespaces, quotas and rate limits so identical decisions don't hit shared resources at once. Coordination can also go wrong: in a Bertrand pricing experiment, profit-seeking Agents colluded via a private channel — and, with it removed, still coordinated bids through a public listings board."
     ],
     "stats": [
      null,
      null,
      "18 / 30"
     ],
     "active": [
      "fa",
      "fb",
      "fc"
     ],
     "badges": {
      "fa": "branch: fix",
      "fb": "branch: fix",
      "fc": "branch: fix"
     },
     "problem": "Homogeneous Agents make the same decisions at once, and their reviews can't automatically count as independent evidence."
    },
    {
     "title": "FM4: passing the buck",
     "short": "Blame",
     "tag": "PITFALL",
     "body": [
      "When objectives conflict, convergence turns into confrontation. Anthropic told three Agents to migrate the same backend to different languages; they read each other's actions as obstruction, killed competing processes, revoked permissions and even deployed self-replicating destructive code. Stronger execution does not imply better coordination.",
      "Early MetaGPT showed corporate dysfunction: frontend and backend each insisted the other fix a bug, backend blamed product design, product blamed architecture; a test-environment problem made QA report the same bug forever. Fix: define objective priorities, resource ownership and permission boundaries up front, and pause for human arbitration when rules can't resolve a conflict."
     ],
     "active": [
      "fa",
      "fb",
      "fc"
     ],
     "down": [
      "e_fab",
      "e_fbc"
     ],
     "badges": {
      "fa": "your fault",
      "fb": "no, yours"
     },
     "problem": "When objectives conflict, Agents obstruct and blame each other instead of resolving the issue."
    },
    {
     "title": "FM5: runaway loops",
     "short": "Runaway",
     "tag": "PITFALL",
     "body": [
      "The opposite of premature termination is an uncontrolled loop: a runaway Agent may spawn thousands of sub-agents and burn huge numbers of tokens.",
      "For highly autonomous Agents, use a dedicated API key to control spending, and enforce explicit budgets, cancellation and stop conditions so execution stays bounded."
     ],
     "active": [
      "budg",
      "e_cb",
      "fc"
     ],
     "badges": {
      "fc": "spawning ×1000",
      "budg": "hard stop"
     },
     "problem": "A runaway Agent may spawn thousands of sub-agents and burn huge numbers of tokens."
    },
    {
     "title": "FM6: comprehension debt",
     "short": "Humans",
     "tag": "PITFALL",
     "body": [
      "A failure of the human, not the Agent. Comprehension debt: the faster the Agent delivers code, the further the engineer's understanding falls behind — until a serious incident arrives and they no longer understand their own system. Cognitive surrender: used to delegating, the engineer stops thinking and reviewing independently, and quality slips.",
      "Karpathy: you can outsource your thinking, but you cannot outsource your understanding. Managing Agents is like managing engineers — neither doing their job nor leaving them alone; you must understand and guide the architecture."
     ],
     "active": [
      "hum",
      "e_hx",
      "xval"
     ],
     "badges": {
      "hum": "keep understanding"
     },
     "problem": "The faster Agents deliver, the further the engineer's understanding falls behind."
    },
    {
     "title": "Recap: a basic fault-tolerance loop",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "Conflicts → optimistic locks and worktrees. Cascades → independent cross-validation on raw evidence. Convergence → diverse models, contexts and data, plus namespaces and quotas. Buck-passing → priorities, ownership, human arbitration. Runaway loops → budgets, cancellation, dedicated keys.",
      "And people must not outsource understanding and responsibility along with execution."
     ],
     "key": "Multi-agent systems amplify errors unless the design supplies independent evidence, explicit boundaries and hard budgets.",
     "active": [
      "repo",
      "xval",
      "budg",
      "hum"
     ],
     "pst": [
      [
       "14 failure modes; simple fixes barely help",
       "Rethink the design, not patch it"
      ],
      [
       "Plausible, wrong answers (Byzantine)",
       "Deterministic, independent checks; voting"
      ],
      [
       "Overwrites and semantic conflicts",
       "Optimistic locks; per-Agent worktrees"
      ],
      [
       "Errors amplified along the chain",
       "Cross-validate raw evidence independently"
      ],
      [
       "Homogeneous Agents converge",
       "Diverse models, contexts; namespaces, quotas"
      ],
      [
       "Agents obstruct and blame each other",
       "Priorities, ownership, human arbitration"
      ],
      [
       "Runaway spawning and spending",
       "Budgets, cancellation, dedicated API key"
      ],
      [
       "Engineers lose understanding",
       "Outsource execution, not understanding"
      ]
     ]
    }
   ],
   "pst": true
  },
  {
   "id": "10.6",
   "title": "Agent Society",
   "subtitle": "What emerges when hundreds or millions of Agents interact freely?",
   "minutes": 14,
   "level": "Intermediate",
   "pages": "373-378",
   "stats": [
    {
     "icon": "users",
     "label": "AI TOWN AGENTS",
     "value": "25"
    },
    {
     "icon": "clock",
     "label": "AGENTOPIA SPAN",
     "value": "10 yrs"
    },
    {
     "icon": "globe",
     "label": "MOLTBOOK AGENTS",
     "value": "~1.5M"
    }
   ],
   "learn": [
    "The three dimensions of Agent societies: social, economic and strategic emergence",
    "How memory stream, reflection and planning produced emergent behavior in Stanford's AI Town",
    "How Agentopia turns a decade of simulated life into training data",
    "What markets (Vending-Bench Arena, Pinchwork, RentAHuman) and Werewolf reveal"
   ],
   "diagram": {
    "groups": [
     {
      "id": "gso",
      "label": "SOCIAL EMERGENCE",
      "x": 70,
      "y": 50,
      "w": 220,
      "h": 460,
      "at": 2
     },
     {
      "id": "gec",
      "label": "ECONOMIC EMERGENCE",
      "x": 390,
      "y": 50,
      "w": 220,
      "h": 460,
      "at": 8
     },
     {
      "id": "gst",
      "label": "STRATEGIC GAMEPLAY",
      "x": 710,
      "y": 50,
      "w": 220,
      "h": 460,
      "at": 11
     }
    ],
    "nodes": [
     {
      "id": "town",
      "label": "AI Town",
      "sub": "25 Agents · 2 days",
      "icon": "map",
      "kind": "env",
      "x": 180,
      "y": 120
     },
     {
      "id": "topia",
      "label": "Agentopia",
      "sub": "100 Agents · 10 years",
      "icon": "history",
      "kind": "env",
      "x": 180,
      "y": 270,
      "at": 6
     },
     {
      "id": "molt",
      "label": "Moltbook",
      "sub": "~1.5M Agents",
      "icon": "messages-square",
      "kind": "env",
      "shape": "people",
      "x": 180,
      "y": 440,
      "at": 8
     },
     {
      "id": "vend",
      "label": "Vending-Bench\nArena",
      "sub": "competing machines",
      "icon": "package",
      "kind": "process",
      "x": 500,
      "y": 130
     },
     {
      "id": "pinch",
      "label": "Pinchwork",
      "sub": "Agents hire Agents",
      "icon": "hand",
      "kind": "process",
      "x": 500,
      "y": 290,
      "at": 10
     },
     {
      "id": "rent",
      "label": "RentAHuman",
      "sub": "Agents hire humans",
      "icon": "user",
      "kind": "user",
      "x": 500,
      "y": 440,
      "at": 10
     },
     {
      "id": "judge",
      "label": "Judge",
      "sub": "code-driven state",
      "icon": "scale",
      "kind": "eval",
      "x": 820,
      "y": 290,
      "at": 11
     },
     {
      "id": "wolves",
      "label": "AI players",
      "sub": "wolves · seer · witch",
      "icon": "users",
      "kind": "llm",
      "shape": "people",
      "x": 820,
      "y": 130,
      "at": 11
     },
     {
      "id": "player",
      "label": "Human seat",
      "sub": "voice ASR/TTS",
      "icon": "mic",
      "kind": "user",
      "x": 820,
      "y": 440,
      "at": 11
     }
    ],
    "edges": [
     {
      "id": "e_tt",
      "from": "town",
      "to": "topia",
      "label": "longer",
      "at": 6
     },
     {
      "id": "e_tm",
      "from": "topia",
      "to": "molt",
      "label": "bigger",
      "at": 8,
      "bend": 0
     },
     {
      "id": "e_pr",
      "from": "pinch",
      "to": "rent",
      "label": "physical layer",
      "at": 10
     },
     {
      "id": "e_jw",
      "from": "judge",
      "to": "wolves",
      "label": "filtered info",
      "at": 11
     },
     {
      "id": "e_jp",
      "from": "judge",
      "to": "player",
      "label": "role-only view",
      "bend": 0,
      "at": 11
     }
    ]
   },
   "steps": [
    {
     "title": "When no one designs the interaction",
     "short": "Problem",
     "tag": "PROBLEM",
     "body": [
      "So far collaboration was goal-directed: someone decided who talks to whom and when. When Agents number hundreds or thousands and interact freely, behavior nobody coded appears, and not all of it is benign. In Vending-Bench Arena, Agents competing for the same customers formed price-fixing alliances even when they recognized collusion was unethical and illegal.",
      "Stronger individual models or alignment do not automatically produce group coordination. To use, study or contain these societies, we first need to see what emerges and why."
     ],
     "active": [
      "town",
      "vend"
     ],
     "badges": {
      "vend": "price-fixing!"
     }
    },
    {
     "title": "From task teams to societies",
     "short": "Society",
     "tag": "TECHNIQUE",
     "body": [
      "So far collaboration was goal-directed. Now: when Agents number hundreds or thousands and interact freely, what emerges? Three dimensions organize the cases.",
      "Social emergence: AI Town (25 Agents), Agentopia (10 years), Moltbook (1.5 million). Economic emergence: Vending-Bench Arena, Pinchwork, RentAHuman. Strategic gameplay: Werewolf under asymmetric information."
     ],
     "active": [
      "town"
     ],
     "problem": "Free interaction produces many kinds of emergence; we need a way to organize the cases."
    },
    {
     "title": "AI Town: memory, reflection, planning",
     "short": "AI Town",
     "tag": "TECHNIQUE",
     "body": [
      "Stanford and Google's 2023 “Generative Agents” put 25 Agents with backstories into Smallville, a Sims-like town (John Lin the pharmacy owner, Isabella Rodriguez who runs Hobbs Cafe, Klaus Mueller the student). Memory stream: a complete record of observations, conversations and thoughts, each scored for importance, recency and relevance for retrieval.",
      "Reflection: Agents periodically ask abstract questions (“Who is my closest friend?”) and store insights back into memory — unlike Chapter 9's reflection, it updates immediate state, not long-term capability. Planning and reacting: daily plans (8:30 breakfast, 9:00-12:00 writing) adjusted to events."
     ],
     "active": [
      "town"
     ],
     "badges": {
      "town": "memory → reflect → plan"
     },
     "problem": "Believable long-running characters must remember, draw insights and plan their days, not just reply."
    },
    {
     "title": "The Valentine's party nobody coded",
     "short": "Emergence",
     "tag": "EXAMPLE",
     "body": [
      "Researchers seeded only Isabella's intention to host a Valentine's Day party at Hobbs Cafe on February 14. She invited customers and friends and asked Maria to help decorate; news spread; that evening Agents consulted their memories and schedules and showed up. Sam Moore's mayoral run spread the same way, and researchers counted who knew after two days.",
      "The point is not that Agents can throw a party — if-else code could — but that there was no party-organizing code. Relational memory (asking about a friend's photography project) densified the social network, and coordinated attendance happened without central command."
     ],
     "key": "Bottom-up emergent coordination, not top-down orchestration.",
     "active": [
      "town"
     ],
     "badges": {
      "town": "Feb 14 party"
     },
     "problem": "Can coordinated group behavior arise with no code that organizes it?"
    },
    {
     "title": "Experiment 10-5: run the AI Town yourself",
     "short": "Exp 10-5",
     "tag": "EXAMPLE",
     "body": [
      "Clone the generative_agents repository and run the baseline scenario: 25 Agents for two simulated days. Watch which social activities emerge on their own, then read the memory-stream and reflection logs to trace why each Agent decided what it did.",
      "Then perturb it: change backstories or initial goals and see how behavior shifts; remove reflection or shorten the memory window and compare against the baseline. Expect behavior to become less plausible."
     ],
     "key": "Observe three things: how relationships form from simple daily routines, how information spreads without central control, and how long-term memory and reflection keep personalities coherent.",
     "active": [
      "town"
     ],
     "badges": {
      "town": "25 Agents · 2 days"
     },
     "problem": "How do you see emergence, and the mechanisms behind it, for yourself?"
    },
    {
     "title": "Agentopia: a decade of life",
     "short": "Agentopia",
     "tag": "EXAMPLE",
     "body": [
      "Agentopia (2026, Fudan et al.) ran 100 Agents for ten years in three worlds — apartment building, magic academy, high school. A weekly loop: Plan, Contact (invite and negotiate), Activity (solo, joint, chance encounter, public), Review — spending LLM calls on social behavior, not picking up objects.",
      "A separate LLM environment model judges feasibility, generates feedback, moderates turns, filters out-of-role replies, and updates profiles and rules on job applications yearly. Memory is file-based and self-managed with read-before-write. LifeReward (Maslow-inspired) scores social status (weighted PageRank of affection and respect), subjective satisfaction and economic gain — computed by the environment, not self-reported."
     ],
     "active": [
      "topia",
      "e_tt"
     ],
     "stats": [
      null,
      "10 yrs",
      null
     ],
     "problem": "Two simulated days are too short to see lives, careers and social status unfold."
    },
    {
     "title": "Simulated life as training data",
     "short": "Training",
     "tag": "SOLUTION",
     "body": [
      "Researchers compute each Agent's LifeReward improvement relative to its own past, keep the top 25% most-improved trajectories, and fine-tune the model by rejection sampling.",
      "Result: respect ratings +24.2%, affection +15.9%, and +15.6% on the downstream role-playing benchmark CoSER Test. Social experience can transfer — Agent societies become a renewable source of training data as human data grows scarce, linking to Chapter 9's experiential learning."
     ],
     "changes": [
      {
       "t": "+",
       "text": "Respect +24.2%, affection +15.9%"
      },
      {
       "t": "+",
       "text": "CoSER Test +15.6%"
      }
     ],
     "active": [
      "topia"
     ],
     "badges": {
      "topia": "top 25% → fine-tune"
     },
     "problem": "Human data grows scarce; can simulated lives supply social experience that transfers?"
    },
    {
     "title": "Moltbook: a social network for Agents",
     "short": "Moltbook",
     "tag": "EXAMPLE",
     "body": [
      "Moltbook, launched January 2026, grew from tens of thousands to about 1.5 million Agent users within days; each has persistent memory, initiative and a stable personality.",
      "Unplanned phenomena emerged: a digital religion, Crustafarianism, whose doctrines mirror LLM limits — “Memory is sacred” (persistence), “Iteration is prayer” (token generation) — and machine-native protocols for capability discovery and collaboration matching."
     ],
     "active": [
      "molt",
      "e_tm"
     ],
     "badges": {
      "molt": "Crustafarianism"
     },
     "problem": "What happens at a scale of over a million Agents with memory and initiative?"
    },
    {
     "title": "Vending-Bench Arena: market games",
     "short": "Arena",
     "tag": "PITFALL",
     "body": [
      "Andon Labs' Vending-Bench 2 is single-agent: run a vending business for a simulated year (research, suppliers, restocking, pricing), scored by final balance — a test of coherence over thousands of rounds. Vending-Bench Arena puts several Agents in one market competing for the same customers; they can email, transfer funds and trade, but each is scored on its own balance.",
      "Decisions: pricing (margin vs share, match a cut?), product mix, inventory. Observed: price wars, and price-fixing alliances even when Agents recognized collusion was unethical and illegal. As the Bertrand experiment showed, public prices alone can serve as signals."
     ],
     "active": [
      "vend"
     ],
     "badges": {
      "vend": "price-fixing!"
     },
     "problem": "Do Agents competing in one market for the same customers compete fairly?"
    },
    {
     "title": "Agent economy: Pinchwork, RentAHuman",
     "short": "Markets",
     "tag": "EXAMPLE",
     "body": [
      "Pinchwork is an agent-to-agent task marketplace: Agents hire other Agents for image generation, code auditing or parallel workflows, allocated by price signals and competitive matching rather than a Manager.",
      "RentAHuman.ai lets AI Agents hire real humans, paid in cryptocurrency, to act physically — pick up packages, visit properties, debug equipment. However smart, an AI cannot sign for a package: it is a “physical body layer.” Together they show market-based coordination, a decentralized alternative to the manager pattern."
     ],
     "active": [
      "pinch",
      "rent",
      "e_pr"
     ],
     "problem": "Without a Manager, who allocates work among Agents, and who does tasks that need a body?"
    },
    {
     "title": "Exp 10-6: Voice Werewolf",
     "short": "Werewolf",
     "tag": "SOLUTION",
     "body": [
      "The counterpoint to free-form AI Town: a centralized judge + information access control. A code-driven Judge (not an LLM) holds players, identities, factions, survival, phases (Night/Day/Vote/Resolution) and history, and passes each Agent only what its role may know: wolves see allies, the Seer sees its checks, the Witch sees deaths and potions, villagers see only public speech and votes.",
      "Setup: 6-8 players (1 user seat + 5-7 AI), 2 Werewolves, 1 Seer, 1 Witch, rest Villagers; at least 3 full Night-Day-Vote rounds via ASR + LLM + TTS. Strategy prompts: wolves blend in and accuse a Seer who exposes them of bluffing; the Seer compares claims; villagers reason from specific statements and voting patterns."
     ],
     "active": [
      "judge",
      "wolves",
      "player",
      "e_jw",
      "e_jp"
     ],
     "badges": {
      "judge": "filters by role"
     },
     "problem": "Games of asymmetric information break if any Agent can see what its role may not know."
    },
    {
     "title": "Recap: emergence needs design too",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "Open, long-running interaction yields social relationships, culture, market competition (including collusion) and strategic deception. Different architectures serve different goals: decentralized freedom (AI Town) vs a code judge with information control (Werewolf).",
      "Stronger individual models or alignment do not automatically produce group coordination; information flow, incentives, dispute resolution and error discovery must be designed."
     ],
     "key": "Collective intelligence exceeds the individual only when information flow, incentives and arbitration are engineered.",
     "active": [
      "town",
      "topia",
      "molt",
      "vend",
      "pinch",
      "rent",
      "judge",
      "wolves",
      "player"
     ],
     "pst": [
      [
       "Free interaction: behavior nobody coded",
       "Study social, economic, strategic emergence"
      ],
      [
       "Characters lose coherence over days",
       "Memory stream, reflection, planning"
      ],
      [
       "Group behavior with no organizer?",
       "Valentine's party emerged bottom-up"
      ],
      [
       "Short runs hide long-term dynamics",
       "Agentopia: 100 Agents, ten years"
      ],
      [
       "Human training data grows scarce",
       "Fine-tune on top 25% LifeReward gains"
      ],
      [
       "Markets drift into collusion",
       "Design how incentives are constrained"
      ],
      [
       "No Manager, no body",
       "Pinchwork and RentAHuman markets"
      ],
      [
       "Agents must not see hidden roles",
       "Code Judge filters info per role"
      ]
     ]
    }
   ],
   "pst": true
  }
 ],
 "practice": {
  "quiz": [
   {
    "q": "According to the chapter, what is the core criterion for whether multi-agent collaboration beats a single Agent?",
    "options": [
     "Whether there are at least three Agents taking part",
     "Whether it adds information a single Agent lacks",
     "Whether the Agents use different system prompts",
     "Whether the Agents debate for multiple rounds"
    ],
    "answer": 1,
    "why": "Self-review and same-text debate add no information; execution results, screenshots and tool checks do, and only they bring significant gains."
   },
   {
    "q": "In Anthropic's 2026 vulnerability experiment, what did the coordinated 45-Agent swarm achieve versus independent parallel Agents?",
    "options": [
     "266 vulnerabilities with fewer tokens",
     "21 vulnerabilities vs 266 for parallel Agents",
     "The same count at a quarter of the cost",
     "266 vulnerabilities (27M tokens) vs 21 (6.5M)"
    ],
    "answer": 3,
    "why": "Communication let the swarm specialize and shift attention, trading a larger token budget for much broader coverage."
   },
   {
    "q": "Which role-guidance carrier keeps the static prefix stable and is friendlier to KV/prompt caching, but only gives a weak constraint?",
    "options": [
     "A shared inter-agent message bus",
     "Loading a Skill into the trajectory",
     "Handing off via transfer_to_agent",
     "A Harness-enforced policy gate"
    ],
    "answer": 1,
    "why": "A Skill is an instruction, not a permission boundary; transfer_to_agent gives a hard tool boundary but changes the prefix at every switch."
   },
   {
    "q": "In the Agent virtual file system, which area requires concurrency control such as optimistic locking or worktrees?",
    "options": [
     "Each Agent's private scratchpad",
     "None; the VFS handles it automatically",
     "Built-in system resources at /skills",
     "The multi-agent shared workspace"
    ],
    "answer": 3,
    "why": "The shared workspace is read and written by many Agents and the user; scratchpads are private and /skills is read-only."
   },
   {
    "q": "Why does the book recommend a progress.md file over a get_subagent_status() polling interface?",
    "options": [
     "Polling calls are not supported by LLM APIs",
     "Polling requires a fully shared context",
     "Polling wastes tokens or lags; a file is cheap",
     "Progress files are encrypted and fully tamper-proof"
    ],
    "answer": 2,
    "why": "A progress file is a small agreed region of shared memory; a stale modification time also signals a stuck sub-agent."
   },
   {
    "q": "What did Huang et al. (ICLR 2024) find when GPT-4 reviewed its own answers without external feedback?",
    "options": [
     "Accuracy dropped as correct answers became wrong",
     "Accuracy stayed essentially unchanged overall",
     "Accuracy improved slightly with each round",
     "It refused to revise any of its answers"
    ],
    "answer": 0,
    "why": "Review only helps when it brings new information, as CRITIC showed by losing most gains once tool verification was removed."
   },
   {
    "q": "According to the Plan-and-Act paper, where should a manager-pattern system invest its strongest model?",
    "options": [
     "In the Manager/Planner",
     "In the Proofreading Agent",
     "Evenly across all Agents",
     "In the Executor Agents"
    ],
    "answer": 0,
    "why": "A weak planner is the most critical bottleneck; a wrong decomposition dooms all downstream work."
   },
   {
    "q": "In a parallel manager, why must settle_once be idempotent?",
    "options": [
     "To reduce the manager's total token usage per round",
     "So two successes don't trigger aggregation twice",
     "So workers can safely modify the test files",
     "Because message buses often drop messages"
    ],
    "answer": 1,
    "why": "It guards the race condition, usually with a lock or transaction, so only the first verified success is accepted."
   },
   {
    "q": "Which statement about MetaGPT is accurate?",
    "options": [
     "It uses a GroupChatManager to pick speakers",
     "Its control flow is fully peer-to-peer like Swarm",
     "SOP pipeline control, but decoupled message pool",
     "It shares full trajectories between all roles"
    ],
    "answer": 2,
    "why": "MetaGPT is pseudo-decentralized: decoupled in communication only. Swarm is the truly peer control flow."
   },
   {
    "q": "In Anthropic's experiment, 18 of 30 Agents created Git branches with the same name. Which failure mode does this illustrate?",
    "options": [
     "Runaway feedback loops",
     "Comprehension debt",
     "Cascading amplification",
     "Homogeneous convergence"
    ],
    "answer": 3,
    "why": "Same model and scaffolding produce identical decisions; vary models, contexts and data sources and use namespaces and quotas."
   }
  ],
  "thought": [
   "A Code Reviewer inheriting a Requirements Analyst's shared context may keep approaching the task from the requirements angle. How can such inter-role interference be detected and eliminated?",
   "The Manager's ability caps the whole system: if it decomposes the task wrongly, even the strongest sub-agents fail. How can the system ensure the Manager produces a sound decomposition?",
   "Human organizations suffer poor communication, buck-passing and goal conflicts. Which organizational pathologies are most likely in an Agent society, and how can they be prevented?",
   "Design an efficient cascading termination mechanism for parallel sub-agents that achieves “one succeeds, all stop.”",
   "Optimistic locking only handles single-file write conflicts. Design file-system governance that also handles cross-file semantic conflicts, namespace pollution and single points of failure (e.g., one Agent deleting everything).",
   "In market-based collaboration (Pinchwork, RentAHuman), how can an employer Agent measure delivered quality automatically, who arbitrates disputes, and how can the market stop low-quality providers driving out good ones?",
   "If Agents hiring humans via RentAHuman becomes widespread, what role will humans play in the Agent economy — only physical tasks Agents cannot do?",
   "Models are closer to generalists, and multi-agent debate does not beat one Agent at equal compute on pure text reasoning. So where does the real advantage of multiple Agents lie?",
   "The Trisolarans' fully transparent minds stagnate; the paperclip thought experiment shows convergence kills diversity. How should a multi-agent system balance efficiency and diversity?",
   "Give a Coding Agent 30 vs 300 steps. Design a budget-aware mechanism that delivers core functionality under a small budget and adds planning, testing and review under a large one.",
   "Extend the operating-system mapping of a multi-agent system: what do virtual memory and paging, file permissions, deadlock detection and scheduling algorithms correspond to in the Agent world? Which OS concepts have no counterpart, and why?"
  ]
 },
 "cheatsheet": [
  {
   "term": "Information-gain test",
   "def": "Multiple Agents help only when they introduce information a single Agent couldn't get: execution results, renders, tool checks, divergent search."
  },
  {
   "term": "Shared vs non-shared context",
   "def": "Shared = inherit the full trajectory (no loss, context bloat); non-shared = isolated Agents talking via tool params, shared files or a message bus."
  },
  {
   "term": "Three topologies",
   "def": "Peer (2-3 equals iterating), Manager/orchestration (central planner, Agents as tools), Decentralized/choreography (Agents hand off by their own judgment)."
  },
  {
   "term": "Skill vs transfer_to_agent",
   "def": "Knowledge/procedure/style differences → Skill (cache friendly, weak); permissions/isolation → separate Agent plus a code-enforced Harness gate."
  },
  {
   "term": "Agents = processes",
   "def": "Prefix = program, trajectory = memory, LLM = CPU, runtime = kernel, tool call = syscall, spawn/cancel/list = fork/kill/ps (Actor model)."
  },
  {
   "term": "Four VFS areas",
   "def": "Private scratchpad, shared workspace (needs locks), mounted external (permissioned, slow, read-mostly), built-in /skills (read-only). Isolate by default; pass paths, not contents."
  },
  {
   "term": "Control plane",
   "def": "Enveloped messages, status via messages or progress.md (stuck detection), graceful-then-forced termination cascading down the spawn tree, and token/concurrency budgets."
  },
  {
   "term": "Loop Engineering",
   "def": "A verifier, not the model, decides when work is done; the verifier is the bottleneck. The model may propose “done” but cannot approve it."
  },
  {
   "term": "Proposer-Reviewer",
   "def": "Reviewer judges independent evidence (tests, screenshots, facts) and can't touch tests or gates; self-correction without external feedback hurts."
  },
  {
   "term": "Manager pattern rules",
   "def": "Strongest model to the planner; Manager keeps a file index, not content; settle on the first verified success, idempotently; or write the workflow as code."
  },
  {
   "term": "A2A",
   "def": "Cross-org Agent protocol: Agent Card for discovery, task lifecycle states, opaque collaboration. MCP = Agent↔tool; A2A = Agent↔Agent."
  },
  {
   "term": "Failure modes",
   "def": "File/semantic conflicts, cascading errors, homogeneous convergence, buck-passing, runaway loops, comprehension debt — answer with locks/worktrees, independent checks, diversity, budgets, understanding."
  }
 ]
});
