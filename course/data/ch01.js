COURSE.register({
 "num": 1,
 "title": "Getting Started",
 "fullTitle": "Getting Started with AI Agents",
 "lessons": [
  {
   "id": "1.1",
   "title": "Agent = LLM + Context + Tools",
   "subtitle": "A reasoning engine, a working set of information, and action interfaces, connected by a loop.",
   "minutes": 25,
   "level": "Beginner",
   "pages": "17-31",
   "stats": [
    {
     "icon": "layers",
     "label": "COMPONENTS",
     "value": "3"
    },
    {
     "icon": "wrench",
     "label": "TOOL TYPES",
     "value": "5"
    },
    {
     "icon": "file-text",
     "label": "CONTEXT PARTS",
     "value": "5"
    },
    {
     "icon": "repeat",
     "label": "REACT STAGES",
     "value": "3"
    }
   ],
   "learn": [
    "Read the formula Agent = LLM + Context + Tools and see where the Agent ends and the Environment begins",
    "Explain observation and action spaces, and why many problems that seem to need a smarter model are really interface problems",
    "Name the five tool types, the four steps of tool calling, and the five parts of context",
    "Trace a ReAct loop as a trajectory appended to a static prefix",
    "Tell apart what RL puts into the model (decision policy) from what stays in the Harness"
   ],
   "diagram": {
    "groups": [
     {
      "id": "gA",
      "label": "AGENT BOUNDARY",
      "x": 60,
      "y": 50,
      "w": 690,
      "h": 460,
      "at": 2
     }
    ],
    "nodes": [
     {
      "id": "llm",
      "label": "LLM",
      "sub": "reasoning engine",
      "icon": "brain",
      "kind": "llm",
      "x": 420,
      "y": 150,
      "at": 1
     },
     {
      "id": "ctx",
      "label": "Context",
      "sub": "working set",
      "icon": "file-text",
      "kind": "context",
      "x": 200,
      "y": 300,
      "at": 2
     },
     {
      "id": "tools",
      "label": "Tools",
      "sub": "action interfaces",
      "icon": "wrench",
      "kind": "tool",
      "x": 640,
      "y": 300,
      "at": 2
     },
     {
      "id": "harness",
      "label": "Harness",
      "icon": "settings",
      "kind": "process",
      "shape": "chip",
      "x": 420,
      "y": 300,
      "at": 2
     },
     {
      "id": "env",
      "label": "Environment",
      "sub": "files · web · users",
      "icon": "globe",
      "kind": "env",
      "x": 850,
      "y": 380,
      "at": 4
     },
     {
      "id": "traj",
      "label": "Trajectory",
      "sub": "obs · history",
      "icon": "history",
      "kind": "memory",
      "shape": "cyl",
      "x": 420,
      "y": 450,
      "at": 4
     },
     {
      "id": "kb",
      "label": "Artifacts",
      "sub": "prompts · skills · KB",
      "icon": "book-open",
      "kind": "data",
      "shape": "cyl",
      "x": 200,
      "y": 140,
      "at": 11
     }
    ],
    "edges": [
     {
      "id": "e1",
      "from": "ctx",
      "to": "llm",
      "label": "context",
      "at": 2
     },
     {
      "id": "e2",
      "from": "llm",
      "to": "harness",
      "label": "tool_calls",
      "at": 2
     },
     {
      "id": "e3",
      "from": "harness",
      "to": "tools",
      "label": "validated",
      "at": 2
     },
     {
      "id": "e4",
      "from": "tools",
      "to": "env",
      "label": "action",
      "at": 4
     },
     {
      "id": "e5",
      "from": "env",
      "to": "traj",
      "label": "observation",
      "at": 4
     },
     {
      "id": "e6",
      "from": "traj",
      "to": "ctx",
      "label": "append",
      "at": 4
     },
     {
      "id": "e7",
      "from": "kb",
      "to": "ctx",
      "label": "load",
      "style": "dashed",
      "at": 11
     }
    ]
   },
   "steps": [
    {
     "title": "A chat model can only talk",
     "short": "Problem",
     "tag": "PROBLEM",
     "body": [
      "Ask a plain chat model for the total of Q1 2.5M USD, Q2 2.1M EUR, Q3 1.8M GBP and Q4 380M JPY. It cannot look up exchange rates or run code, so it may answer from parametric memory, in a reply that still looks neat and confident.",
      "Cursor editing files until tests pass, Deep Research searching and reading, Manus driving a browser, Doubao booking tickets, Pine AI negotiating a telecom bill: all of these plan their own steps, call tools, and adapt as results come in. They are no longer passive “you ask, it answers” chats."
     ],
     "key": "The gap between “you ask, it answers” and “it gets the task done” is what an Agent closes. Everything in this lesson is a piece of that answer.",
     "active": [
      "llm"
     ],
     "badges": {
      "llm": "text in → text out"
     }
    },
    {
     "title": "Agent = LLM + Context + Tools",
     "short": "Formula",
     "tag": "TECHNIQUE",
     "body": [
      "At its simplest a modern Agent is LLM + Context + Tools. The LLM is the reasoning engine (intent, reasoning, planning, judgment). Context is the working set of information available at each decision point. Tools are the full set of action interfaces: tool calls, Skills loaded on demand, generated code, sub-agents, reaching the user, responding to events.",
      "The plus signs mean a combination of engineering components, not a formal RL definition. The formula covers only what is inside the Agent's boundary. It does not include the Environment."
     ],
     "key": "Agent = Reasoning Engine + Working Context + Action Interfaces. The model decides, context supplies what decisions depend on, tools let decisions affect the world.",
     "active": [
      "llm",
      "ctx",
      "tools",
      "e1"
     ],
     "dim": [
      "harness"
     ],
     "badges": {
      "llm": "decides",
      "ctx": "informs",
      "tools": "acts"
     },
     "problem": "A model on its own can only turn text into text."
    },
    {
     "title": "Tool calling in four steps",
     "short": "Tool call",
     "tag": "TECHNIQUE",
     "body": [
      "Tool calling (also called function calling) lets the model invoke tools in a structured way. (1) Context declares the available tools: names, purposes, parameters. (2) The model decides whether to call, which tool, and with what arguments. (3) The tool runs and its result is appended to context. (4) The model decides its next move based on that result.",
      "For a weather query, the model emits get_weather with {city: \"Beijing\"}. The tool result {\"temp\":28,\"sky\":\"clear\"} is appended, and the model replies “Today in Beijing: 28°C, sunny.” The developer only defines and executes the tools. The model makes every call decision. This loop is the foundation of ReAct."
     ],
     "code": "tools: [{name: \"get_weather\", parameters: {city: \"string\"}}]\nassistant: {tool_calls: [{function: \"get_weather\",\n            arguments: {city: \"Beijing\"}}]}\ntool: {tool_call_id: \"call_1\",\n       content: '{\"temp\":28,\"sky\":\"clear\"}'}\nassistant: {content: \"Today in Beijing: 28°C, sunny.\"}",
     "active": [
      "e1",
      "e2",
      "e3",
      "llm",
      "harness",
      "tools"
     ],
     "badges": {
      "llm": "chooses call",
      "harness": "executes"
     },
     "problem": "How does a decision inside the model become an action in the world?"
    },
    {
     "title": "The ReAct loop as a growing trajectory",
     "short": "ReAct",
     "tag": "TECHNIQUE",
     "body": [
      "ReAct (Reasoning + Acting) has three stages: reason, act with a tool, observe the result, then repeat until the acceptance criteria are met, or the budget is exhausted, the Agent is stuck, or user input is needed.",
      "Task: total and average revenue for Q1 2.5M USD, Q2 2.1M EUR, Q3 1.8M GBP, Q4 380M JPY. Round 1: three parallel convert_currency calls (EUR→2,282,608.70, GBP→2,278,481.01, JPY→2,541,806.02). Round 2: code_interpreter sums them. Round 3: final answer, total $9,602,895.73, average $2,400,723.93. That is 3 iterations and 4 tool calls.",
      "Each call receives the full trajectory, so the model knows what stage it is at and what was already tried. The structured roles (user / assistant / tool) make the system easy to interpret and debug. A missing tool call only ends the run. It does not prove the task is complete."
     ],
     "code": "trajectory = [user_request]\nrepeat:\n  context = stable_prefix + trajectory\n  decision = Model(context)\n  trajectory.append(decision)\n  if decision has no tool call:\n    return decision.answer\n  for call in decision.tool_calls:\n    validated = Harness.validate(call)\n    observation = Environment.execute(validated)\n    trajectory.append(observation)",
     "active": [
      "e1",
      "e2",
      "e3",
      "e4",
      "e5",
      "e6",
      "traj"
     ],
     "badges": {
      "traj": "3 rounds · 4 calls"
     },
     "problem": "A multi-step task needs more than one tool call: the Agent must see each result and decide again."
    },
    {
     "title": "Five parts of context",
     "short": "Context",
     "tag": "TECHNIQUE",
     "body": [
      "Every LLM call sees five parts. System Prompt: the developer's fixed “job description” (identity, permissions, rules), plus cross-session user memory and injected environment state. Tool Definitions: names, descriptions and parameter formats. Without them no tool can be called. User Messages: may carry RAG-retrieved external knowledge.",
      "Assistant Messages: up to three parts, reasoning, content and tool_calls. A tool-calling turn is usually reasoning + tool_calls, and a final answer is reasoning + content. Tool Results: what the framework returns after execution. They are the basis for the next step and let the Agent learn from outcomes.",
      "System prompt + tool definitions form the static prefix. User messages + assistant messages + tool results form the dynamic message history, which grows with every interaction."
     ],
     "key": "Agent context = static prefix + trajectory.",
     "active": [
      "ctx",
      "e1",
      "e6",
      "traj"
     ],
     "badges": {
      "ctx": "static prefix",
      "traj": "dynamic history"
     },
     "problem": "What exactly does the model see on each call of that loop?"
    },
    {
     "title": "Experiment 1-1: context ablation",
     "short": "Ablation",
     "tag": "PITFALL",
     "body": [
      "An ablation study removes one component at a time. Five groups were run: a full baseline, then one group each without tool definitions, tool results, reasoning, or history. The system prompt was not tested.",
      "No tool definitions: the Agent cannot call tools, yet it doesn't go silent. It returns a neat, confident answer with numbers from parametric memory, formatted as if they came from tools. No tool results: a blind loop that retries until the iteration budget runs out. No reasoning: inconsistent decisions, though it costs almost nothing when the reasoning can be reconstructed from the tool results. No history: repeated operations and repeated mistakes.",
      "The components are not equal. What matters is whether the information can be rebuilt from somewhere else, and that must be measured on each new model, not assumed."
     ],
     "key": "“Produced an answer” is not “completed the task.” A missing context component usually yields an answer that looks flawless, not an error.",
     "changes": [
      {
       "t": "-",
       "text": "Tool results removed → blind loop"
      }
     ],
     "down": [
      "e5"
     ],
     "active": [
      "ctx"
     ],
     "badges": {
      "ctx": "−1 component",
      "traj": "retries…"
     },
     "problem": "What happens when one part of the context is missing?"
    },
    {
     "title": "Agent vs. Environment, Model vs. Harness",
     "short": "Boundary",
     "tag": "TECHNIQUE",
     "body": [
      "Look at it on two levels. Outside, Agent and Environment form a closed loop: the Environment returns an observation, the Agent picks an action, and the action changes the Environment's state. The Environment includes file systems, databases, web pages, users, other Agents, and simulated or physical worlds.",
      "Inside, the Model makes policy decisions. The Harness is the runtime and governance layer that builds context, exposes tools, maintains the loop and state, and applies permissions, verification and correction. A Harness can create, isolate or proxy an environment, but it never contains the Environment's state or transition rules.",
      "One function can span several components. In RAG, the retrieval logic is the tool layer, the selected results injected into the prompt are the context layer, and the vector database and source documents are the Environment, even when they are deployed locally."
     ],
     "key": "LLM = Model; Context + Tools = the minimum Harness. Production systems add constraints, verification and correction inside that same boundary.",
     "changes": [
      {
       "t": "~",
       "text": "Boundary drawn: Model + Harness inside, Environment outside"
      }
     ],
     "active": [
      "env",
      "harness",
      "e4",
      "e5",
      "e6"
     ],
     "badges": {
      "harness": "runtime + governance",
      "env": "state & rules"
     },
     "problem": "Where does the Agent end and the world begin, and who enforces the rules?"
    },
    {
     "title": "LLM as engine; the Harness as reins",
     "short": "Harness",
     "tag": "SOLUTION",
     "body": [
      "The LLM infers real intent (what users say is often not what they want), breaks vague tasks into steps, and keeps deciding what to do next. Its internal reasoning (planning before acting) draws on patterns learned in pre-training. So unlike classic RL agents, it does not explore by blind trial and error.",
      "“Model as Agent” means post-training, especially RL, internalizes the tool-calling decision policy. Execution, permission checks and result delivery still happen in an external runtime. A harness is the reins on a horse: it does not limit the horse's speed, it directs it. The stronger the model, the more the Harness matters, because wrong decisions cost more.",
      "The Bitter Lesson suggests hand-built scaffolding loses to general methods over time. The book separates capability compensation, which may shrink as models improve, from runtime governance (execution, authorization, isolation, auditing), which is not merely a temporary patch for weak models. Understanding a payment does not give a model permission to make it."
     ],
     "key": "The Harness provides explicit, inspectable, enforceable deterministic boundaries: unauthorized payments are rejected, over-budget calls blocked, and tool arguments validated by programs, not by the model's probabilistic good behavior.",
     "active": [
      "llm",
      "harness",
      "e2"
     ],
     "badges": {
      "llm": "powerful horse",
      "harness": "reins"
     },
     "problem": "A strong model can still make costly wrong moves, such as an unauthorized payment."
    },
    {
     "title": "Reshape the spaces, not the model",
     "short": "Spaces",
     "tag": "SOLUTION",
     "body": [
      "The observation space turns the Environment into context the model can process. The action space turns model decisions into operations. If information never comes in through an observation channel, the model cannot see it. If an operation is outside the action space, the model can only recommend it in words.",
      "With the model held constant, redefining, expanding or restructuring these spaces (that is, adjusting context and tools) is a key way to improve an Agent. Many problems that seem to need a smarter model are really interface problems. More is not automatically better, though: redundant information and look-alike tools make selection harder. Find the bottleneck first.",
      "Manus merged three tracks that had been separate (Deep Research, Coding, Computer Use). Its virtual browser widened observation, and its file system plus code and command execution widened action. OpenClaw pushed further: tasks come in over 20+ messaging channels (WhatsApp, Telegram, Slack…), and a local Gateway connects Google Drive, Notion and local files.",
      "The book compares five Agent products along the three dimensions. Coding Agents (Cursor): codebase + terminal; read/write/run; incremental develop → test → fix. Search Agents (Deep Research): web + papers; search and read; iterative deepening. Computer-control Agents (Browser Use): screen + browser; click/type/screenshot; observe → act → verify. Phone assistants (Doubao): phone screen + apps; tap/swipe/open apps; intent → app control. Personal task Agents (Pine AI): account data + bills; calls, emails, forms; gather info → multi-step execution. All share an **open-ended action space** (arbitrary language and code, not fixed buttons), **internal reasoning** (plan before acting) and **continuous interaction** (adjust to environmental feedback)."
     ],
     "key": "Product evolution often consists of expanding observation and action spaces, not of swapping in a stronger model.",
     "active": [
      "e4",
      "e5",
      "ctx",
      "tools",
      "env"
     ],
     "badges": {
      "ctx": "observation space",
      "tools": "action space"
     },
     "code": "Product            Working context      Action interfaces\nCursor (coding)    codebase, terminal   search, edit, run\nDeep Research      web, papers, files   search, read, write\nBrowser Use        screen, browser      click, type, shoot\nDoubao (phone)     phone screen, apps   tap, swipe, open\nPine AI (tasks)    accounts, bills      call, email, forms",
     "problem": "The Agent is stuck. Is a smarter model the fix?"
    },
    {
     "title": "Five tool types and a design rule",
     "short": "Tool types",
     "tag": "TECHNIQUE",
     "body": [
      "Tools are sorted by the direction of interaction. Perception: search, file reads, APIs, databases. Execution: code, file operations, commands, external APIs. Collaboration: sub-agents, human confirmation, multi-agent coordination. Event Trigger: an incoming email, a schedule or a webhook wakes the Agent. The Agent never calls these, but they still count. User Communication: text, voice or email updates to the user.",
      "Start with the narrowest capability the task needs. A calculator is enough for arithmetic. Once the task becomes spreadsheets, cleaning, statistics and charts, a constrained Python interpreter combines better than an ever-growing set of special tools. It must run in a sandbox: network off by default, only the authorized working directory, and limits on time, CPU, memory and output.",
      "High-risk or tightly governed operations (payments, data deletion, sending email, production deploys) still get dedicated tools with explicit parameters, restricted permissions, audit trails, and previews or human confirmation."
     ],
     "key": "Use general-purpose capabilities for composition and exploration; use specialized tools to constrain high-risk operations and enforce business rules.",
     "active": [
      "tools",
      "e4"
     ],
     "badges": {
      "tools": "perceive · execute · collaborate · trigger · communicate"
     },
     "problem": "Which tools should the Agent get, and how general should they be?"
    },
    {
     "title": "Three ways an Agent learns",
     "short": "Learning",
     "tag": "TECHNIQUE",
     "body": [
      "Contextual adaptation (inference time, milliseconds): once examples, state and retrieval results enter the context, behavior adjusts right away, for example learning a format from 3 examples. It is fast and cheap but temporary, and it is limited by the context window.",
      "Externalized learning (runtime): facts go into knowledge documents, language-expressible strategies go into Prompts or Skills, and deterministic procedures go into programs and Harnesses, for example freezing a workflow into a tool. These artifacts persist, can be audited and revised, and are read back through context or tools.",
      "Post-training (training time, weeks): weights change to capture high-dimensional abilities that rules cannot express, such as medical-image understanding, style, or implicit policies like when to call a tool. It generalizes broadly but is costly and slow to update."
     ],
     "key": "The three paths are coordinated, not exclusive: context for immediate adaptation, external artifacts for controlled accumulation, parameters for what can't be written down.",
     "changes": [
      {
       "t": "+",
       "text": "External artifacts loaded into context"
      }
     ],
     "active": [
      "kb",
      "e7",
      "ctx",
      "llm"
     ],
     "badges": {
      "llm": "weights: slow",
      "ctx": "in-context: instant",
      "kb": "persistent"
     },
     "problem": "An Agent that cannot learn repeats the same mistakes."
    },
    {
     "title": "Kimi K3 and GPT-5.6: Model as Agent",
     "short": "Native",
     "tag": "EXAMPLE",
     "body": [
      "Experiment 1-2: Kimi K3 is a MoE model with about 2.8 trillion parameters, a 1M-token context, native vision and an always-on thinking mode. RL taught it when and how to call tools. It sustains 200–300 consecutive tool calls coherently, where most models degrade after a few dozen. web_search and code_runner still run server-side through the Formula engine, and the client still drives the ReAct while-loop.",
      "Experiment 1-3: GPT-5.6 with the Responses API's built-in web search and code interpreter closes the search → read → analyze loop on the server. An example is finding the closest pair of the 10 ASEAN capitals by searching coordinates and then computing great-circle distances in Python. Freeform tool calling (type: \"custom\") sends raw code or SQL instead of JSON. Intent clarification asks “which data source, which indicators?” before starting."
     ],
     "key": "RL gives the model the decision policy, not the tools. The orchestration loop does not disappear: it moves from client to server, while the decision-making moves into the model.",
     "active": [
      "llm",
      "harness"
     ],
     "badges": {
      "llm": "decision policy (RL)",
      "harness": "server-side loop",
      "tools": "still external"
     },
     "problem": "If RL teaches the model when to call tools, is the Harness still needed?"
    },
    {
     "title": "Recap: the Agent's anatomy",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "An Agent is an LLM (decides) + Context (what it can see) + Tools (what it can do), wrapped by a Harness and interacting with an external Environment through observations and actions.",
      "Adjusting context and tools is a major lever when the model is fixed. Context = static prefix + growing trajectory, and the ReAct loop keeps appending to that trajectory. Models can internalize when to call tools, but execution and governance stay outside the weights."
     ],
     "key": "The Agent can only decide based on what it sees, and can only do what its action interfaces allow.",
     "active": [
      "llm",
      "ctx",
      "tools",
      "harness",
      "env",
      "traj",
      "kb"
     ],
     "pst": [
      [
       "A model alone can only talk",
       "LLM + Context + Tools"
      ],
      [
       "A decision must become an action",
       "Tool calling in four steps"
      ],
      [
       "Multi-step tasks need many calls",
       "ReAct loop over a growing trajectory"
      ],
      [
       "What does the model actually see?",
       "Static prefix + trajectory (five parts)"
      ],
      [
       "A missing part still looks “fine”",
       "Ablate and measure each component"
      ],
      [
       "Costly wrong moves",
       "Harness: deterministic, enforceable limits"
      ],
      [
       "Agent stuck",
       "Find the bottleneck, then reshape the spaces"
      ],
      [
       "Which tools, how general?",
       "General tools to compose, dedicated tools for risk"
      ],
      [
       "Same mistakes again",
       "Learn via context, artifacts or weights"
      ]
     ]
    }
   ],
   "pst": true
  },
  {
   "id": "1.2",
   "title": "Harness Engineering",
   "subtitle": "Between a working demo and a reliable product lies the Harness: constrain, verify, correct.",
   "minutes": 24,
   "level": "Intermediate",
   "pages": "31-44",
   "stats": [
    {
     "icon": "shield",
     "label": "HARNESS ELEMENTS",
     "value": "5"
    },
    {
     "icon": "trending-up",
     "label": "TERMINAL BENCH",
     "value": "52.8→66.5%"
    },
    {
     "icon": "layers",
     "label": "GUARDRAIL LAYERS",
     "value": "3"
    }
   ],
   "learn": [
    "Expand Agent = Model + Harness into its five elements",
    "Trace the paradigm shift from Prompt to Context, Harness, Loop and Graph Engineering",
    "Apply the three Anthropic principles and choose a model on real tasks",
    "Choose between workflow and autonomous orchestration, or mix them",
    "Place guardrails at the context, execution and data layers, with human-in-the-loop fallbacks"
   ],
   "diagram": {
    "groups": [
     {
      "id": "gH",
      "label": "AGENT = MODEL + HARNESS",
      "x": 90,
      "y": 50,
      "w": 680,
      "h": 460
     }
    ],
    "nodes": [
     {
      "id": "model",
      "label": "Model",
      "sub": "reason & decide",
      "icon": "brain",
      "kind": "llm",
      "x": 430,
      "y": 280
     },
     {
      "id": "ctxm",
      "label": "Context\nmgmt",
      "sub": "information sufficiency",
      "icon": "file-text",
      "kind": "context",
      "x": 180,
      "y": 280
     },
     {
      "id": "tools",
      "label": "Tool\ninterfaces",
      "sub": "clear interfaces",
      "icon": "wrench",
      "kind": "tool",
      "x": 680,
      "y": 280
     },
     {
      "id": "env",
      "label": "Environment",
      "sub": "DBs · web · users",
      "icon": "globe",
      "kind": "env",
      "x": 880,
      "y": 280
     },
     {
      "id": "constrain",
      "label": "Constrain",
      "sub": "fail-safe defaults",
      "icon": "lock",
      "kind": "warn",
      "x": 680,
      "y": 125,
      "at": 2
     },
     {
      "id": "verify",
      "label": "Verify",
      "sub": "check vs. task",
      "icon": "check",
      "kind": "eval",
      "x": 680,
      "y": 440,
      "at": 2
     },
     {
      "id": "correct",
      "label": "Correct",
      "sub": "retry · rollback",
      "icon": "recycle",
      "kind": "process",
      "x": 430,
      "y": 440,
      "at": 2
     },
     {
      "id": "human",
      "label": "Human",
      "sub": "takes over",
      "icon": "user",
      "kind": "user",
      "shape": "people",
      "x": 880,
      "y": 450,
      "at": 11
     }
    ],
    "edges": [
     {
      "id": "e1",
      "from": "ctxm",
      "to": "model",
      "label": "context"
     },
     {
      "id": "e2",
      "from": "model",
      "to": "tools",
      "label": "actions"
     },
     {
      "id": "e3",
      "from": "tools",
      "to": "env",
      "label": "execute",
      "bend": -70
     },
     {
      "id": "e4",
      "from": "constrain",
      "to": "tools",
      "label": "permit?",
      "at": 2
     },
     {
      "id": "e5",
      "from": "env",
      "to": "verify",
      "label": "new state",
      "at": 2
     },
     {
      "id": "e6",
      "from": "verify",
      "to": "correct",
      "label": "fail",
      "style": "dashed",
      "at": 2
     },
     {
      "id": "e7",
      "from": "correct",
      "to": "ctxm",
      "label": "recover",
      "at": 2
     },
     {
      "id": "e8",
      "from": "verify",
      "to": "human",
      "label": "escalate",
      "style": "dashed",
      "at": 11,
      "bend": 90
     }
    ]
   },
   "steps": [
    {
     "title": "The demo works; the product is fragile",
     "short": "Problem",
     "tag": "PROBLEM",
     "body": [
      "The experiments show the basic mechanism works, and also how fragile it is. Models hallucinate tools or parameters, pick the wrong tool, or fail to recover from errors. Harness Engineering exists to fix exactly these weaknesses.",
      "It is a second, implementation-level view of the same system. The LLM becomes one component (the Model), and all supporting code around it is the Harness. A minimal demo needs only a Model and a Harness that builds context and exposes tools."
     ],
     "key": "Agent = Model + Harness, where Harness = Context management + Tool interfaces + Constraints + Verification + Correction, and Agent ↔ Environment.",
     "active": [
      "model",
      "ctxm",
      "tools",
      "e1",
      "e2",
      "e3"
     ],
     "badges": {
      "model": "one component"
     }
    },
    {
     "title": "The five Harness elements",
     "short": "5 elements",
     "tag": "TECHNIQUE",
     "body": [
      "Context management supplies enough information for each decision (system prompts, knowledge bases, status bars, Sidecar queries). Tool interfaces define how the model acts, with intuitive names, parameter examples and stated limits (MCP tools, code interpreter, search). Constraints define what is allowed, with fail-safe defaults like mobile app permissions. Claude Code, for example, asks before executing tools by default.",
      "Verification checks results against task requirements and checks structured parameters for type, range, source and authorization. Structured formatting does not by itself establish trust. Correction recovers or rolls back, for example by retrying a failed tool call before showing the user an incomplete result.",
      "A refund Agent puts its policy in context, constrains calls with permission and amount rules, verifies the result against database state, and retries or falls back after a timeout. The Harness sits inside the Agent boundary and outside the Model. Sandbox permissions belong to it, but files changed inside the sandbox belong to the Environment."
     ],
     "changes": [
      {
       "t": "+",
       "text": "Constrain"
      },
      {
       "t": "+",
       "text": "Verify"
      },
      {
       "t": "+",
       "text": "Correct"
      }
     ],
     "active": [
      "constrain",
      "verify",
      "correct",
      "e4",
      "e5",
      "e6",
      "e7"
     ],
     "badges": {
      "constrain": "what's allowed",
      "verify": "done right?",
      "correct": "recover"
     },
     "problem": "A Harness that only builds context and exposes tools cannot stop bad calls, catch wrong results or recover."
    },
    {
     "title": "The control loop; Claude Code's real core",
     "short": "Control loop",
     "tag": "EXAMPLE",
     "body": [
      "Context and Tools let the Agent complete tasks. Constrain, Verify and Correct make it do so reliably and safely. Early frameworks focused on the first pair, and production systems have shifted their weight to the second.",
      "In Claude Code, the tools themselves (file read/write, commands, search) are a small part of the code. Most of the Harness is safeguards: process state management, multi-layer context compression, permission classification, circuit breakers that stop retrying after repeated errors, and error recovery that rolls back to the last stable state or hands off to a human."
     ],
     "code": "observation = Environment.observe()\ntrajectory = [observation]\nwhile true:\n  actions = Model(Harness.build_context(trajectory))\n  if len(actions) == 0: break\n  allowed = Harness.constrain(actions)\n  observation = Environment.apply(allowed)\n  if not Harness.verify(Environment):\n    observation = Harness.correct(Environment)\n  trajectory.append(allowed, observation)",
     "key": "The industry is shifting from task completion to reliable task completion. That makes the Harness the core competitive advantage.",
     "active": [
      "e1",
      "e2",
      "e3",
      "e4",
      "e5",
      "e6",
      "e7"
     ],
     "badges": {
      "constrain": "permission classes",
      "correct": "circuit breaker"
     },
     "problem": "Where does a production Harness actually spend its code: on tools, or on safeguards?"
    },
    {
     "title": "Prompt → Context → Harness → Loop → Graph",
     "short": "Paradigms",
     "tag": "TECHNIQUE",
     "body": [
      "Prompt Engineering refined the instructions. Context Engineering managed everything the model sees: instructions, tool definitions, history, external knowledge. Harness Engineering widened the view to the system the model runs in: constraints, verification, feedback loops, recovery. Loop Engineering covers sustained operation across runs: who finds the next work, when to verify, and when the task is truly done. Graph Engineering (named in July 2026) organizes Agent loops, deterministic programs and human approvals into an explicit execution graph with checkpointed state.",
      "These are nested layers, not replacements. Each one is a subset of the next, and a single Agent loop is one node in the graph.",
      "Evidence: on Terminal Bench 2.0, LangChain's Coding Agent went from 52.8% to 66.5%, jumping from outside the top 30 to the top 5, without changing the model. Only the Harness changed: self-checking results, detecting repetitive loops, and refining the reasoning strategy."
     ],
     "key": "As model capability converges, competitive advantage shifts to the engineering outside the model.",
     "stats": [
      null,
      "66.5%",
      null
     ],
     "active": [
      "ctxm",
      "tools",
      "constrain",
      "verify",
      "correct"
     ],
     "badges": {
      "verify": "self-check",
      "correct": "loop detection"
     },
     "problem": "If model capability converges, where can an Agent still gain ground without changing the model?"
    },
    {
     "title": "Three principles for effective Agents",
     "short": "Principles",
     "tag": "TECHNIQUE",
     "body": [
      "Keep it simple. Start with the simplest solution and add complexity only when needed. Prefer direct API calls to heavy frameworks, and clear code to clever abstraction, because every extra layer is a new blind spot when debugging.",
      "Keep it transparent. Show planning steps, execution logs and decision trajectories. This is a precondition for user trust, not just a debugging convenience.",
      "Design a good ACI (Agent-Computer Interface) from the Agent's point of view, and make misuse impossible: poka-yoke (mistake-proofing) from the Toyota Production System. Think of the SIM card's notched corner, or a microwave that won't heat with the door open. A vague interface is the only channel between model and tool, so its flaws get amplified into systemic errors."
     ],
     "active": [
      "tools",
      "e2"
     ],
     "badges": {
      "tools": "poka-yoke"
     },
     "problem": "Extra layers become debugging blind spots, and a vague tool interface amplifies into systemic errors."
    },
    {
     "title": "Choosing a model",
     "short": "Model choice",
     "tag": "TECHNIQUE",
     "body": [
      "Closed-source models (OpenAI GPT/o series, Anthropic Claude) generally lead in capability but cost more and are bound by vendor API policies. Open-source models lag by no more than about six months, cost far less, and allow private deployment and fine-tuning. DeepSeek, Kimi and GLM are strong Chinese options. Tool-calling ability varies widely, so evaluate on your own tasks, not on leaderboards alone.",
      "Check policy boundaries too. A model may be able to do a task that its hosting product won't allow (cybersecurity, distillation, private data), and the outcome can differ between chat, Coding Agent and API. Keep a human handoff or another compliant model as a fallback.",
      "Most Agents need a reasoning model. The exceptions are single simple steps or fixed-position GUI clicks. Output speed matters: in a 20-round task, 2 s slower per round adds 40 s. Multimodality is a hard requirement when inputs include images, audio or video."
     ],
     "active": [
      "model"
     ],
     "badges": {
      "model": "test on your tasks"
     },
     "problem": "Leaderboards alone don't show tool-calling ability on your tasks, and a hosting policy can refuse work the model could do."
    },
    {
     "title": "Over-structure: start simple instead",
     "short": "Start simple",
     "tag": "PITFALL",
     "body": [
      "Start with a single LLM call. If better prompts and examples solve it, stop there. Use a workflow for tasks that decompose into fixed subtasks, and an autonomous Agent only when you need dynamic decisions. Agents trade latency and cost for performance.",
      "Counterexample: asked to extract personal memories from a million chat messages, some models sketch a pipeline of segmentation, extraction, evidence-verification, identity-resolution, curation and merge-review Agents, plus a fact graph, a coverage ledger and immutable versions. Each part makes sense, but together they are inefficient and unreliable. A fixed topology adds a node for every new exception and hard-codes semantic judgments the model could make itself.",
      "Manus: “Less structure, more intelligence.” Give a capable Agent a clear goal, context and composable tools, and describe in natural language how a person would verify evidence. Hard-code only the boundaries that must always hold, such as permissions, never overwriting source material, and atomic publication."
     ],
     "key": "Good structure doesn't rehearse the Agent's thinking. It guards the boundaries and returns the decision space inside them to the model.",
     "active": [
      "model",
      "constrain"
     ],
     "dim": [
      "verify",
      "correct"
     ],
     "badges": {
      "constrain": "only hard boundaries"
     },
     "problem": "A fixed topology adds a node for every exception and hard-codes judgments the model could make itself."
    },
    {
     "title": "Workflow: deterministic orchestration",
     "short": "Workflow",
     "tag": "TECHNIQUE",
     "body": [
      "A workflow runs LLMs and tools along predefined code paths, and the LLM works only inside nodes. Flight booking: (1) verify identity, (2) search flights, (3) pay, (4) confirm booking. The code guarantees there is never a booking before payment. Prompt injection or a model error can at most affect the current node, so the attack surface is confined to it. The weakness is inflexibility: a mid-payment change or a cancelled flight can only take a preset branch or go to a human.",
      "Text-to-image: an LLM rewrites “programmers at work after AGI is achieved” into Stable Diffusion-style tags, then calls the image model. Code that patches a tool's shortcoming like this is an adapter layer. With native image models (Nano Banana 2, GPT-Image 2), the rewriting step disappears. Experiment 1-4 compares both routes on concrete and broad requests."
     ],
     "key": "Harness parts that patch capability gaps get internalized as models improve: “think step by step” went into reasoning models, JSON repair into structured output and native tool calling, prompt rewriting into native multimodality.",
     "active": [
      "ctxm",
      "model",
      "tools",
      "e1",
      "e2"
     ],
     "badges": {
      "tools": "fixed order",
      "model": "inside nodes only"
     },
     "problem": "Some steps must never happen out of order, such as a booking before payment."
    },
    {
     "title": "Autonomous Agents, mixing, frameworks",
     "short": "Autonomous",
     "tag": "TECHNIQUE",
     "body": [
      "An autonomous Agent decides its path at runtime from environmental feedback. Asked to “book me a flight to Shanghai next Wednesday”, it searches, hits a login, verifies identity, resumes, and asks whether a layover is acceptable. It is an LLM using tools in a loop (ReAct). Exit conditions must be explicit: task complete, final_answer called, no tool call, error limit exceeded, or max rounds reached. It suits open-ended work (SWE-bench, Computer Use, research) but costs more and errors compound, so it needs sandboxes, guardrails, monitoring and human checkpoints.",
      "Mixing: compliance-critical steps run as workflows and flexible parts run autonomously (n8n puts both node types on one canvas). Or the Agent writes the workflow first, generating orchestration code that then executes deterministically.",
      "Frameworks: Codex Harness, Claude Agent SDK, LangChain/LangGraph, n8n, Dify, CrewAI, OpenClaw, DeepSeek Harness, Pi. They change fast. Pick one whose abstraction is thin enough to let you focus on business logic."
     ],
     "active": [
      "model",
      "tools",
      "env",
      "verify",
      "e2",
      "e3",
      "e5"
     ],
     "badges": {
      "model": "plans at runtime",
      "verify": "exit met?"
     },
     "problem": "A fixed workflow can only take a preset branch or go to a human when a flight is cancelled mid-task."
    },
    {
     "title": "Guardrails: three layers of defense",
     "short": "Guardrails",
     "tag": "SOLUTION",
     "body": [
      "Context layer: controls what the model sees. Relevance classifiers catch off-topic requests (asking a coding assistant how tall the Empire State Building is). Safety classifiers catch jailbreaks (the user evading limits) and prompt injection (an attacker acting through external data). Moderation flags harmful content, and rules apply blocklists, length limits and regex. Anthropic's Constitutional Classifiers use rule-driven synthetic training, judge question and answer together (“food flavorings” as code for chemical reagents), and screen in two stages: a near-zero-cost activation probe first, a stronger classifier only for suspicious cases. Ceiling: an Agent cannot reliably tell whether its own context is already compromised.",
      "Execution layer: controls what the model does. Tools are rated low, medium or high risk by reversibility, privilege and financial impact, and the review must happen outside the context (independent process, least privilege, sandbox, human). Output checks such as PII filters live here too. Data layer: controls which data changes are allowed, through row-level security, constraints and trusted access contexts. It holds even if injection succeeds and the generated code skips its permission checks.",
      "This is defense in depth. Also test for false refusals: permitted work must still get done."
     ],
     "active": [
      "constrain",
      "verify",
      "ctxm",
      "e4"
     ],
     "badges": {
      "ctxm": "context layer",
      "constrain": "execution layer",
      "env": "data layer"
     },
     "problem": "Autonomy compounds errors and lets jailbreaks and prompt injection steer what the Agent sees and does."
    },
    {
     "title": "Human-in-the-loop handoff",
     "short": "Human",
     "tag": "SOLUTION",
     "body": [
      "Human intervention improves real-world performance without hurting the user experience. It matters most early in deployment, when it surfaces failure modes and edge cases and helps build the evaluation cycle. Customer service escalates to a representative. A Coding Agent hands control back to the developer.",
      "There are two triggers. Exceeding failure thresholds: caps on retries and operations, and passing a cap means escalating. High-risk operations: sensitive or irreversible actions such as authorizing a large refund or processing a payment, at least until the team trusts the Agent's reliability."
     ],
     "changes": [
      {
       "t": "+",
       "text": "Escalation path to a human"
      }
     ],
     "active": [
      "human",
      "e8",
      "verify"
     ],
     "badges": {
      "human": "graceful handoff"
     },
     "problem": "Some failures exceed the retry and operation caps, and some high-risk actions need a human until the Agent's reliability is trusted."
    },
    {
     "title": "Recap: five elements map onto the book",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "Context management → Chapter 2 (context engineering) and Chapter 3 (memory and knowledge bases). Tool interfaces and constraints → Chapter 4. Verification and correction → Chapter 5 (Coding Agents). Chapter 6 expands observation and action modalities, Chapters 7–9 cover evaluation and improvement, and Chapter 10 covers collaboration. Security runs across the whole book, organized by the three guardrail layers.",
      "Anthropic's long-running Agents split the work into an Initialization Agent (sets up the environment, writes the task list) and an Execution Agent (makes incremental progress and leaves handover artifacts). This structured Harness addresses running out of context and declaring the task done too early."
     ],
     "key": "Model capability is commoditizing; the Harness's constraints, verification and correction are what make task completion reliable.",
     "active": [
      "model",
      "ctxm",
      "tools",
      "constrain",
      "verify",
      "correct",
      "env",
      "human"
     ],
     "pst": [
      [
       "Demos hallucinate, mis-pick, can't recover",
       "Agent = Model + Harness"
      ],
      [
       "No way to stop, check or undo actions",
       "Constrain, Verify, Correct"
      ],
      [
       "Same model, need better results",
       "Engineer outside the model (Harness, Loop)"
      ],
      [
       "Layers and vague tools amplify errors",
       "Simple, transparent, poka-yoke ACI"
      ],
      [
       "Leaderboards alone can't pick the model",
       "Evaluate on your own tasks; keep fallbacks"
      ],
      [
       "Over-built pipelines",
       "Start simple; hard-code only boundaries"
      ],
      [
       "Steps that must stay in order",
       "Workflow: deterministic orchestration"
      ],
      [
       "Open-ended, changing tasks",
       "Autonomous Agent loop with exit conditions"
      ],
      [
       "Injection, jailbreaks, risky actions",
       "Guardrails: context, execution, data"
      ],
      [
       "Beyond caps or too risky",
       "Human-in-the-loop handoff"
      ]
     ]
    }
   ],
   "pst": true
  },
  {
   "id": "1.3",
   "title": "Design Patterns Across the Book",
   "subtitle": "Five named patterns that recur in nearly every later chapter.",
   "minutes": 9,
   "level": "Intermediate",
   "pages": "44-45",
   "stats": [
    {
     "icon": "puzzle",
     "label": "PATTERNS",
     "value": "5"
    },
    {
     "icon": "book-open",
     "label": "USED IN",
     "value": "Ch 2–10"
    }
   ],
   "learn": [
    "Explain why the reviewer must work in a separate context from the proposer",
    "Use progressive disclosure to save context budget and improve selection",
    "Know why append-only state is cacheable, replayable and auditable",
    "Validate every change on a boundary set and a retention set, kept minimal and reversible"
   ],
   "diagram": {
    "groups": [
     {
      "id": "gR",
      "label": "SEPARATE CONTEXT",
      "x": 755,
      "y": 85,
      "w": 170,
      "h": 135,
      "at": 4
     }
    ],
    "nodes": [
     {
      "id": "catalog",
      "label": "Catalogue",
      "sub": "details on demand",
      "icon": "folder",
      "kind": "data",
      "shape": "cyl",
      "x": 150,
      "y": 150,
      "at": 3
     },
     {
      "id": "proposer",
      "label": "Proposer",
      "sub": "creates artifact",
      "icon": "bot",
      "kind": "llm",
      "x": 380,
      "y": 150
     },
     {
      "id": "diff",
      "label": "Minimal diff",
      "sub": "reversible",
      "icon": "git-branch",
      "kind": "process",
      "shape": "doc",
      "x": 610,
      "y": 150
     },
     {
      "id": "reviewer",
      "label": "Reviewer",
      "sub": "judges artifact",
      "icon": "eye",
      "kind": "eval",
      "x": 840,
      "y": 150,
      "at": 4
     },
     {
      "id": "bset",
      "label": "Boundary set",
      "sub": "should change",
      "icon": "target",
      "kind": "eval",
      "x": 840,
      "y": 400,
      "at": 5
     },
     {
      "id": "rset",
      "label": "Retention set",
      "sub": "must not change",
      "icon": "shield",
      "kind": "eval",
      "x": 610,
      "y": 400,
      "at": 5
     },
     {
      "id": "log",
      "label": "Append-only\nlog",
      "sub": "never edited",
      "icon": "archive",
      "kind": "memory",
      "shape": "cyl",
      "x": 380,
      "y": 400,
      "at": 5
     }
    ],
    "edges": [
     {
      "id": "e1",
      "from": "proposer",
      "to": "diff",
      "label": "propose"
     },
     {
      "id": "e2",
      "from": "diff",
      "to": "reviewer",
      "label": "artifact",
      "at": 4
     },
     {
      "id": "e3",
      "from": "catalog",
      "to": "proposer",
      "label": "load",
      "at": 3
     },
     {
      "id": "e4",
      "from": "log",
      "to": "proposer",
      "label": "history",
      "style": "dashed",
      "at": 6
     },
     {
      "id": "e5",
      "from": "reviewer",
      "to": "bset",
      "label": "test",
      "at": 5
     },
     {
      "id": "e6",
      "from": "bset",
      "to": "rset",
      "label": "and",
      "at": 5
     },
     {
      "id": "e7",
      "from": "rset",
      "to": "log",
      "label": "append",
      "at": 5
     }
    ]
   },
   "steps": [
    {
     "title": "Every change to an Agent can go wrong",
     "short": "Problem",
     "tag": "PROBLEM",
     "body": [
      "Later chapters keep changing an Agent system: knowledge updates, tool calls, code patches, prompt and program updates. The same few risks come up across these chapters, and so do the patterns the book uses to answer them.",
      "The model reviews its own work and misses its blind spots. Everything is put into context at once, wasting budget and hurting selection. An edit early in the prefix invalidates the cache. A fix tested only on what it targeted is overfitting mistaken for progress. A wholesale rewrite breaks something and nobody can trace which change caused it."
     ],
     "key": "The same problems recur, so the patterns that answer them are named once and reused.",
     "active": [
      "proposer",
      "diff",
      "e1"
     ]
    },
    {
     "title": "A shared vocabulary of patterns",
     "short": "Intro",
     "tag": "TECHNIQUE",
     "body": [
      "Later chapters keep reusing the same group of design patterns, so the book names and defines them once here: Proposer-Reviewer, Progressive Disclosure, Append-only, Boundary Set + Retention Set, and Minimal Diff + Reversible.",
      "Together they describe how a change moves through an Agent system: proposed with only the context it needs, reviewed independently, tested on the right samples, recorded without rewriting history, and kept small enough to revert."
     ],
     "active": [
      "proposer",
      "diff",
      "e1"
     ],
     "badges": {
      "proposer": "drafts a change"
     },
     "problem": "The same problems recur across later chapters, so each needs one named, reusable answer."
    },
    {
     "title": "Progressive Disclosure",
     "short": "Disclosure",
     "tag": "TECHNIQUE",
     "body": [
      "Don't put everything into context at once. Offer a searchable catalogue first and load the details on demand. This improves two things at once: the context budget and selection accuracy.",
      "Agent Skills (Chapter 2) are the archetype: the metadata stays resident and the body loads on demand. Variants include layered retrieval (Chapter 3), proactive tool discovery and paginated truncation (Chapter 4), and Agent discovery (Chapter 10)."
     ],
     "active": [
      "catalog",
      "e3",
      "proposer"
     ],
     "badges": {
      "catalog": "metadata resident",
      "proposer": "body on demand"
     },
     "problem": "Loading everything into context at once wastes the budget and makes the right item harder to select."
    },
    {
     "title": "Proposer-Reviewer",
     "short": "Reviewer",
     "tag": "TECHNIQUE",
     "body": [
      "Creator and reviewer work in separate contexts. The reviewer judges the artifact itself (the rendered result, test output, or structured call arguments), not the creator's reasoning.",
      "The premise is that self-review is unreliable. A model may struggle to see its own blind spots or to detect that its context has been compromised by prompt injection. It appears in Chapter 3 (knowledge updates), Chapter 4 (pre-approval and post-validation of tool calls, with the Sidecar as a read-only variant), Chapter 5 (the PPT, video and log experiments), Chapter 7 (UI evaluation), Chapter 9 (reviewing update proposals) and Chapter 10 (why an Agent must not review itself)."
     ],
     "key": "Review the artifact, not the reasoning, and never in the creator's own context.",
     "changes": [
      {
       "t": "+",
       "text": "Reviewer in an isolated context"
      }
     ],
     "active": [
      "reviewer",
      "e2",
      "diff"
     ],
     "badges": {
      "reviewer": "sees output only"
     },
     "problem": "A model may struggle to see its own blind spots or notice that its context was compromised."
    },
    {
     "title": "Boundary Set + Retention Set",
     "short": "Two sets",
     "tag": "TECHNIQUE",
     "body": [
      "Validate every change on two sets: the samples it is supposed to change (boundary set) and the samples it must not affect (retention set).",
      "If you test only the boundary set, you mistake overfitting for progress. If you test only the retention set, you mistake an ineffective change for a safe one. The pair underpins Chapter 7's regression tasks, Chapter 8's training/evaluation isolation, and Chapter 9's validation of update proposals."
     ],
     "key": "A change is good only if it fixes what it targeted and breaks nothing it shouldn't touch.",
     "active": [
      "bset",
      "rset",
      "e5",
      "e6",
      "e7"
     ],
     "badges": {
      "bset": "fixed?",
      "rset": "unchanged?"
     },
     "problem": "Testing only what a change targets mistakes overfitting for progress; testing only the rest hides ineffective changes."
    },
    {
     "title": "Append-only",
     "short": "Append-only",
     "tag": "TECHNIQUE",
     "body": [
      "State evolves by appending, and nothing already written is revised in place. This buys cacheability, replayability and auditability.",
      "Chapter 2 shows the KV-cache benefit of a stable prefix: a change earlier in the prefix invalidates more of the cache. Chapter 3's event-based memory, and Chapter 4's practice of appending newly discovered tool schemas to the trajectory instead of inserting them into the prefix, follow the same rule. The ReAct trajectory itself is an append-only log."
     ],
     "key": "Edits early in the prefix invalidate everything after them; appends keep the cache warm.",
     "active": [
      "log",
      "e4"
     ],
     "badges": {
      "log": "cache · replay · audit"
     },
     "problem": "Revising state in place breaks the KV cache, and loses the ability to replay and audit what happened."
    },
    {
     "title": "Minimal Diff, Reversible",
     "short": "Minimal diff",
     "tag": "SOLUTION",
     "body": [
      "Keep each change as small as possible, with its provenance attached, and independently revertible instead of rewritten wholesale. That makes attribution possible: when something breaks, it can be traced to one specific change.",
      "Examples: Chapter 3's knowledge updates, Chapter 5's code patches, Chapter 9's prompt and program updates. The three update paths from 1.1 (in-context adaptation, external-artifact updates, parameter updates) are ordered from most to least reversible."
     ],
     "active": [
      "diff",
      "e1",
      "log"
     ],
     "badges": {
      "diff": "small · traceable",
      "log": "revert one entry"
     },
     "problem": "When a large rewrite breaks something, nobody can tell which part of it caused the failure."
    },
    {
     "title": "Recap: the five patterns",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "Proposer-Reviewer: separate contexts, judge the artifact. Progressive Disclosure: catalogue first, details on demand. Append-only: never rewrite, for cache, replay and audit. Boundary + Retention sets: test what should change and what must not. Minimal Diff, Reversible: small, attributed, revertible changes.",
      "Look for these names in later chapters. They are the reusable building blocks behind memory updates, tool approval, evaluation, training and self-improvement."
     ],
     "active": [
      "catalog",
      "proposer",
      "diff",
      "reviewer",
      "bset",
      "rset",
      "log"
     ],
     "pst": [
      [
       "Self-review misses blind spots",
       "Proposer-Reviewer in separate contexts"
      ],
      [
       "Everything loaded at once",
       "Progressive Disclosure: catalogue first"
      ],
      [
       "Overfitting looks like progress",
       "Boundary set + Retention set"
      ],
      [
       "In-place edits break cache and audit",
       "Append-only state"
      ],
      [
       "Breakage can't be attributed",
       "Minimal Diff, Reversible"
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
    "q": "In the formula Agent = LLM + Context + Tools, where does the vector database used for RAG belong?",
    "options": [
     "In the context layer",
     "In the Environment",
     "Inside the LLM weights",
     "In the tool layer"
    ],
    "answer": 1,
    "why": "The vector database, index and source documents are part of the external Environment, even when deployed locally. Retrieval logic is the tool layer, and injected results are the context layer."
   },
   {
    "q": "With the model held fixed, which approach does the book highlight for making a previously unsolvable task solvable?",
    "options": [
     "Redefining observation and action spaces",
     "Raising sampling temperature for diversity",
     "Stripping the system prompt to save tokens",
     "Adding every available tool to the toolset"
    ],
    "answer": 0,
    "why": "Many problems that look like they need a smarter model are interface problems. Adjusting context and tools (observation and action spaces) can fix them, while adding redundant tools can make selection harder."
   },
   {
    "q": "Which tool type is never called by the Agent itself?",
    "options": [
     "Collaboration tools",
     "Perception tools",
     "Event Trigger tools",
     "User Communication tools"
    ],
    "answer": 2,
    "why": "Event triggers such as an email, a schedule or a webhook arrive as external inputs that start the Agent. The Agent does not call them."
   },
   {
    "q": "In Experiment 1-1, what happened when tool definitions were removed?",
    "options": [
     "It returned an error saying no tools were available",
     "It asked the user to enable its tools first",
     "It stayed silent and gave an empty reply",
     "It gave a confident answer from parametric memory"
    ],
    "answer": 3,
    "why": "Losing the ability to act doesn't mean going silent. The model fabricated a plausible answer laid out like real tool output, which shows that “produced an answer” is not “completed the task.”"
   },
   {
    "q": "What does reinforcement learning internalize in “Model as Agent” models like Kimi K3?",
    "options": [
     "The permission system that approves risky tool calls",
     "The search engine and code sandbox implementations",
     "The tool-calling decision policy (when, which, how)",
     "The client-side orchestration loop and its code"
    ],
    "answer": 2,
    "why": "RL optimizes the decision policy. Tool implementations and execution stay outside the weights, and the orchestration loop moves to the server or stays with the client."
   },
   {
    "q": "Agent context on every LLM call equals:",
    "options": [
     "The latest user message plus the most recent tool results",
     "Static prefix (system prompt + tools) + trajectory",
     "Tool definitions plus the last assistant message",
     "System prompt only, rebuilt fresh on each call"
    ],
    "answer": 1,
    "why": "The static prefix is prepended to the growing dynamic trajectory, and the ReAct loop keeps appending to that trajectory."
   },
   {
    "q": "What drove LangChain's Coding Agent from 52.8% to 66.5% on Terminal Bench 2.0?",
    "options": [
     "Switching to a larger and stronger base model",
     "Upgrading to a model with a much longer context window",
     "Fine-tuning the model on extra coding trajectories",
     "Harness changes like self-checks and loop detection"
    ],
    "answer": 3,
    "why": "The model was unchanged. Only the Harness changed, which shows that competitive advantage is shifting to engineering outside the model."
   },
   {
    "q": "Which is a key security advantage of the workflow pattern?",
    "options": [
     "Injection can affect only the current node, not the path",
     "It spends more tokens, so attacks become too costly",
     "It adapts flexibly to any unexpected event during runtime",
     "It removes the need for any LLM calls at any step"
    ],
    "answer": 0,
    "why": "Because the execution path is deterministic code, the attack surface is confined to a single node. Rules like “no booking before payment” are enforced by code."
   },
   {
    "q": "Why are data-layer guardrails valuable even when context- and execution-layer guardrails exist?",
    "options": [
     "They reduce false refusals in the context layer",
     "They make the model smarter at spotting attacks",
     "They are cheaper to train than model-based guards",
     "They reject unauthorized ops even if upper layers fail"
    ],
    "answer": 3,
    "why": "Row-level security, constraints and trusted access contexts don't depend on the layers above being correct."
   },
   {
    "q": "What is the premise behind the Proposer-Reviewer pattern?",
    "options": [
     "A model can't reliably spot its own blind spots",
     "Adding a review step reliably doubles accuracy",
     "Reviewers should read the creator's full reasoning",
     "Reviewers must always be larger models than creators"
    ],
    "answer": 0,
    "why": "The reviewer works in a separate context and assesses the artifact itself, not the creator's reasoning."
   }
  ],
  "thought": [
   "If you could add only one capability to an Agent system (a stronger model, richer context, or more tools), which would you choose, and under what conditions would your choice change?",
   "In a ReAct loop, cumulative cache reads grow roughly quadratically with the number of rounds. How can this growth be reduced?",
   "Models are becoming more autonomous in tool-calling decisions, yet Harness engineering is becoming more important. How can these trends coexist, and where does the future core value of Agent frameworks lie?",
   "Besides missing tool results, what could push a production Agent into a retry-until-budget-exhausted loop? What detection and termination mechanisms would you design?",
   "Analyze an AI product you use daily along working context, action interfaces and strategy. Is its architecture appropriate, and what would you improve?",
   "For a flight-booking customer service system, would you choose a workflow or an autonomous Agent? Can you mix both in the same system?",
   "A tool is usually low-risk but becomes high-risk with certain parameters (e.g., delete_file on a normal file vs. a system file). How would you design dynamic risk assessment?",
   "In what scenarios would a constrained action space (choosing from predefined options) beat an open-ended one?",
   "Human-in-the-loop requires a graceful handoff, but the user may be offline, slow, or vague. What should the Agent do?",
   "Give an example of an Agent engineering method that implements a lasting principle but may become obsolete as models improve, and explain why."
  ]
 },
 "cheatsheet": [
  {
   "term": "Agent = LLM + Context + Tools",
   "def": "Reasoning engine + working set of information + action interfaces; describes only what is inside the Agent boundary, not the Environment."
  },
  {
   "term": "Agent = Model + Harness",
   "def": "Harness = context management + tool interfaces + constraints + verification + correction; the runtime and governance layer inside the boundary, outside the model."
  },
  {
   "term": "Observation / action spaces",
   "def": "What the model can see and do. With a fixed model, reshaping them is a major lever, but target the bottleneck first."
  },
  {
   "term": "Five tool types",
   "def": "Perception, Execution, Collaboration, Event Trigger (not called by the Agent), User Communication."
  },
  {
   "term": "Tool design rule",
   "def": "General capabilities (sandboxed code interpreter) for composition; dedicated, audited tools for payments, deletion, email, deploys."
  },
  {
   "term": "Context = static prefix + trajectory",
   "def": "System prompt + tool definitions, then user, assistant (reasoning / content / tool_calls) and tool result messages."
  },
  {
   "term": "Ablation lesson",
   "def": "Components aren't equal; missing context usually yields a flawless-looking answer. “Produced an answer” ≠ “completed the task.”"
  },
  {
   "term": "ReAct",
   "def": "Reason → act → observe, repeated, appending to the trajectory until acceptance criteria are met or explicit exit conditions fire."
  },
  {
   "term": "Model as Agent",
   "def": "RL internalizes when and how to call tools; execution, permissions and the loop remain outside the weights (on the client or server)."
  },
  {
   "term": "Three learning paths",
   "def": "In-context (instant, temporary), external artifacts (persistent, auditable), post-training (permanent, slow); ordered from most to least reversible."
  },
  {
   "term": "Simple → workflow → autonomous",
   "def": "Escalate only when needed; “less structure, more intelligence”; hard-code only boundaries that must always hold."
  },
  {
   "term": "Guardrail layers",
   "def": "Context (what the model sees), execution (what it does, risk-rated, reviewed outside context), data (what changes are allowed); plus human-in-the-loop."
  }
 ]
});
