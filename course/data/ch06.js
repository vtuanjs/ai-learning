COURSE.register({
 "num": 6,
 "title": "Interaction",
 "fullTitle": "Interaction: Expanding the Observation and Action Spaces",
 "lessons": [
  {
   "id": "6.1",
   "title": "Two Axes: Modality and Timing",
   "subtitle": "The world does not wait its turn. Chapters 2-5 grew what the Agent sees and does; this chapter changes its form and rhythm.",
   "minutes": 8,
   "level": "Beginner",
   "pages": "197-198, 230-231",
   "stats": [
    {
     "icon": "layers",
     "label": "EXPANSION DIRECTIONS",
     "value": "3"
    },
    {
     "icon": "timer",
     "label": "FASTEST SCALE",
     "value": "ms"
    },
    {
     "icon": "map",
     "label": "SCENARIOS",
     "value": "4"
    }
   ],
   "learn": [
    "Why turn-taking is an interface convention, not a property of the environment",
    "How modality and timing extend the observation and action spaces beyond content",
    "The four interaction scenarios of this chapter and their timescales",
    "The shared control skeleton and primitives that recur at every scale"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "obs",
      "label": "Observation\nspace",
      "sub": "what the Agent sees",
      "icon": "eye",
      "kind": "context",
      "x": 200,
      "y": 140,
      "at": 3
     },
     {
      "id": "agent",
      "label": "Agent",
      "sub": "fixed model",
      "icon": "bot",
      "kind": "llm",
      "x": 500,
      "y": 140
     },
     {
      "id": "act",
      "label": "Action\nspace",
      "sub": "what it can do",
      "icon": "zap",
      "kind": "tool",
      "x": 800,
      "y": 140,
      "at": 3
     },
     {
      "id": "content",
      "label": "Content",
      "sub": "Chapters 2-5",
      "icon": "file-text",
      "kind": "data",
      "x": 200,
      "y": 300,
      "at": 4
     },
     {
      "id": "modality",
      "label": "Modality",
      "sub": "voice · screen · torque",
      "icon": "mic",
      "kind": "process",
      "x": 500,
      "y": 300,
      "at": 5
     },
     {
      "id": "timing",
      "label": "Timing",
      "sub": "push · interrupt",
      "icon": "clock",
      "kind": "warn",
      "x": 800,
      "y": 300,
      "at": 2
     },
     {
      "id": "async",
      "label": "Async",
      "sub": "seconds - days",
      "icon": "bell",
      "kind": "env",
      "x": 170,
      "y": 455,
      "w": 130,
      "h": 70,
      "at": 7
     },
     {
      "id": "voice",
      "label": "Voice",
      "sub": "10 ms - 1 s",
      "icon": "volume-2",
      "kind": "env",
      "x": 390,
      "y": 455,
      "w": 130,
      "h": 70,
      "at": 7
     },
     {
      "id": "cu",
      "label": "Computer Use",
      "sub": "sub-second - seconds",
      "icon": "monitor",
      "kind": "env",
      "x": 610,
      "y": 455,
      "w": 130,
      "h": 70,
      "at": 8
     },
     {
      "id": "robot",
      "label": "Robotics",
      "sub": "milliseconds",
      "icon": "cpu",
      "kind": "env",
      "x": 830,
      "y": 455,
      "w": 130,
      "h": 70,
      "at": 8
     }
    ],
    "edges": [
     {
      "id": "e1",
      "from": "obs",
      "to": "agent",
      "label": "observe",
      "at": 3
     },
     {
      "id": "e2",
      "from": "agent",
      "to": "act",
      "label": "act",
      "at": 3
     },
     {
      "id": "e3",
      "from": "content",
      "to": "modality",
      "style": "dashed",
      "at": 5
     },
     {
      "id": "e4",
      "from": "modality",
      "to": "timing",
      "style": "dashed",
      "at": 6
     },
     {
      "id": "e5",
      "from": "timing",
      "to": "robot",
      "style": "dashed",
      "at": 8
     }
    ],
    "groups": [
     {
      "id": "g1",
      "label": "THIS CHAPTER",
      "x": 400,
      "y": 245,
      "w": 520,
      "h": 115,
      "at": 6
     }
    ]
   },
   "steps": [
    {
     "title": "The hidden premise: taking turns",
     "short": "Problem",
     "tag": "PROBLEM",
     "body": [
      "All of those expansions shared one unwritten premise: the Agent and the world take turns speaking. The user finishes a sentence, the Agent thinks, calls a few tools, and replies — and while it is thinking, the world is assumed to stand still.",
      "The premise is so natural that it is rarely written down as an assumption at all. This chapter removes exactly that premise."
     ],
     "key": "Turn-based interaction quietly assumes the world freezes while the Agent thinks.",
     "active": [
      "agent"
     ],
     "badges": {
      "agent": "world frozen?"
     }
    },
    {
     "title": "The real world does not wait its turn",
     "short": "Convention",
     "tag": "PITFALL",
     "body": [
      "Early tool-calling interfaces organized messages into synchronous rounds: question, answer, and tool results had to be supplied before reasoning continued. But the real environment does not wait: mail arrives while the model is thinking, the user cuts in mid-sentence, a page changes between screenshots, a cup is knocked over while the arm reaches for it.",
      "The convention itself is shifting: as of September 2026, GPT-6 Astra offers native asynchronous tool calling and the ability to add user instructions mid-turn. So the chapter covers both native support and compatibility with existing synchronous interfaces."
     ],
     "active": [
      "agent",
      "timing"
     ],
     "badges": {
      "timing": "GPT-6 Astra"
     },
     "problem": "Synchronous rounds assume nothing happens between the question and the answer."
    },
    {
     "title": "Lever: redefine what the Agent sees/does",
     "short": "The lever",
     "tag": "TECHNIQUE",
     "body": [
      "Chapter 1 claimed that when the underlying model is fixed, the most effective system-engineering lever for improving task performance is usually to redefine or expand the Agent's observation space and action space.",
      "Everything so far has been an application of that claim: what the Agent observes flows in, the model decides, and its actions flow out into the world."
     ],
     "key": "With a fixed model, you improve the Agent mainly by changing what it can observe and what it can do.",
     "active": [
      "obs",
      "agent",
      "act",
      "e1",
      "e2"
     ],
     "problem": "If the world won't take turns, what can we change when the model itself is fixed?"
    },
    {
     "title": "Chapters 2-5 expanded the content",
     "short": "Content",
     "tag": "TECHNIQUE",
     "body": [
      "Context engineering decides what goes into the observation; memory and knowledge bases stretch the observation across sessions. On the action side, tools define what the Agent can do, and code generation lets it create new actions of its own.",
      "All of these expanded the CONTENT of the two spaces: more and better information in, more and richer actions out."
     ],
     "changes": [
      {
       "t": "+",
       "text": "Observation content: context, memory, knowledge bases"
      },
      {
       "t": "+",
       "text": "Action content: tools, code generation"
      }
     ],
     "active": [
      "content",
      "obs",
      "act"
     ],
     "badges": {
      "content": "Ch. 2-5"
     },
     "problem": "What have earlier chapters already changed about the two spaces, and what did they leave untouched?"
    },
    {
     "title": "Axis 1 — Modality: the form",
     "short": "Modality",
     "tag": "TECHNIQUE",
     "body": [
      "Modality decides the FORM of observation and action. Does the Agent only read text, or can it also hear sound, see the screen, and sense torque? Can it only emit tokens, or can it also speak, click, and drive joints?",
      "On the observation side this chapter adds voice, screen, and physical sensors; on the action side, speaking, clicking, and joint motion."
     ],
     "changes": [
      {
       "t": "+",
       "text": "Observe: voice, screen pixels, physical sensors"
      },
      {
       "t": "+",
       "text": "Act: speak, click/type, move joints"
      }
     ],
     "active": [
      "modality",
      "e3"
     ],
     "problem": "Text-only observation and token-only action cannot hear a voice, see a screen or move a joint."
    },
    {
     "title": "Axis 2 — Timing: the rhythm",
     "short": "Timing",
     "tag": "TECHNIQUE",
     "body": [
      "Timing decides the RHYTHM of observation and action. Does the Agent go and fetch an observation, or does the world push it? Must an action finish within one turn, or may it span turns, be interrupted midway, and be preempted by something more urgent?",
      "Observation expands to 'the world pushes, continuous streams'; action expands to 'across turns, interruptible, preemptible'."
     ],
     "key": "Content says WHAT flows; modality says in what FORM; timing says WHEN and how it can be interrupted.",
     "active": [
      "timing",
      "e4"
     ],
     "problem": "An Agent that must fetch every observation and finish every action within one turn cannot be interrupted."
    },
    {
     "title": "Slower scales: async events and voice",
     "short": "Async/voice",
     "tag": "EXAMPLE",
     "body": [
      "Async and event-driven (seconds to days): the world wakes the Agent via mail, timers, callbacks; actions span turns — start now, finish later on an event. The modality stays text; only timing changes.",
      "Voice (10 ms to 1 s): listen while speaking without waiting for a full sentence; think while speaking, be interruptible and revise midway."
     ],
     "active": [
      "async",
      "voice"
     ],
     "badges": {
      "async": "world wakes Agent",
      "voice": "listen + speak"
     },
     "problem": "How do the two axes play out when events arrive over days, or speech over milliseconds?"
    },
    {
     "title": "Faster scales: screens and robots",
     "short": "CU/robots",
     "tag": "EXAMPLE",
     "body": [
      "Computer Use (sub-second to seconds): the screen keeps changing between frames, and after acting, reality must be re-confirmed against the plan.",
      "Robotics (milliseconds): sensors stream back continuously; actions are chunked — plan a little at a time, and stay preemptible."
     ],
     "active": [
      "cu",
      "robot",
      "e5"
     ],
     "badges": {
      "cu": "re-confirm",
      "robot": "chunked"
     },
     "problem": "What changes when the screen moves between frames, or sensors stream every millisecond?"
    },
    {
     "title": "One skeleton, many timescales",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "All four scenarios share one control skeleton: keep perceiving → judge current state and timing → choose a reply or an action → let the output enter the environment → observe the feedback → continue, correct, retry, stop, or replan.",
      "They also share the same primitives — wake-up, safe points, cancellation, preemption, and fast/slow separation — implemented differently at each timescale."
     ],
     "key": "After this chapter, observation and action spaces are expanded in all three directions: content, modality, and timing.",
     "code": "keep perceiving\n -> judge state and timing\n -> choose reply or action\n -> output enters environment\n -> observe feedback\n -> continue | correct | retry | stop | replan",
     "active": [
      "async",
      "voice",
      "cu",
      "robot",
      "agent"
     ],
     "pst": [
      [
       "The world doesn't freeze while it thinks",
       "Drop the turn-taking premise"
      ],
      [
       "Turn-taking is just an interface habit",
       "Native async + sync compatibility"
      ],
      [
       "Model is fixed",
       "Redefine observation and action spaces"
      ],
      [
       "Ch. 2-5 grew only the content",
       "Add two more axes"
      ],
      [
       "Text in, tokens out",
       "Modality: voice, screen, sensors, motion"
      ],
      [
       "One turn, no interruptions",
       "Timing: pushed, interruptible, preemptible"
      ],
      [
       "Four scenarios, four timescales",
       "One control skeleton, shared primitives"
      ]
     ]
    }
   ],
   "pst": true
  },
  {
   "id": "6.2",
   "title": "Async and Event-Driven Agents",
   "subtitle": "When the world comes looking for you: events wake the Agent, queues order them, and safe points decide when to listen.",
   "minutes": 22,
   "level": "Advanced",
   "pages": "198-211",
   "stats": [
    {
     "icon": "list-checks",
     "label": "STRATEGIES",
     "value": "3"
    },
    {
     "icon": "bell",
     "label": "TRIGGER TOOL TYPES",
     "value": "3"
    },
    {
     "icon": "scroll-text",
     "label": "COMPAT RULES",
     "value": "5"
    },
    {
     "icon": "zap",
     "label": "NATIVE",
     "value": "GPT-6 Astra"
    }
   ],
   "learn": [
    "Why a synchronous 'checkout counter' Agent fails real assistant scenarios",
    "OpenClaw's Hooks/Cron/Heartbeat and why PineClaw needed a real-time Channel",
    "Event-triggered tools, user communication tools, and virtual identity",
    "Cancellation, queued, and parallel processing — and how to pick among them",
    "Placeholders, task handles, and native async (GPT-6 Astra) for interruptions"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "src",
      "label": "Event sources",
      "sub": "email · timer · webhook",
      "icon": "bell",
      "kind": "env",
      "x": 130,
      "y": 170
     },
     {
      "id": "queue",
      "label": "Event queue",
      "sub": "priority-ordered",
      "icon": "layers",
      "kind": "data",
      "shape": "cyl",
      "x": 330,
      "y": 170,
      "at": 2
     },
     {
      "id": "router",
      "label": "Event router",
      "sub": "light LLM: urgency",
      "icon": "split",
      "kind": "process",
      "x": 530,
      "y": 170,
      "at": 2
     },
     {
      "id": "agent",
      "label": "Agent loop",
      "sub": "observe → think → act",
      "icon": "repeat",
      "kind": "llm",
      "x": 750,
      "y": 170
     },
     {
      "id": "user",
      "label": "User",
      "sub": "IM · SMS · email · phone",
      "icon": "users",
      "kind": "user",
      "shape": "people",
      "x": 200,
      "y": 420,
      "at": 5
     },
     {
      "id": "tools",
      "label": "Tools",
      "sub": "task handles",
      "icon": "wrench",
      "kind": "tool",
      "x": 530,
      "y": 420,
      "at": 4
     },
     {
      "id": "vm",
      "label": "Virtual\nidentity",
      "sub": "VM · phone · /workspace",
      "icon": "server",
      "kind": "memory",
      "x": 750,
      "y": 420,
      "at": 6
     }
    ],
    "edges": [
     {
      "id": "e1",
      "from": "src",
      "to": "queue",
      "label": "push",
      "at": 2
     },
     {
      "id": "e2",
      "from": "queue",
      "to": "router",
      "at": 2
     },
     {
      "id": "e3",
      "from": "router",
      "to": "agent",
      "label": "strategy",
      "at": 2
     },
     {
      "id": "e4",
      "from": "agent",
      "to": "tools",
      "label": "call",
      "at": 4
     },
     {
      "id": "e5",
      "from": "tools",
      "to": "queue",
      "label": "tool.result",
      "style": "dashed",
      "at": 4
     },
     {
      "id": "e6",
      "from": "tools",
      "to": "user",
      "label": "notify",
      "at": 5
     },
     {
      "id": "e7",
      "from": "user",
      "to": "queue",
      "label": "user.input",
      "style": "dashed",
      "at": 5
     },
     {
      "id": "e8",
      "from": "tools",
      "to": "vm",
      "label": "act as Agent",
      "at": 6,
      "bend": -70
     }
    ],
    "groups": [
     {
      "id": "g1",
      "label": "AGENT RUNTIME",
      "x": 250,
      "y": 100,
      "w": 590,
      "h": 140,
      "at": 2
     }
    ]
   },
   "steps": [
    {
     "title": "A checkout counter can't be a secretary",
     "short": "Problem",
     "tag": "PROBLEM",
     "body": [
      "A synchronous Agent is like a single checkout counter: one customer at a time, next number only after the current one is done. A real assistant is more like a secretary with emails, calls, and visitors on the desk, choosing by urgency and switching mid-way when something more urgent arrives.",
      "Real assistants need three capabilities: asynchronous execution as the norm (long tasks must not block interaction), dynamic judgment of event priority (cancel, queue, or run in parallel), and smooth interruption and resumption."
     ],
     "key": "First check whether the model and API support this message timing. Using asyncio in your code does not mean the model has native asynchronous capabilities.",
     "active": [
      "src",
      "agent"
     ],
     "badges": {
      "agent": "one at a time?"
     }
    },
    {
     "title": "Everything becomes an event stream",
     "short": "Event stream",
     "tag": "TECHNIQUE",
     "body": [
      "Instead of polling for new messages (inefficient), an event-driven architecture triggers processing when something arrives. All inputs, outputs, thoughts, and external interactions are modeled as an event stream — event records arranged on a timeline.",
      "Event sources such as on_email_reply, on_timer_expire, on_webhook, and on_user_message feed a queue (user.input normal, email.reply normal, user.interrupt URGENT, timer.trigger normal). The processing loop fetches an event, lets a router LLM determine urgency, appends it to the trace, runs LLM inference, dispatches tools, and handles results — then loops."
     ],
     "active": [
      "src",
      "queue",
      "router",
      "agent",
      "e1",
      "e2",
      "e3"
     ],
     "badges": {
      "queue": "user.interrupt!"
     },
     "problem": "Polling for new messages is inefficient, and a synchronous loop has no place for events that arrive mid-task."
    },
    {
     "title": "OpenClaw: time-driven autonomy and its gap",
     "short": "OpenClaw",
     "tag": "EXAMPLE",
     "body": [
      "OpenClaw receives multi-channel messages through a Gateway control plane and offers three built-in mechanisms: Hooks (lifecycle events like session creation/reset), Cron (e.g. 0 9 * * 5 = 9 AM every Friday), and Heartbeat (wake every N minutes to check for work). Only Cron and Heartbeat let the Agent act without a user message, and both are time-driven.",
      "The gap: third-party sources (a new email, an API callback) have no immediate ingress path. PineClaw — Pine AI's plugin for an assistant that makes real phone calls to negotiate bills or cancel subscriptions — needs the user NOW for an OTP, a three-way call, or accepting a price reduction. With Heartbeat polling, the user might not be alerted in time; the rep hangs up and the call fails. PineClaw's Channel mechanism pushes call events to the Agent immediately."
     ],
     "key": "True proactive service needs events that actively notify the Agent, not just an Agent that periodically checks.",
     "active": [
      "src",
      "e1",
      "queue"
     ],
     "down": [],
     "badges": {
      "src": "PineClaw Channel"
     },
     "problem": "Time-driven Heartbeat polling gives a live phone call no immediate path in, so the user may be alerted too late and the rep hangs up."
    },
    {
     "title": "Event-triggered tools: the world wakes you",
     "short": "Triggers",
     "tag": "TECHNIQUE",
     "body": [
      "Timers (set_timer): one-shot — on Saturday the user asks to call the bank's mortgage department, so the Agent schedules 'call the bank next Monday at 10:00 AM'; recurring — check server health every hour, or poll services that cannot push. Background task monitoring (monitor_shell): instead of burning tokens polling a long command or missing a hang, Claude Code's monitor tool watches new output, including keyword matches. External event channels (connect_channel): push emails, API callbacks, IM messages in real time.",
      "Design rules: define clear trigger conditions and filters so irrelevant events do not wake the Agent, and put enough context in the payload to minimize follow-up queries."
     ],
     "changes": [
      {
       "t": "+",
       "text": "set_timer — one-shot and recurring"
      },
      {
       "t": "+",
       "text": "monitor_shell — watch background output"
      },
      {
       "t": "+",
       "text": "connect_channel — real-time external push"
      }
     ],
     "active": [
      "tools",
      "e4",
      "e5",
      "queue"
     ],
     "badges": {
      "tools": "set_timer"
     },
     "problem": "Which tools let the world wake the Agent instead of the Agent burning tokens checking?"
    },
    {
     "title": "User communication tools: reach the user",
     "short": "Reach user",
     "tag": "TECHNIQUE",
     "body": [
      "In a native ReAct loop (Claude Code, Manus), every assistant message goes straight to the user inside a session that often exposes tool calls. OpenClaw breaks this: both sides can message at any time, giving a 'human-like presence' like a secretary, via dedicated messaging tools that send images and files and trigger push notifications by urgency.",
      "Channels extend to IM, SMS, email, phone, and push; the Agent picks by urgency, user status, content, and preferences. Notifications double as re-engagement: alert on long-task completion, and use periodic summaries to build habits. Design for async delivery (user may be offline), read/unread tracking, and cross-channel consistency. Some Agents also try Generative UI."
     ],
     "active": [
      "user",
      "e6",
      "e7",
      "tools"
     ],
     "badges": {
      "user": "push by urgency"
     },
     "problem": "In a plain ReAct session the Agent can only answer, never reach the user on its own."
    },
    {
     "title": "Virtual identity and isolated environments",
     "short": "Identity",
     "tag": "SOLUTION",
     "body": [
      "Should the Agent run the user's personal accounts, or hold its own identity? One error or compromise in direct management exposes the user's entire digital identity. Safer: an independent virtual identity — like a secretary's own office phone and mailbox — working under a transparent, clearly declared identity, backed by VMs/containers and Android emulators that run 24/7, crash harmlessly, and cannot freely read local files.",
      "Two practical challenges: anti-bot checks (data center IPs get flagged; residential proxies help) and real-account access, solved with Human-in-the-Loop auth over VNC/RDP, then reusing the session token. Data moves through a shared file system like /workspace/shared — the Agent passes path strings, not file contents."
     ],
     "active": [
      "vm",
      "e8"
     ],
     "badges": {
      "vm": "/workspace/shared"
     },
     "problem": "An Agent running the user's own accounts exposes the user's whole digital identity on one error."
    },
    {
     "title": "The event loop and structured events",
     "short": "Event loop",
     "tag": "TECHNIQUE",
     "body": [
      "An async Agent is a long-running loop: take a batch of events off the queue, append to the trajectory, call the LLM once, execute tools, return to wait — like a Go goroutine in for { select { ... } }. With synchronous interfaces, events are consumed only at SAFE POINTS (end of reasoning, tool return). Cancelling a tool still needs its executor to honor a signal, like ctx.Done(); a 'stop' does not undo actions already taken.",
      "Each input is modeled as a structured event with Source (who), Channel (how), Content (what), and Context (background). This prevents mistaking user input for a tool result — or a tool result with hidden instructions for a user command (prompt injection). n8n-style triggers are the Agent's senses."
     ],
     "code": "{\n  \"source\": {\"type\": \"email\", \"sender\": \"client@example.com\"},\n  \"channel\": \"gmail_webhook\",\n  \"content\": {\"subject\": \"Refund Request\",\n              \"body\": \"Order #12345, requesting a refund...\"},\n  \"context\": {\"priority\": \"high\", \"customer_tier\": \"vip\",\n              \"related_orders\": [\"#12345\"]}\n}",
     "active": [
      "queue",
      "router",
      "agent",
      "e2",
      "e3"
     ],
     "problem": "A synchronous interface can't take events at any moment, and unlabelled inputs invite prompt injection."
    },
    {
     "title": "Three strategies: cancel, queue, or parallel",
     "short": "Strategies",
     "tag": "SOLUTION",
     "body": [
      "Cancellation (urgent, e.g. 'Stop! I said the wrong thing'): force a safe point early — cancel the stream or send a cancel signal, drain the queue, append everything plus the urgent event, re-invoke the LLM. Queued (routine): enqueue without interrupting, and when a tool.result returns, append all queued events at once — e.g. 'only show results from the last month' arrives during a search and is batched with its results. Parallel (independent, light, quick: 'What's the weather like today?' during a long data analysis): answer in a parallel session and append it marked 'executed in parallel with the main task'.",
      "Urgent: user.interrupt, supervisor.instruction, agent.interrupt, urgent alerts like payment failures. Non-urgent: user.input, agent.input, tool.result, timer.trigger. Since semantics decide, use a lightweight classification LLM as the event router. Experiment 6-1 builds an email Agent that handles a meeting invite, a customer complaint, and an ad with no user intervention."
     ],
     "key": "A cancellation point must be where work can wind down safely; an unfinished tool result gets an explicit placeholder and must never be faked as success.",
     "active": [
      "router",
      "e3",
      "agent"
     ],
     "badges": {
      "router": "cancel | queue | parallel"
     },
     "problem": "Should a new event stop the current task, wait for it, or run alongside it?"
    },
    {
     "title": "Compatibility via placeholders",
     "short": "Placeholders",
     "tag": "SOLUTION",
     "body": [
      "If the interface demands every tool call get its result before continuing, an interruption mid-tool breaks the format. Core idea: normally show the LLM a standard synchronous trajectory; only on interruption insert placeholders. Five rules: (1) record completed assistant messages and tool calls promptly, preserving server-managed reasoning state; (2) record tool results only on completion; (3) on interruption, write a placeholder result ('The tool is executing in the background, please prioritize the new event'); (4) without native steering, cancel unfinished generation and resend — don't assume partial output can be fed back as a valid prefix; (5) queue non-interrupting events for batch append.",
      "Example: search_contacts is pending when the user asks for tomorrow's weather. A placeholder pairs the call, the weather is answered, then the real result arrives as a new event with a source and task ID."
     ],
     "key": "Risk: the model may confuse 'task started' with 'task completed'. Evaluation should check for fabricated data that has not arrived yet.",
     "active": [
      "tools",
      "e5",
      "agent"
     ],
     "badges": {
      "tools": "placeholder"
     },
     "problem": "Interfaces that demand every tool call get its result break when an interruption arrives mid-tool."
    },
    {
     "title": "Task handles and the 'last event' trap",
     "short": "Handles",
     "tag": "EXAMPLE",
     "body": [
      "phone_call implies call-equals-completion. Split it: initiate_phone_call returns a task ID and status ('Call initiated, dialing…'), and progress arrives as events (phone_call_connected, phone_call_ended). The name and description themselves should signal async semantics.",
      "In a batch, models tend to answer only the last event. Fix it with a prompt instruction plus status-bar markers and a summary line. Experiment 6-2 runs three scripts at 3%, 2%, 1% per second: when A finishes (~33 s) the Agent queries B ≈ 66% and C ≈ 33%, cancels C via cancel_tool(task_id), and reports A + B plus C's cancellation record."
     ],
     "code": "[Unprocessed Event 1/4] Tool result from database_query: ...\n[Unprocessed Event 2/4] User supplementary note: Only look at Beijing data\n[Unprocessed Event 3/4] System reminder: Report deadline is in 30 minutes\n[Unprocessed Event 4/4] User asks: What's the progress?\nThere are 4 unprocessed events above (1 tool result,\n2 user messages, 1 system reminder). Cover all of them.",
     "active": [
      "tools",
      "queue",
      "e5"
     ],
     "badges": {
      "queue": "4 unprocessed"
     },
     "problem": "A tool named phone_call implies the call is done, and models tend to answer only the last event in a batch."
    },
    {
     "title": "Model-native async: GPT-6 Astra",
     "short": "Native",
     "tag": "TECHNIQUE",
     "body": [
      "GPT-6 Astra supports Async tool calling (separate starting an action from getting its result: while venue lookup runs, prepare the agenda and checklist, then compare venues on real data) and Mid-turn steering (the user adds 'the budget has decreased' or 'attendance changed' while the Agent is still working; completed work is kept and new constraints enter later steps).",
      "Changing a plan does not stop running tools or undo actions — execution, cancellation, and state stay the runtime's job. Reliability still needs three checks: result ownership and pending state (no invented data), task resumption and action control (changing a plan ≠ stopping), and integrating multiple updates (budget AND attendance, not just the last). Experiment 6-3 compares sync tools, native async, and steering."
     ],
     "key": "Native async decides whether messages CAN arrive mid-task; reliability depends on whether the model and system USE them correctly.",
     "active": [
      "agent",
      "tools",
      "user",
      "e4",
      "e7"
     ],
     "badges": {
      "agent": "mid-turn steering"
     },
     "problem": "Placeholders are a workaround: what changes when the model natively supports async calls and steering?"
    },
    {
     "title": "Recap: the world can now wake the Agent",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "Event-triggered tools let the world wake the Agent; user communication tools let the Agent reach the user; virtual identity and isolated environments let it act independently and auditably; the event loop with structured events and an urgency router decides cancel, queue, or parallel.",
      "Without native async, placeholders, task handles, and status-bar markers keep a synchronous interface working; with native async, the runtime still owns execution and state."
     ],
     "active": [
      "src",
      "queue",
      "router",
      "agent",
      "tools",
      "user",
      "vm",
      "e1",
      "e2",
      "e3",
      "e4",
      "e5",
      "e6",
      "e7",
      "e8"
     ],
     "pst": [
      [
       "One-at-a-time checkout counter",
       "Event-driven, interruptible secretary"
      ],
      [
       "Polling misses and wastes",
       "Event stream + queue + router"
      ],
      [
       "Time-driven only (Cron, Heartbeat)",
       "Real-time channels push events"
      ],
      [
       "World can't wake the Agent",
       "set_timer, monitor_shell, connect_channel"
      ],
      [
       "Agent can't reach the user",
       "Messaging tools by urgency"
      ],
      [
       "Personal accounts at risk",
       "Virtual identity + isolated VMs"
      ],
      [
       "Mid-round events; inputs confused",
       "Structured events, safe points"
      ],
      [
       "Cancel, queue or parallel?",
       "Urgency router picks the strategy"
      ],
      [
       "Sync format breaks mid-tool",
       "Placeholders and task handles"
      ],
      [
       "Native async ≠ reliable use",
       "Check ownership, resumption, all updates"
      ]
     ]
    }
   ],
   "pst": true
  },
  {
   "id": "6.3",
   "title": "Voice: The Most Natural Interface",
   "subtitle": "Speaking is about 4x faster than typing — and it forces the Agent into a continuous, interruptible loop.",
   "minutes": 20,
   "level": "Intermediate",
   "pages": "211-218",
   "stats": [
    {
     "icon": "gauge",
     "label": "SPEAK VS TYPE",
     "value": "~4x"
    },
    {
     "icon": "timer",
     "label": "CASCADE LATENCY",
     "value": "0.95-2.3 s"
    },
    {
     "icon": "layers",
     "label": "PARADIGMS",
     "value": "3"
    },
    {
     "icon": "trophy",
     "label": "τ³-VOICE #1",
     "value": "Fast/slow"
    }
   ],
   "learn": [
    "Cascaded, end-to-end Omni, and full-duplex paradigms and their trade-offs",
    "Where latency piles up in VAD → ASR → LLM → TTS and how streaming hides it",
    "Why Omni models still stumble on turn detection, and what full-duplex changes",
    "Fast/slow thinking designs vs. end-to-end 'thinking while speaking'",
    "Control-marker-driven, human-like speech synthesis"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "user",
      "label": "User",
      "sub": "speaks, interrupts",
      "icon": "users",
      "kind": "user",
      "shape": "people",
      "x": 130,
      "y": 310
     },
     {
      "id": "vad",
      "label": "VAD",
      "sub": "500-800 ms",
      "icon": "mic",
      "kind": "process",
      "x": 220,
      "y": 140,
      "w": 120,
      "at": 4
     },
     {
      "id": "asr",
      "label": "ASR",
      "sub": "50-200 ms",
      "icon": "file-text",
      "kind": "process",
      "x": 420,
      "y": 140,
      "w": 120,
      "at": 4
     },
     {
      "id": "llm",
      "label": "LLM",
      "sub": "TTFT 100-500 ms",
      "icon": "brain",
      "kind": "llm",
      "x": 620,
      "y": 140,
      "w": 120,
      "at": 4
     },
     {
      "id": "tts",
      "label": "TTS",
      "sub": "200-500 ms",
      "icon": "volume-2",
      "kind": "process",
      "x": 820,
      "y": 140,
      "w": 120,
      "at": 4
     },
     {
      "id": "omni",
      "label": "Omni model",
      "sub": "audio in/out, turns",
      "icon": "sparkles",
      "kind": "model",
      "x": 420,
      "y": 310,
      "at": 8
     },
     {
      "id": "duplex",
      "label": "Full-duplex",
      "sub": "listen + speak at once",
      "icon": "radio",
      "kind": "model",
      "x": 680,
      "y": 310,
      "at": 9
     },
     {
      "id": "fast",
      "label": "Fast\nforeground",
      "sub": "keeps talk alive",
      "icon": "zap",
      "kind": "llm",
      "x": 500,
      "y": 460,
      "at": 10
     },
     {
      "id": "slow",
      "label": "Slow\nbackground",
      "sub": "reasons, plans, tools",
      "icon": "brain",
      "kind": "llm",
      "x": 790,
      "y": 460,
      "at": 10
     }
    ],
    "edges": [
     {
      "id": "e1",
      "from": "user",
      "to": "vad",
      "label": "audio",
      "at": 4
     },
     {
      "id": "e2",
      "from": "vad",
      "to": "asr",
      "at": 4
     },
     {
      "id": "e3",
      "from": "asr",
      "to": "llm",
      "label": "text",
      "at": 4
     },
     {
      "id": "e4",
      "from": "llm",
      "to": "tts",
      "label": "text",
      "at": 4
     },
     {
      "id": "e5",
      "from": "user",
      "to": "omni",
      "label": "audio",
      "at": 8
     },
     {
      "id": "e6",
      "from": "omni",
      "to": "duplex",
      "label": "drop turns",
      "style": "dashed",
      "at": 9
     },
     {
      "id": "e7",
      "from": "duplex",
      "to": "fast",
      "label": "foreground",
      "style": "dashed",
      "at": 10,
      "bend": -25
     },
     {
      "id": "e8",
      "from": "fast",
      "to": "slow",
      "label": "delegate",
      "at": 10
     },
     {
      "id": "e9",
      "from": "slow",
      "to": "fast",
      "label": "advice",
      "bend": 50,
      "style": "dashed",
      "at": 10
     }
    ],
    "groups": [
     {
      "id": "g1",
      "label": "CASCADED PIPELINE",
      "x": 150,
      "y": 80,
      "w": 740,
      "h": 125,
      "at": 4
     }
    ]
   },
   "steps": [
    {
     "title": "Voice Agents lag and misjudge turns",
     "short": "Problem",
     "tag": "PROBLEM",
     "body": [
      "Speaking is roughly four times faster than typing, and in a voice conversation the user may interrupt at any moment. Yet most commercial voice assistants still run a serial pipeline in which each stage waits for the one before: even with no load a short reply takes about 0.95-2.3 s, and production queueing multiplies that 2-5x.",
      "Deciding who has the floor is a guess too. A pause while the user reads out a string of digits can be mistaken for end of turn, acknowledgments are not interrupts, and noise is misread as speech. How can a voice Agent respond in time, hand over naturally, and still think hard enough to be right?"
     ],
     "active": [
      "user"
     ],
     "badges": {
      "user": "waits ~1-2.3 s"
     }
    },
    {
     "title": "Voice is not text turned into sound",
     "short": "Why voice",
     "tag": "TECHNIQUE",
     "body": [
      "Speaking is roughly four times faster than typing and leaves hands and eyes free, so it naturally places an Agent in a continuous input-output loop where the user may interrupt at any moment. Dictation converts speech to text; a voice Agent lets the user collaborate with the Agent directly (both support whisper-coding).",
      "Two directions: the user speaking to an Agent, and an Agent speaking to the outside world on the user's behalf. The voice model decides WHAT the Agent can answer; the interaction architecture decides whether it hears clearly, responds in time, hands over naturally, and completes confirmations and tool calls mid-call."
     ],
     "active": [
      "user"
     ],
     "badges": {
      "user": "~4x faster"
     },
     "problem": "Treating voice as text read aloud ignores interruptions, timing and mid-call tool use."
    },
    {
     "title": "Three paradigms, three trade-offs",
     "short": "Paradigms",
     "tag": "TECHNIQUE",
     "body": [
      "OpenAI's GPT-Live introduction describes three paradigms. Cascaded (VAD → ASR → LLM → TTS): clear, replaceable, debuggable modules, but latency accumulates and paralinguistic information is lost at interfaces. End-to-end Omni: native audio in/out with turns; lower latency, keeps tone, emotion, ambient sound, but still turn-based and costlier to train and debug. Full-duplex: continuous listening, speaking, and deciding; overlap and natural interruption, but harder to train, control, and evaluate.",
      "They are not a simple old-to-new replacement; they trade latency, cost, and observability differently."
     ],
     "key": "The common thread: escape the assumption that people speak one at a time, and escape VAD's guess about who has the floor.",
     "active": [
      "user"
     ],
     "problem": "Which architecture should carry a voice conversation, given latency, cost and observability?"
    },
    {
     "title": "Paradigm 1: the cascaded pipeline",
     "short": "Cascade",
     "tag": "TECHNIQUE",
     "body": [
      "Most commercial voice assistants still run a serial pipeline. VAD (e.g. Silero VAD on ONNX Runtime) decides when the user has finished; ASR (Whisper, SenseVoice) turns audio into text; the LLM (GPT-4o, Doubao Flash) understands and replies; TTS (Fish Audio S1) speaks it.",
      "Modularity lets each part be optimized independently, but every boundary can add waiting. Bottlenecks: VAD silence thresholds add wait and split turns wrongly; ASR adds latency and loses context; LLM time-to-first-token; TTS first-packet synthesis and buffering. Experiment 6-4 builds this baseline over WebSocket."
     ],
     "active": [
      "vad",
      "asr",
      "llm",
      "tts",
      "e1",
      "e2",
      "e3",
      "e4"
     ],
     "badges": {
      "vad": "waits for silence"
     },
     "problem": "How do most commercial voice assistants work today, and where does waiting creep in?"
    },
    {
     "title": "The latency waterfall — and queueing",
     "short": "Latency",
     "tag": "PITFALL",
     "body": [
      "For a short reply without reasoning, waits add up serially: VAD 500-800 ms, ASR 50-200 ms, LLM TTFT 100-500 ms, generation 100-300 ms, TTS 200-500 ms. Best case ≈ 950 ms (0.9 s), worst ≈ 2300 ms (2.3 s) — in an ideal no-load scenario.",
      "Production queueing amplifies it: total latency = S/(1−ρ). With idle latency S = 1 s, ρ = 0.5 gives 2 s (around the user tolerance limit), ρ = 0.8 gives 5 s (unacceptable), and ρ → 1 diverges. Typical production utilization of 0.5-0.8 means 2-5x idle latency."
     ],
     "code": "VAD wait        500-800 ms\nASR             50-200 ms\nLLM TTFT        100-500 ms\nLLM generation  100-300 ms\nTTS             200-500 ms\n--------------------------\nTotal           950-2300 ms (no load)\nWith queueing:  S / (1 - rho)",
     "active": [
      "vad",
      "asr",
      "llm",
      "tts"
     ],
     "badges": {
      "llm": "+ queueing"
     },
     "problem": "Roughly how much latency does a serial pipeline add, before and after real load?"
    },
    {
     "title": "From serial to streaming perception",
     "short": "Streaming",
     "tag": "SOLUTION",
     "body": [
      "Serial perception has three problems: accumulated latency (wait through silence), lost information (a binary speech/no-speech signal cannot carry hesitation, emotion, backchannels, ambient sound), and broken context (emails, names, proper nouns split across chunks).",
      "Streaming keeps the modules but overlaps them: streaming ASR emits provisional transcripts at fixed intervals; LLM speculative execution starts on the provisional text and is only re-run if the final text differs; segmented LLM output sends the first speakable sentence to TTS; incremental TTS streams audio chunks so generation, synthesis, and playback overlap."
     ],
     "changes": [
      {
       "t": "~",
       "text": "ASR: provisional → final transcript"
      },
      {
       "t": "~",
       "text": "LLM: speculative start, cancel on mismatch"
      },
      {
       "t": "~",
       "text": "TTS: first sentence, incremental audio"
      }
     ],
     "active": [
      "asr",
      "llm",
      "tts",
      "e3",
      "e4"
     ],
     "badges": {
      "llm": "speculative"
     },
     "problem": "Serial perception stacks latency, loses hesitation and emotion, and splits names across chunks."
    },
    {
     "title": "Streaming needs model support",
     "short": "Audio events",
     "tag": "TECHNIQUE",
     "body": [
      "Whisper's decoder is autoregressive, but its encoder expects a complete audio segment, so it is not truly streaming. An LLM-based streaming-audio model can emit text and semantic events from continuous audio, keep context from the start of the conversation, and use world knowledge for brands and names. Endpointing can combine semantics and silence — but training labels must contain only information visible at decision time, or hindsight yields judgments that cannot be reproduced online.",
      "Such models emit acoustic-event markers alongside words, forming one event stream. Experiment 6-5 simulates this with growing audio prefixes in Qwen2-Audio vs. 600 ms VAD + Whisper."
     ],
     "code": "speak_start / speak_end, interrupt  -> boundaries, intent\nemotion                             -> emotion, hesitation\nlaugh, sigh, noise                  -> paralinguistic + ambient",
     "active": [
      "vad",
      "asr"
     ],
     "badges": {
      "asr": "events + text"
     },
     "problem": "Whisper's encoder needs a complete audio segment, so truly streaming ASR needs model-level support."
    },
    {
     "title": "Paradigm 2: end-to-end Omni models",
     "short": "Omni",
     "tag": "TECHNIQUE",
     "body": [
      "One model listens, replies, and speaks, preserving emotion, intonation, and ambient sound that are lost when audio becomes plain text; it can pick up pauses and can sing or use a distinctive tone. Examples: OpenAI Realtime (server-side VAD, async function calls), Gemini Live (configurable VAD sensitivity), Qwen3-Omni (Thinker-Talker MoE, first-packet latency 234 ms, open-source SOTA on 32/36), Step-Audio 2 (83.09% paralinguistic understanding vs. 44.18% for Qwen2.5-Omni).",
      "Common limitation: still turn-based and reliant on VAD. A pause while the user reads out a string of digits can be mistaken for end of turn; acknowledgments are not interrupts; noise is misread as speech — because only acoustic signals are used, missing semantic meaning. Experiment 6-6 compares MiniCPM-o 4.5 end-to-end vs. self-cascade."
     ],
     "active": [
      "omni",
      "e5",
      "user"
     ],
     "badges": {
      "omni": "pause ≠ end"
     },
     "problem": "Cascades lose tone, emotion and ambient sound when audio becomes plain text."
    },
    {
     "title": "Paradigm 3: full-duplex interaction models",
     "short": "Full-duplex",
     "tag": "TECHNIQUE",
     "body": [
      "Tasks like simultaneous interpreting need overlap. A full-duplex model does not presuppose turns: it listens and speaks continuously and repeatedly decides whether to continue, pause, interrupt, or call a tool. Kyutai's Moshi (2024) modeled user and model audio streams in parallel (plus an inner-monologue text stream) — no VAD or turn detection needed.",
      "Thinking Machines Lab's Interaction Model builds interaction into the model with micro-turns over short audio blocks, keeping silence, overlap, and interruption as context, and delegates hard work to a background reasoner. OpenAI's GPT-Live brings full-duplex to production: wait, backchannel, be interrupted, translate in realtime, delegate complex work to a background model."
     ],
     "key": "Full-duplex turns 'who has the floor' from a VAD guess into a continuous model decision.",
     "active": [
      "duplex",
      "e6"
     ],
     "dim": [
      "vad",
      "asr",
      "llm",
      "tts"
     ],
     "badges": {
      "duplex": "micro-turns"
     },
     "problem": "Omni models still rely on VAD turns, so pauses, backchannels and noise are misread."
    },
    {
     "title": "Fast filler + slow answer, or slow advisor",
     "short": "Fast/slow",
     "tag": "PITFALL",
     "body": [
      "Interaction quality and intelligence ceiling are different dimensions. Solution 1: fast thinking (~500 ms, thinking off) gives a holding response while slow thinking (~8 s) derives the answer. Simple questions get processed twice ('What day is it today?'), and hard ones can contradict: at 0.5 s 'Good price, recommend purchase', at 8 s 'Lacks international roaming, not suitable' — the user loses trust. Root cause: two independent instances thinking separately.",
      "Solution 2: the slow model becomes an advisor writing to the Agent status bar while the fast model keeps talking. More stable, but indirect: the fast model may misread 'Confirm price' as 'confirm with user' instead of 'recalculate', and still cannot truly think while speaking."
     ],
     "active": [
      "fast",
      "slow",
      "e7",
      "e8",
      "e9"
     ],
     "badges": {
      "fast": "0.5 s",
      "slow": "8 s"
     },
     "problem": "A model fast enough to keep the conversation alive is not smart enough for hard questions."
    },
    {
     "title": "Unified reasoning vs. decoupled brains",
     "short": "Trade-off",
     "tag": "SOLUTION",
     "body": [
      "Solution 3 internalizes reasoning in an end-to-end audio model. Step-Audio R1 uses Modality-Grounded Reasoning Distillation (MGRD: train on reasoning traces that actually cite acoustic features, with RL against guessing) and the MPS dual-brain architecture (a planning brain emits thought segments; an expression brain speaks each immediately). MGRD helps it think correctly; MPS helps it speak in time.",
      "Decoupling has a big engineering advantage: when a stronger reasoning model ships, swap only the background model without retraining the realtime voice system. As of August 2026, Pine AI's fast/slow voice Agent ranked first on the τ³-Voice Leaderboard, ahead of Grok Voice and GPT-Realtime-2. Note two meanings of 'end-to-end': the speech path (audio in/out) and the cognitive architecture — independent axes."
     ],
     "key": "Fast/slow separation is not just a latency compromise: it lets interaction capability and the intelligence ceiling evolve independently.",
     "active": [
      "fast",
      "slow",
      "e8",
      "e9"
     ],
     "badges": {
      "slow": "swappable"
     },
     "problem": "Two separately thinking brains contradict each other or pass advice only indirectly."
    },
    {
     "title": "More human-like speech synthesis",
     "short": "Human TTS",
     "tag": "SOLUTION",
     "body": [
      "Traditional TTS sounds artificial when too smooth and with too few pauses; in human speech, pauses, fillers, and occasional repetition signal uncertainty and thought.",
      "The main LLM emits control markers alongside text, and TTS maps them to pauses, prosody, speaking rate, laughter, and sighs — via a TTS trained on markers or voice cloning with reference clips per emotion. Experiment 6-7 uses Fish Audio S1 to compare no markers, one reference clip, and multiple reference clips."
     ],
     "code": "THINKING            -> pause / filler\nEMO:happy           -> prosody, laughter\nSPEED:0.8x          -> slower speaking rate",
     "active": [
      "tts",
      "llm",
      "e4"
     ],
     "badges": {
      "tts": "EMO:happy"
     },
     "problem": "TTS that is too smooth, with too few pauses, sounds artificial."
    },
    {
     "title": "Recap: timing down to milliseconds",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "Cascades are modular but stack latency (0.95-2.3 s idle, 2-5x under load); streaming perception overlaps stages. Omni keeps paralinguistics but still depends on VAD turns; full-duplex makes floor-taking a model decision.",
      "Cognitively, a fast foreground keeps the conversation alive while a slow background reasons; unified models like Step-Audio R1 think while speaking. Control markers make the output sound human."
     ],
     "active": [
      "user",
      "vad",
      "asr",
      "llm",
      "tts",
      "omni",
      "duplex",
      "fast",
      "slow"
     ],
     "pst": [
      [
       "Voice ≠ text read aloud",
       "Continuous, interruptible loop"
      ],
      [
       "Which architecture?",
       "Cascade vs Omni vs full-duplex"
      ],
      [
       "Serial waits stack: 0.95-2.3 s idle",
       "Streaming ASR, speculative LLM, chunked TTS"
      ],
      [
       "Whisper can't truly stream",
       "Streaming audio models emit events"
      ],
      [
       "Text loses tone and emotion",
       "End-to-end Omni models"
      ],
      [
       "VAD misjudges turns",
       "Full-duplex: floor is a model decision"
      ],
      [
       "Fast model isn't smart enough",
       "Fast foreground + slow background"
      ],
      [
       "Two brains contradict",
       "Advisor via status bar, or unified model"
      ],
      [
       "Speech sounds artificial",
       "Control markers drive TTS prosody"
      ]
     ]
    }
   ],
   "pst": true
  },
  {
   "id": "6.4",
   "title": "Computer Use: GUI Automation",
   "subtitle": "Where to click next — and, after clicking, is reality still consistent with the plan?",
   "minutes": 18,
   "level": "Intermediate",
   "pages": "218-224",
   "stats": [
    {
     "icon": "repeat",
     "label": "LOOPS PER FORM",
     "value": "10-20"
    },
    {
     "icon": "timer",
     "label": "PER ACTION",
     "value": "2-5 s"
    },
    {
     "icon": "target",
     "label": "GROUNDING ROUTES",
     "value": "3"
    },
    {
     "icon": "cpu",
     "label": "PHOTON-1 PRETRAIN",
     "value": "30k H200-h"
    }
   ],
   "learn": [
    "The Perceive-Think-Act loop and why understanding ≠ completing the task",
    "Anthropic's three-tool action space: computer, bash, str_replace_editor",
    "Set-of-Mark, DOM/accessibility indexing, and coordinate prediction with scaling",
    "Observation interfaces for animation and sound, and world models for planning",
    "Why mobile Computer Use is blocked more by ecosystems than technology"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "screen",
      "label": "Screen",
      "sub": "desktop · browser · app",
      "icon": "monitor",
      "kind": "env",
      "x": 140,
      "y": 280
     },
     {
      "id": "obs",
      "label": "Observation",
      "sub": "screenshot · AOI",
      "icon": "eye",
      "kind": "context",
      "x": 330,
      "y": 120
     },
     {
      "id": "ground",
      "label": "Grounding",
      "sub": "SoM · DOM · coords",
      "icon": "target",
      "kind": "process",
      "x": 560,
      "y": 120
     },
     {
      "id": "model",
      "label": "Multimodal\nmodel",
      "sub": "thought + action",
      "icon": "brain",
      "kind": "llm",
      "x": 810,
      "y": 280
     },
     {
      "id": "exec",
      "label": "Executor",
      "sub": "xdotool · Playwright",
      "icon": "mouse-pointer",
      "kind": "tool",
      "x": 560,
      "y": 440
     },
     {
      "id": "wm",
      "label": "World model",
      "sub": "predict next state",
      "icon": "sparkles",
      "kind": "model",
      "x": 330,
      "y": 440,
      "at": 9
     },
     {
      "id": "mobile",
      "label": "Mobile",
      "sub": "AccessibilityService",
      "icon": "phone",
      "kind": "warn",
      "shape": "chip",
      "x": 140,
      "y": 460,
      "at": 10
     }
    ],
    "edges": [
     {
      "id": "e1",
      "from": "screen",
      "to": "obs",
      "label": "capture"
     },
     {
      "id": "e2",
      "from": "obs",
      "to": "ground"
     },
     {
      "id": "e3",
      "from": "ground",
      "to": "model",
      "label": "marked UI"
     },
     {
      "id": "e4",
      "from": "model",
      "to": "exec",
      "label": "click(512,250)"
     },
     {
      "id": "e5",
      "from": "exec",
      "to": "screen",
      "label": "state changes"
     },
     {
      "id": "e6",
      "from": "wm",
      "to": "model",
      "label": "predicted diff",
      "style": "dashed",
      "bend": -25,
      "at": 9
     }
    ],
    "groups": []
   },
   "steps": [
    {
     "title": "Understanding a screen ≠ completing a task",
     "short": "Problem",
     "tag": "PROBLEM",
     "body": [
      "Voice pushed timing to milliseconds but its observation is a 1D sound stream. Computer Use moves the problem onto a 2D screen: observation is continuously changing pixels, action is clicks and keystrokes at coordinates. Its core is a Perceive-Think-Act loop: (1) screenshot; (2) a multimodal model outputs a thought and an action, e.g. click(512, 250), type(\"weather\"); (3) the executor performs it; (4) wait for the UI, screenshot again. A multi-step form may take 10-20 loops.",
      "Understanding the interface (one-shot screenshot QA) is not completing the task: completion must handle page loading, state changes, mistakes, and irreversible consequences."
     ],
     "key": "The challenge is reconfirming after every step that reality still matches the plan.",
     "active": [
      "screen",
      "obs",
      "ground",
      "model",
      "exec",
      "e1",
      "e2",
      "e3",
      "e4",
      "e5"
     ]
    },
    {
     "title": "Action space: the computer tool",
     "short": "computer",
     "tag": "TECHNIQUE",
     "body": [
      "Anthropic's reference implementation splits capability into three tools. The GUI tool (computer) covers mouse: mouse_move, left/right/middle click, double/triple click, left_click_drag, left_mouse_down/up; scroll in four directions with modifiers; keyboard: type (character by character, 12 ms interval to mimic real typing), key (combinations like Ctrl+C), hold_key; and perception actions: screenshot, cursor_position, wait.",
      "It is a clear action-space design, not a private protocol: any harness that translates screenshots, constraints, and results into the target model's format can drive the same loop with Claude, open-weight vision models, or self-hosted endpoints."
     ],
     "active": [
      "exec",
      "e4"
     ],
     "badges": {
      "exec": "mouse · keys · scroll"
     },
     "problem": "A model that understands a screenshot still needs a defined way to move the mouse and type."
    },
    {
     "title": "bash, file editing, and the speed cost",
     "short": "bash/editor",
     "tag": "EXAMPLE",
     "body": [
      "The bash tool is a persistent terminal session with a 120-second timeout; a sentinel string detects completion, and state persists across calls (after cd, the next call stays there). str_replace_editor edits by string matching — view, create, str_replace, insert, undo_edit — more precise than overwriting the whole file.",
      "Serial screenshot-recognize-think-click means 2-5 s per action, 1/3 to 1/5 of human speed. Experiment 6-8 runs either the Anthropic Computer Use Demo (Ubuntu desktop container) or browser-use with open-weight Qwen3-VL 32B Instruct via OpenRouter or self-hosted vLLM/SGLang."
     ],
     "active": [
      "exec",
      "model"
     ],
     "badges": {
      "exec": "2-5 s / action"
     },
     "problem": "Not everything is a click: commands and file edits need their own tools, and each screenshot-think-click cycle is slow."
    },
    {
     "title": "Grounding as multiple choice: Set-of-Mark",
     "short": "SoM",
     "tag": "TECHNIQUE",
     "body": [
      "Visual grounding asks 'Where is the search box?' Two families: turn it into a multiple-choice problem (number the elements; the model picks one) or predict raw coordinates. Multiple choice is easier — 'click [123]' instead of 'click the button at (350, 464)' — just as multiple-choice exam questions beat fill-in-the-blank.",
      "The original Set-of-Mark (Microsoft Research, 2023, to unlock GPT-4V grounding) is purely visual: segmentation models (SAM, SEEM) cut candidate regions, overlay numbers, and the system maps the chosen number to the region center. No DOM needed, so it works on native desktop apps and games — as long as segmentation finds the regions."
     ],
     "active": [
      "ground",
      "e2",
      "e3"
     ],
     "badges": {
      "ground": "click [123]"
     },
     "problem": "The model must say where to click, and naming exact coordinates is hard."
    },
    {
     "title": "Structured element indexing (browser-use)",
     "short": "DOM index",
     "tag": "SOLUTION",
     "body": [
      "When the UI exposes structure, annotation gets precise. browser-use (1) fetches the DOM and accessibility info through CDP (Chrome DevTools Protocol), (2) detects interactive elements, (3) assigns IDs and draws boxes on the screenshot, (4) generates a text list per ID. The model outputs an ID; the system clicks its center.",
      "It does not save tokens — annotation data is still sent — but it gives accurate, stable localization without segmentation misses and false positives. Boundary: works for web/Accessibility API; Canvas and games fall back to pure visual methods."
     ],
     "code": "[1] <input type=\"text\" placeholder=\"Search\" aria-label=\"Search\" />\n[2] <button id=\"submit-btn\" aria-label=\"Submit form\" />\n[3] <input type=\"text\" placeholder=\"Enter your name\" value=\"\" />\n[4] <a href=\"/docs\" aria-label=\"Documentation\" />",
     "active": [
      "ground",
      "obs",
      "e2"
     ],
     "badges": {
      "ground": "CDP → IDs"
     },
     "problem": "Segmentation-based marks can miss elements or add false positives."
    },
    {
     "title": "Coordinate prediction and resolution scaling",
     "short": "Coords",
     "tag": "PITFALL",
     "body": [
      "SeeClick and Claude's computer use predict coordinates directly, trained on massive screenshot-position datasets. But coordinates depend on the training resolution — Claude used XGA (1024×768), WXGA (1280×800), FWXGA (1366×768). A mismatch shifts predictions systematically, like measuring on a small map and applying it to a large one.",
      "Implement bidirectional scaling at the tool layer and pick the target by aspect ratio. A 2560×1440 (16:9) screen maps best to FWXGA: downscale (×0.53), the model outputs (683, 384), scale back (×1.87) to ≈ (1280, 720). Stretching 16:9 into 4:3 1024×768 compresses the image horizontally and biases every click."
     ],
     "code": "screen 2560x1440 (16:9) -> pick FWXGA 1366x768\ndownscale screenshot (x0.53, ImageMagick)\nmodel -> click(683, 384)\nscale up: (683*2560/1366, 384*1440/768) = (1280, 720)\nexecute with xdotool",
     "active": [
      "model",
      "exec",
      "e4"
     ],
     "badges": {
      "model": "(683, 384)",
      "exec": "(1280, 720)"
     },
     "problem": "Coordinate predictions shift systematically when the screen resolution differs from training."
    },
    {
     "title": "Choosing a grounding route",
     "short": "Choose",
     "tag": "SOLUTION",
     "body": [
      "If structured information is available, prioritize DOM/accessibility-tree indexing for the most accurate, stable localization. If not — Photoshop-like native apps, canvas/WebGL, games — use visual annotation (friendlier for general models without special training) or coordinate prediction (more direct for GUI-trained models). Both still struggle with small elements and dense interfaces.",
      "Experiment 6-9 uses Playwright + a multimodal model with SoM visualization saved before every decision: 'Open Google and query San Francisco weather' — select the numbered search box, type 'San Francisco weather today', submit, extract temperature and conditions."
     ],
     "active": [
      "ground"
     ],
     "badges": {
      "ground": "DOM first"
     },
     "problem": "With DOM indexing, visual marks and coordinates all available, which should an Agent use where?"
    },
    {
     "title": "Seeing animation and hearing sound",
     "short": "AOI",
     "tag": "TECHNIQUE",
     "body": [
      "So far perception assumed a static screen. Real screens play video, flash short-lived notifications, and carry meeting audio; an Agent that opens its eyes every 3-5 s with no ears misses what happens between frames.",
      "The fix is the observation interface, not the action interface: an Agent–computer observation interface (AOI) turns continuous observation into discrete events via screen keyframe capture (a small model screenshots only on meaningful change; once per second works well when changes are frequent), volume-gated speech transcription (recognize only when sound is present), and describing each screenshot as text that stays in context after the image leaves it."
     ],
     "changes": [
      {
       "t": "+",
       "text": "Keyframe capture on significant change"
      },
      {
       "t": "+",
       "text": "Volume-gated transcription — the Agent can hear"
      },
      {
       "t": "+",
       "text": "Screenshot → one-sentence text memory"
      }
     ],
     "active": [
      "obs",
      "e1",
      "screen"
     ],
     "badges": {
      "obs": "keyframes + audio"
     },
     "problem": "An Agent that looks every 3-5 s with no ears misses video, short notifications and meeting audio."
    },
    {
     "title": "World models: predict before you click",
     "short": "World model",
     "tag": "SOLUTION",
     "body": [
      "Observation does not remove planning latency. The OSWorld-Human efficiency study shows that even successful Agents take markedly more steps and wait longer than people. People predict what an action will do and only re-plan when the page departs from expectation. A world model maps desktop state (windows, focus, scroll, inputs, loading, permissions) + click/type/scroll/wait to the next state, enabling speculative execution.",
      "For 'create a Python file in VS Code and write hello world', predict the file tree and editor state on success first; for deleting a file, predict in an isolated desktop whether an irreversible confirmation dialog appears and ask the user. The goal is checkable state differences, not photorealistic screenshots. Photon-1 (Induction Labs, July 2026) pretrained with only 30,000 H200 GPU-hours, predicting discrete latent tokens of the next state."
     ],
     "active": [
      "wm",
      "e6",
      "model"
     ],
     "badges": {
      "wm": "speculative"
     },
     "problem": "Even successful Agents take more steps and wait longer than people, because they re-plan after every click."
    },
    {
     "title": "Mobile: ecosystem barriers beat tech",
     "short": "Mobile",
     "tag": "PITFALL",
     "body": [
      "On mobile, the action space typically uses accessibility APIs (Android's AccessibilityService) to read elements and issue taps or text. Touch changes coordinate meaning: the same (x, y) can be a tap, long press, or swipe start, so actions must name a gesture type. AndroidWorld (Chapter 7) benchmarks this.",
      "The real blocker is often business models. Phone makers tried letting assistants operate WeChat, Taobao, Alipay and hit platform restrictions. Apps monetize traffic and attention — ads, recommendations, impulse purchases — while an Agent ignores ads, heads for the goal, and leaves. That structural conflict is a bigger obstacle to consumer adoption than CAPTCHAs."
     ],
     "active": [
      "mobile"
     ],
     "down": [],
     "badges": {
      "mobile": "platform blocks"
     },
     "problem": "Why hasn't Computer Use taken over phones, where everyone already taps through apps?"
    },
    {
     "title": "Recap: click, then verify",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "Computer Use is a Perceive-Think-Act loop over a computer/bash/editor action space. Grounding prefers DOM indexing, falls back to SoM or coordinate prediction with aspect-ratio-aware scaling.",
      "AOIs let the Agent watch and listen between frames; world models let it predict and skip needless re-planning; on mobile, ecosystem conflicts dominate. Bottlenecks: efficiency, continuous visual understanding, and post-action state confirmation."
     ],
     "active": [
      "screen",
      "obs",
      "ground",
      "model",
      "exec",
      "wm",
      "e1",
      "e2",
      "e3",
      "e4",
      "e5",
      "e6"
     ],
     "pst": [
      [
       "Seeing ≠ completing the task",
       "Perceive-Think-Act loop, re-confirm"
      ],
      [
       "How does the model act?",
       "computer + bash + editor tools"
      ],
      [
       "Where to click?",
       "Set-of-Mark: grounding as multiple choice"
      ],
      [
       "Segmentation misses elements",
       "DOM / accessibility indexing"
      ],
      [
       "Coordinates shift with resolution",
       "Aspect-ratio-aware scaling"
      ],
      [
       "Misses what happens between frames",
       "AOI: keyframes + gated audio"
      ],
      [
       "Re-planning after every click",
       "World model predicts next state"
      ],
      [
       "Mobile apps block Agents",
       "Business-model conflict; no short-term fix"
      ]
     ]
    }
   ],
   "pst": true
  },
  {
   "id": "6.5",
   "title": "Robot Manipulation with XLeRobot",
   "subtitle": "Put the red cup in the tray, the yellow paper in the bin — then look again. Every action changes the next frame.",
   "minutes": 20,
   "level": "Advanced",
   "pages": "224-230",
   "stats": [
    {
     "icon": "flask-conical",
     "label": "EXPERIMENTS",
     "value": "5"
    },
    {
     "icon": "wrench",
     "label": "AGENT TOOLS",
     "value": "5"
    },
    {
     "icon": "gauge",
     "label": "LOW-LEVEL CONTROL",
     "value": "50-1000 Hz"
    },
    {
     "icon": "brain",
     "label": "VLA INFERENCE",
     "value": "1-10 Hz"
    }
   ],
   "learn": [
    "How teleoperation diagnoses whether hardware or algorithms are the bottleneck",
    "The layered control stack: goal, planning, skills, VLA, low-level control",
    "VLA action representations and the action-chunking trade-off",
    "What world models add — and why fresh observation remains the final truth",
    "Open-loop vs step-checked vs predictive execution, and sim-to-real transfer"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "user",
      "label": "Task goal",
      "sub": "tidy the desk",
      "icon": "user",
      "kind": "user",
      "x": 130,
      "y": 130
     },
     {
      "id": "planner",
      "label": "Planner",
      "sub": "long-horizon order",
      "icon": "list-checks",
      "kind": "llm",
      "x": 370,
      "y": 130,
      "at": 3
     },
     {
      "id": "skills",
      "label": "Skills",
      "sub": "pick · place · verify",
      "icon": "puzzle",
      "kind": "tool",
      "x": 610,
      "y": 130,
      "at": 3
     },
     {
      "id": "vla",
      "label": "VLA policy",
      "sub": "1-10 Hz",
      "icon": "brain",
      "kind": "model",
      "x": 840,
      "y": 130,
      "w": 130,
      "at": 3
     },
     {
      "id": "ctrl",
      "label": "Low-level\ncontrol",
      "sub": "50-1000 Hz · e-stop",
      "icon": "shield",
      "kind": "process",
      "x": 840,
      "y": 410,
      "w": 130,
      "at": 3
     },
     {
      "id": "arm",
      "label": "XLeRobot\narm",
      "sub": "real or simulated",
      "icon": "hand",
      "kind": "env",
      "x": 610,
      "y": 410
     },
     {
      "id": "cam",
      "label": "Camera",
      "sub": "fresh observation",
      "icon": "eye",
      "kind": "context",
      "x": 370,
      "y": 410
     },
     {
      "id": "wm",
      "label": "World model",
      "sub": "action → outcome",
      "icon": "sparkles",
      "kind": "memory",
      "x": 130,
      "y": 410,
      "at": 9
     }
    ],
    "edges": [
     {
      "id": "e1",
      "from": "user",
      "to": "planner",
      "label": "goal",
      "at": 3
     },
     {
      "id": "e2",
      "from": "planner",
      "to": "skills",
      "label": "next subtask",
      "at": 3,
      "bend": -70
     },
     {
      "id": "e3",
      "from": "skills",
      "to": "vla",
      "label": "pick(red_cup)",
      "at": 3,
      "bend": -70
     },
     {
      "id": "e4",
      "from": "vla",
      "to": "ctrl",
      "label": "action chunk",
      "at": 3
     },
     {
      "id": "e5",
      "from": "ctrl",
      "to": "arm",
      "label": "joint cmds",
      "at": 3
     },
     {
      "id": "e6",
      "from": "arm",
      "to": "cam",
      "label": "scene"
     },
     {
      "id": "e7",
      "from": "cam",
      "to": "planner",
      "label": "verify_state",
      "at": 3
     },
     {
      "id": "e8",
      "from": "planner",
      "to": "wm",
      "label": "candidates",
      "style": "dashed",
      "at": 9
     },
     {
      "id": "e9",
      "from": "wm",
      "to": "planner",
      "label": "predicted risk",
      "style": "dashed",
      "bend": -50,
      "at": 9
     }
    ],
    "groups": [
     {
      "id": "g1",
      "label": "PHYSICAL LOOP",
      "x": 290,
      "y": 350,
      "w": 640,
      "h": 120
     }
    ]
   },
   "steps": [
    {
     "title": "Every action changes the next frame",
     "short": "Problem",
     "tag": "PROBLEM",
     "body": [
      "The whole section uses one task: 'put the red cup in the tray, put the yellow scrap paper in the bin, then observe again and confirm the state of the desk.' Experiments 6-10 and 6-12 run on real XLeRobot hardware (arm, calibration, emergency stop, on-site observer); 6-11, 6-13, 6-14 are local-GPU simulations with the same goal, action semantics, and success conditions.",
      "Robotics is harder than answering about a picture: every action changes the next moment. A usable system must answer: (1) what task does the person want? (2) which subtask comes next? (3) what actions does the current skill emit? (4) after execution, does reality still match the plan?"
     ],
     "key": "The bottleneck is usually not another static QA benchmark but whether the model keeps closing the loop under limited perception and control bandwidth.",
     "active": [
      "user",
      "arm",
      "cam",
      "e6"
     ]
    },
    {
     "title": "Teleop first: the arm or the algorithm?",
     "short": "Teleop",
     "tag": "EXAMPLE",
     "body": [
      "Keep camera, arm, gripper, layout, and success conditions fixed, and let a human close the loop (keyboard, Xbox, Joy-Con, VR). A few-hundred-dollar XLeRobot arm completes the multi-step desk task under teleoperation — diagnostic evidence that for this task the hardware is not the bottleneck; the algorithm is. Humans naturally slow near the cup, fix a slipping grasp, re-look after a missed pinch, and check outcomes.",
      "Experiment 6-10 records camera, inputs, arm state, timing, failed grasps, retries; acceptance needs cup in tray, paper in bin, arm in a safe pose, no collision, no out-of-bounds motion. Experiment 6-11 adds an ideal controller in a 2D simulator (never misperceives) to measure the control ceiling: success rate, steps, path length."
     ],
     "active": [
      "user",
      "arm",
      "cam",
      "e6"
     ],
     "badges": {
      "user": "human teleop",
      "arm": "few hundred $"
     },
     "problem": "When a robot fails the desk task, is the cheap arm or the algorithm to blame?"
    },
    {
     "title": "Separate work by timescale",
     "short": "Layers",
     "tag": "TECHNIQUE",
     "body": [
      "Task goal (minutes): 'put the cup and the paper away'. Long-horizon planning (seconds-minutes): cup, then paper, then check. Basic skills (~1-3 s): pick(red_cup), place(red_cup, tray). VLA / skill policy (~1-10 Hz inference): a short motion of the gripper. Low-level control and safety (~50-1000 Hz): joint or end-effector commands, speed limits, emergency stop.",
      "Keep 'task order' and 'the action right now' separate, or high-level latency drags down control and control floods the planner with detail. For XLeRobot the model never emits arbitrary joint angles; it selects bounded skills (pick, place, verify_state, stop) that a calibrated, speed-limited executor with timeouts turns into motion."
     ],
     "code": "Task goal          minutes      'put cup and paper away'\nPlanning           s - min      cup -> paper -> check\nSkills             ~1-3 s       pick(red_cup), place(...)\nVLA / skill policy ~1-10 Hz     short gripper motion\nLow-level control  ~50-1000 Hz  joints, speed limit, e-stop",
     "active": [
      "user",
      "planner",
      "skills",
      "vla",
      "ctrl",
      "e1",
      "e2",
      "e3",
      "e4",
      "e5"
     ],
     "problem": "High-level latency drags down control, and control detail floods the planner."
    },
    {
     "title": "Long-horizon planning with checkpoints",
     "short": "Planning",
     "tag": "SOLUTION",
     "body": [
      "'Tidy up the desk' cannot go straight to an action model. The planner lists objects and goals, decides order, and writes start condition, completion condition, and risk limits per step: handle the red cup → clear the yellow paper → check the desk. 'Handle the red cup' becomes pick(red_cup) → place(red_cup, tray) → verify_state().",
      "Each skill is a checkpoint: a failed grasp retries only that step; if someone moves an object or the goal changes, only affected later steps are replanned. Tools stay simple: one call does one thing, fixed range of motion, a timeout, and immediate re-observation."
     ],
     "code": "handle red cup -> clear yellow paper -> check desk\n\npick(red_cup) -> place(red_cup, tray) -> verify_state()",
     "active": [
      "planner",
      "skills",
      "cam",
      "e2",
      "e7"
     ],
     "badges": {
      "planner": "checkpoint"
     },
     "problem": "'Tidy up the desk' cannot go straight to an action model, and one failed grasp shouldn't restart everything."
    },
    {
     "title": "An Agent drives the real arm",
     "short": "Exp 6-12",
     "tag": "EXAMPLE",
     "body": [
      "Experiment 6-12 keeps 6-10's hardware, layout, instruction, and success conditions, replacing the human with an Agent. An embodied reasoning model such as Gemini Robotics-ER 1.5 observes and plans via a RoboCrew-style loop exposing only five tools: observe_scene, pick, place, verify_state, stop.",
      "After every skill it must re-observe and check the postcondition; a failed grasp may only retry the current skill; it must call stop if the user says stop, an object leaves the workspace, or state cannot be confirmed. It cannot emit joint angles or skip a real check because it said 'done'. The human may only start, e-stop, and supervise — so 6-10 vs 6-12 isolates what the model loop still lacks."
     ],
     "changes": [
      {
       "t": "-",
       "text": "Human operator"
      },
      {
       "t": "+",
       "text": "observe_scene · pick · place · verify_state · stop"
      }
     ],
     "active": [
      "planner",
      "skills",
      "cam",
      "arm",
      "e2",
      "e7"
     ],
     "badges": {
      "planner": "Gemini Robotics-ER 1.5"
     },
     "problem": "Can a model loop replace the human teleoperator, and what does it still lack?"
    },
    {
     "title": "VLA: how a skill actually moves",
     "short": "VLA",
     "tag": "TECHNIQUE",
     "body": [
      "Vision-Language-Action: current observation + skill instruction → action. The planner submits pick(red_cup); the VLA decides the approach direction, when the gripper closes, and the lift trajectory. The executor re-photographs; only once the cup is confirmed held may place(red_cup, tray) follow. A tool call defines the desired state change; the VLA realizes it through continuous motion.",
      "RT-2 and OpenVLA cut actions into discrete tokens emitted like text; π₀ produces continuous, smooth trajectories. Tokens combine more easily with language models; continuous trajectories express smooth motion better. The real trade-off is action representation, not merely model size."
     ],
     "active": [
      "vla",
      "skills",
      "e3"
     ],
     "badges": {
      "vla": "tokens vs π₀"
     },
     "problem": "A pick(red_cup) call names the desired state change, not the motion that achieves it."
    },
    {
     "title": "Action chunking: smooth vs. reactive",
     "short": "Chunking",
     "tag": "PITFALL",
     "body": [
      "A large model runs 1-10 inferences per second; a controller updates tens to thousands of times per second. Action chunking: the model generates a short segment of future actions, a control thread executes it at high rate, and the model prepares the next chunk in the background — hiding inference wait inside execution.",
      "The cost: longer chunks mean smoother motion but fewer new frames seen. If the cup is knocked while XLeRobot reaches for it, the arm may still execute actions generated from the old frame."
     ],
     "key": "Action chunking is a trade-off between smoothness and reaction speed, not free acceleration.",
     "active": [
      "vla",
      "ctrl",
      "arm",
      "e4",
      "e5"
     ],
     "down": [
      "e6"
     ],
     "badges": {
      "arm": "cup knocked!"
     },
     "problem": "A model infers 1-10 times per second, while a controller may update tens to thousands of times."
    },
    {
     "title": "The limits of VLAs",
     "short": "VLA limits",
     "tag": "PITFALL",
     "body": [
      "Limited training data: robot demos are far scarcer than internet text and images — seeing the word 'cup' is not seeing cups of every material and friction. Imitation without consequence: behaviour cloning learns 'what the demonstrator did next', never 'what will this action cause'. Robots differ: DoF, frames, grippers, and actuator latencies vary, so actions do not transfer. Observations go stale once a chunk starts.",
      "Knowing what a cup is does not mean knowing how friction, contact, liquid sloshing, and a power cable change the future. A VLA answers 'what to do now'; another model must judge 'what may happen afterwards'."
     ],
     "active": [
      "vla"
     ],
     "dim": [
      "user",
      "planner"
     ],
     "badges": {
      "vla": "what now?"
     },
     "problem": "Why can't a VLA alone handle a cup it has never seen, or foresee what its action will cause?"
    },
    {
     "title": "World models: action-outcome predictors",
     "short": "World model",
     "tag": "SOLUTION",
     "body": [
      "A world model learns: current state + candidate action → predicted next state → compare candidates → choose, replan, or stop safely. It must understand state, predict outcomes of different actions, and pass predictions to the planner. Video-describing VLMs or frame generators are not automatically robot world models. V-JEPA 2 predicts in internal state; World-Action Models learn action-to-future-observation; both can work alongside a VLA.",
      "Uses: before acting (compare grasp/push/wait), during execution (divergence → shorten, stop, replan), and in training (learn transitions from video, sim, failures). If the yellow paper is under the red cup, compare 'grab paper first', 'move cup first', 'approach from another side'. Error grows with horizon, and 'can generate video' (e.g. Genie 3, Cosmos) ≠ 'can guide robot action'."
     ],
     "key": "Prediction informs the choice; the real camera observation remains the final truth.",
     "active": [
      "wm",
      "planner",
      "e8",
      "e9"
     ],
     "badges": {
      "wm": "paper under cup?"
     },
     "problem": "A VLA answers 'what to do now' but cannot judge what may happen afterwards."
    },
    {
     "title": "Open-loop vs. checked vs. predictive",
     "short": "Exp 6-13",
     "tag": "EXAMPLE",
     "body": [
      "Experiment 6-13 moves 6-12's task, state, success conditions, and five tools into a simulator with occasional recoverable grasp failures. Open-loop generates the full sequence once and never re-observes; step-by-step checking re-reads state after every pick/place and retries only the current skill; predictive execution adds a short-horizon world model to rank candidate skills.",
      "It compares success rate, tool-call overhead, and recovery, requiring every success to be confirmed by a fresh verify_state. The lesson: open-loop carries one local failure to the end; step checking recovers; prediction helps rank — but completion is decided by environment feedback."
     ],
     "active": [
      "planner",
      "skills",
      "vla",
      "ctrl",
      "arm",
      "cam",
      "wm",
      "e7"
     ],
     "badges": {
      "cam": "verify_state"
     },
     "problem": "Does checking or predicting actually beat generating the whole action sequence once?"
    },
    {
     "title": "From simulation to a real robot",
     "short": "Sim2real",
     "tag": "PITFALL",
     "body": [
      "Stable in sim does not mean success on the real XLeRobot. Real deployment brings different backgrounds, lighting, camera positions, occlusion, friction, sensor noise, and actuator latency; big enough gaps break motions learned in simulation.",
      "Experiment 6-14 trains four visual policies of identical structure — fixed scene, varied background, varied object appearance, and all of background + appearance + lighting + noise — and tests each in the original and a changed environment. It asks a narrow question: does widening visual variation during training help adapt to a new camera view? Real deployment still needs camera calibration, actuator tests, and a full safety loop."
     ],
     "active": [
      "cam",
      "arm",
      "vla"
     ],
     "badges": {
      "cam": "new lighting"
     },
     "problem": "Lighting, friction, noise and latency on the real robot can break motions that were stable in simulation."
    },
    {
     "title": "Recap: close the physical loop",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "Teleop and an ideal simulator show the ceiling; the gap is algorithmic. Layer the stack by timescale; plan with checkpoints; expose bounded skills; let a VLA realize them with chunked actions that trade smoothness for reactivity.",
      "World models rank candidate actions, but success is always confirmed by a fresh observation; sim-to-real needs visual variation plus real calibration and safety."
     ],
     "active": [
      "user",
      "planner",
      "skills",
      "vla",
      "ctrl",
      "arm",
      "cam",
      "wm",
      "e1",
      "e2",
      "e3",
      "e4",
      "e5",
      "e6",
      "e7"
     ],
     "pst": [
      [
       "Every action changes the next frame",
       "Keep closing the loop"
      ],
      [
       "Hardware or algorithm?",
       "Teleop + ideal simulator set the ceiling"
      ],
      [
       "Planning and control interfere",
       "Layer the stack by timescale"
      ],
      [
       "Long tasks, local failures",
       "Plan with checkpoints, bounded skills"
      ],
      [
       "Turning a skill into motion",
       "VLA: tokens vs continuous trajectories"
      ],
      [
       "Inference slower than control",
       "Action chunking (smooth vs reactive)"
      ],
      [
       "VLA can't foresee consequences",
       "World model ranks candidate actions"
      ],
      [
       "Open-loop carries failures to the end",
       "Re-observe; fresh verify_state decides"
      ],
      [
       "Sim success ≠ real success",
       "Visual variation + real calibration"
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
    "q": "According to the chapter, what kind of thing is turn-taking?",
    "options": [
     "A convention of the model and its interface",
     "A hard requirement of every LLM architecture",
     "A safety mechanism against runaway actions",
     "A fixed property of the real environment"
    ],
    "answer": 0,
    "why": "Turn-taking comes from synchronous interfaces; the real world keeps changing while the model thinks, and native async (e.g. GPT-6 Astra) relaxes it."
   },
   {
    "q": "Why did PineClaw need a Channel mechanism instead of relying on OpenClaw's Heartbeat?",
    "options": [
     "Cron expressions cannot express weekdays",
     "Polling may notice an OTP request too late",
     "Heartbeat cannot send images to the user",
     "Hooks are disabled for third-party code"
    ],
    "answer": 1,
    "why": "Time-driven polling delays third-party events; a real-time push path is needed when the user must respond within seconds during a call."
   },
   {
    "q": "While waiting for a search result, the user adds 'only show results from the last month'. Which strategy fits?",
    "options": [
     "Parallel processing",
     "Queued processing",
     "Cancel the search",
     "Ignore the message"
    ],
    "answer": 1,
    "why": "It is routine and related: it is queued and appended together with the tool result, avoiding an extra round trip."
   },
   {
    "q": "In the synchronous-compatibility approach, what happens when the user interrupts while a tool is still running?",
    "options": [
     "The pending tool result is recorded as a full success",
     "The whole trajectory is discarded and restarted",
     "The interruption waits until the tool finishes",
     "An 'unfinished' placeholder result is inserted first"
    ],
    "answer": 3,
    "why": "Rule 3: a placeholder keeps the call/result pairing valid; the real result later arrives as a new event with a task ID."
   },
   {
    "q": "Why rename phone_call to initiate_phone_call?",
    "options": [
     "To signal it starts a task that completes via events",
     "To make the call block synchronously until done",
     "To reduce the tokens spent on the tool name",
     "To satisfy the model provider's verb-first naming rules"
    ],
    "answer": 0,
    "why": "Decoupling initiation from completion and signaling it in the name helps the model infer async semantics."
   },
   {
    "q": "What is the approximate idle best/worst latency of a serial cascaded voice pipeline for a short reply?",
    "options": [
     "50 ms / 200 ms",
     "234 ms / 500 ms",
     "950 ms / 2300 ms",
     "3000 ms / 8000 ms"
    ],
    "answer": 2,
    "why": "VAD + ASR + LLM TTFT + generation + TTS add up to about 0.9-2.3 s with no load; queueing multiplies this by 2-5x."
   },
   {
    "q": "What is the main remaining limitation of end-to-end Omni voice models?",
    "options": [
     "They still rely on VAD-based turn detection",
     "They cannot generate audio output directly",
     "They are unable to call any external tools",
     "They discard all emotion and tone information"
    ],
    "answer": 0,
    "why": "Omni keeps paralinguistics but remains turn-based; a pause while reading digits can be mistaken for end of turn."
   },
   {
    "q": "A 2560x1440 screen is used with Claude computer use. Which target resolution should screenshots be scaled to?",
    "options": [
     "WXGA 1280x800",
     "FWXGA 1366x768",
     "XGA 1024x768",
     "Native 2560x1440"
    ],
    "answer": 1,
    "why": "FWXGA has the closest aspect ratio to 16:9; a model output (683, 384) maps back to about (1280, 720)."
   },
   {
    "q": "What does teleoperating XLeRobot successfully on the desk task demonstrate?",
    "options": [
     "Simulation is no longer needed for training it",
     "The current VLA policy is already sufficient",
     "Hardware isn't the bottleneck; the algorithm is",
     "Low-cost arms can handle any home environment"
    ],
    "answer": 2,
    "why": "Fixing the hardware and swapping in a human operator shows the arm clears the task's thresholds; the missing pieces are closed-loop abilities."
   },
   {
    "q": "What is the core trade-off of VLA action chunking?",
    "options": [
     "Cost vs. safety certification",
     "Token count vs. image pixel count",
     "Accuracy vs. parameter count",
     "Smoothness vs. reaction speed"
    ],
    "answer": 3,
    "why": "Longer chunks hide inference latency and move smoothly, but the arm may keep executing actions based on a stale frame."
   }
  ],
  "thought": [
   "If event priority itself requires semantic understanding, who should judge urgency — a rules engine or another LLM call? What does each cost?",
   "With 20 backlogged events (10 tool results, 5 user messages, 5 system alerts), how would you order and format them so the model misses nothing?",
   "When should an Agent act through its own virtual identity versus directly operating the user's personal accounts?",
   "End-to-end voice models merge ASR-LLM-TTS and are hard to debug. How would you design observability for an end-to-end voice Agent?",
   "Should an Agent's 'thinking while speaking' (e.g. Step-Audio R1's MPS) mimic human fillers, premature statements, and self-correction?",
   "When SoM or DOM annotations are incomplete for non-standard or dynamic controls, should Computer Use fall back to coordinate prediction?",
   "How does low-quality teleoperation data from unskilled operators affect VLA training, and how could it be filtered automatically during collection?",
   "Over the next five years, should Agents favor stronger unified models or separate, replaceable fast-interaction and deep-reasoning models? Weigh latency, observability, upgrade pace, and risk.",
   "Should Computer Use bet on a purely visual approach or maintain both structured (DOM/accessibility) and visual paths? What are the costs and benefits?",
   "How can action chunking keep its efficiency while still responding when the environment changes mid-execution?",
   "How can risk classification, reversible operations, state verification, permissions, and safe stopping keep fast interaction from causing irreversible consequences in voice, Computer Use, and robotics?",
   "Pick one primitive (wake-up, safe point, cancellation, preemption, fast/slow separation) and compare its implementation in event-driven processing versus robot action chunking. What drives the difference?"
  ]
 },
 "cheatsheet": [
  {
   "term": "Three expansion directions",
   "def": "Content (Ch. 2-5), modality (form: voice, screen, joints), and timing (rhythm: pushed, interruptible, preemptible)."
  },
  {
   "term": "Turn-taking is a convention",
   "def": "It belongs to the interface, not the world; mail, interruptions, and moved cups do not wait for the model."
  },
  {
   "term": "Event stream + safe points",
   "def": "Model all inputs as structured events (source, channel, content, context); synchronous interfaces consume them only at safe points."
  },
  {
   "term": "Cancel / Queue / Parallel",
   "def": "Urgent → force an early safe point; routine → batch with the next tool result; independent light query → answer in a parallel session."
  },
  {
   "term": "Placeholder, never fake",
   "def": "On interruption, mark an unfinished tool result explicitly; the real result arrives later as an event with a task ID."
  },
  {
   "term": "Task handles",
   "def": "initiate_X returns a task ID now; completion arrives as events — the name itself should say 'async'."
  },
  {
   "term": "Native async ≠ reliability",
   "def": "Async tools and mid-turn steering let messages arrive; the runtime still owns execution, cancellation, and state."
  },
  {
   "term": "Voice latency",
   "def": "Cascade ≈ 0.95-2.3 s idle and 2-5x under load (S/(1−ρ)); streaming ASR, speculative LLM, and incremental TTS overlap stages."
  },
  {
   "term": "Fast/slow separation",
   "def": "A fast foreground keeps conversation alive while a swappable slow background reasons — ranked #1 on τ³-Voice (Pine AI, Aug 2026)."
  },
  {
   "term": "Grounding priority",
   "def": "DOM/accessibility indexing first; otherwise SoM visual marks or coordinate prediction with aspect-ratio-matched scaling."
  },
  {
   "term": "Robot control stack",
   "def": "Goal → plan → bounded skills → VLA (1-10 Hz) → low-level control (50-1000 Hz); never let the model emit raw joint angles."
  },
  {
   "term": "Fresh observation is truth",
   "def": "Action chunking trades smoothness for reactivity; world models rank options, but success is confirmed only by a new observation."
  }
 ]
});
