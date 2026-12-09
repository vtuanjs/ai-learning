COURSE.register({
 "num": 7,
 "title": "Evaluating Agents",
 "fullTitle": "Evaluating Agents",
 "lessons": [
  {
   "id": "7.1",
   "title": "Anatomy of a τ²-bench Task",
   "subtitle": "One telecom ticket already poses every question an evaluation set must answer.",
   "minutes": 14,
   "level": "Intermediate",
   "pages": "233-237",
   "stats": [
    {
     "icon": "layers",
     "label": "TASK PARTS",
     "value": "4"
    },
    {
     "icon": "list-checks",
     "label": "SCORING LAYERS",
     "value": "4"
    },
    {
     "icon": "users",
     "label": "CONTROLLERS",
     "value": "2"
    },
    {
     "icon": "trophy",
     "label": "REWARD",
     "value": "?"
    }
   ],
   "learn": [
    "Why you evaluate the model + Harness combination, and how a model swap experiment separates the two",
    "The four components of a τ²-bench task definition and the design decision behind each",
    "How dual control lets the simulated user change the environment with its own tools",
    "Why a binary reward of 1.0 can still hide a policy violation"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "task",
      "label": "Task File",
      "sub": "tasks_small.json",
      "icon": "file-text",
      "kind": "data",
      "shape": "doc",
      "x": 500,
      "y": 110
     },
     {
      "id": "user",
      "label": "User Sim",
      "sub": "John Smith, in France",
      "icon": "users",
      "kind": "user",
      "shape": "people",
      "x": 160,
      "y": 270,
      "at": 2
     },
     {
      "id": "agent",
      "label": "Agent",
      "sub": "under evaluation",
      "icon": "bot",
      "kind": "llm",
      "x": 840,
      "y": 270,
      "at": 2
     },
     {
      "id": "device",
      "label": "Device State",
      "sub": "airplane ON, roaming OFF",
      "icon": "phone",
      "kind": "env",
      "x": 160,
      "y": 440,
      "at": 4
     },
     {
      "id": "carrier",
      "label": "Carrier DB",
      "sub": "C1001 · L1001-L1003",
      "icon": "database",
      "kind": "data",
      "shape": "cyl",
      "x": 840,
      "y": 440,
      "at": 4
     },
     {
      "id": "verifier",
      "label": "Verifier",
      "sub": "4 layers + reward_basis",
      "icon": "list-checks",
      "kind": "eval",
      "x": 500,
      "y": 440,
      "at": 5
     }
    ],
    "edges": [
     {
      "id": "e_tu",
      "from": "task",
      "to": "user",
      "label": "user_scenario",
      "at": 2
     },
     {
      "id": "e_ta",
      "from": "task",
      "to": "agent",
      "label": "ticket",
      "at": 2
     },
     {
      "id": "e_ua",
      "from": "user",
      "to": "agent",
      "label": "multi-turn dialogue",
      "bend": -30,
      "at": 2
     },
     {
      "id": "e_ud",
      "from": "user",
      "to": "device",
      "label": "toggle tools",
      "at": 4
     },
     {
      "id": "e_ac",
      "from": "agent",
      "to": "carrier",
      "label": "DB tools",
      "at": 4
     },
     {
      "id": "e_dv",
      "from": "device",
      "to": "verifier",
      "label": "env_assertions",
      "style": "dashed",
      "at": 5
     },
     {
      "id": "e_cv",
      "from": "carrier",
      "to": "verifier",
      "style": "dashed",
      "at": 5
     }
    ],
    "groups": [
     {
      "id": "g_env",
      "label": "SHARED ENVIRONMENT (DUAL CONTROL)",
      "x": 70,
      "y": 380,
      "w": 860,
      "h": 130,
      "at": 4
     }
    ]
   },
   "steps": [
    {
     "title": "Building an Agent doesn't mean it works",
     "short": "Problem",
     "tag": "PROBLEM",
     "body": [
      "Building an Agent does not mean it works. Developers face choices with no obvious right answer: which model, which tools, how to structure the knowledge base and memory, how to organize prompts and Skills, what constraints the Harness needs. Comparative experiments (change one variable) and ablation experiments (disable one component) put these on a scientific footing — you can't improve what you don't measure.",
      "The object of evaluation is the model plus the Harness. The model swap experiment holds the Harness constant and swaps a stronger or weaker model: if a stronger model doesn't raise the score, the Harness is the bottleneck; if scores swing sharply with model capability, the model dominates. Ablation instead locates which part inside the Harness matters."
     ],
     "key": "A full run on your own evaluation set is the only basis for upgrade decisions — a model that wins public benchmarks may regress on your task. It even enables “building products for future models”: launch when a new model clears the bar.",
     "changes": [
      {
       "t": "+",
       "text": "Four stages: define success, source tasks, verify, decide"
      }
     ],
     "active": [
      "task"
     ]
    },
    {
     "title": "The user's knowledge boundary is a field",
     "short": "known_info",
     "tag": "EXAMPLE",
     "body": [
      "The telecom task from Sierra's open-source τ²-bench gives the Agent a ticket: John Smith, 555-123-2002, abroad in France, sees 'No Service'; resolved only when the speed test returns excellent; will refuel 2.0 GB if needed.",
      "The simulator's known_info holds only three facts: name, phone number, country. The real causes — airplane mode on, data roaming off — are not there, so the user cannot volunteer them. Progressive information disclosure is implemented in the task definition itself, not by a prompt saying “don't reveal everything at once.” Clarifying a vague request (“I can't get online”) is part of what the Agent must do."
     ],
     "code": "\"known_info\": \"You are John Smith with phone\n  number 555-123-2002. You are currently\n  abroad in France.\",\n\"unknown_info\": null",
     "active": [
      "task",
      "user",
      "e_tu",
      "e_ta"
     ],
     "badges": {
      "user": "knows 3 facts"
     },
     "problem": "Real users don't volunteer the cause of a fault, so a simulated user must not either."
    },
    {
     "title": "A behavioral spec, not a script of lines",
     "short": "Spec",
     "tag": "TECHNIQUE",
     "body": [
      "task_instructions carries three constraints: an emotional setting (mild frustration after the first failed attempt), an acceptance criterion (only an excellent speed test counts; poor, fair and good are rejected), and a grounding requirement — every answer about the device must come from a tool call: “Never make up the results of tool calls.”",
      "Grounding is the most consequential. Without it, the simulated user follows the Agent's lead and confirms the problem is fixed, and the evaluation degenerates into two models agreeing with each other."
     ],
     "key": "A user simulator without grounding turns evaluation into two LLMs politely agreeing.",
     "active": [
      "user",
      "e_ua"
     ],
     "badges": {
      "user": "grounded"
     },
     "problem": "A simulated user that follows the Agent's lead will confirm a fix that never happened."
    },
    {
     "title": "Initial state is partitioned by side",
     "short": "Init state",
     "tag": "TECHNIQUE",
     "body": [
      "initialization_actions resets both sides before the run. env_type is either user or assistant: turn_airplane_mode_on and turn_roaming_off act on the user's handset; enable_roaming on customer C1001 / line L1002 acts on the carrier side.",
      "This partition shapes the fault: roaming is provisioned at the carrier but off on the phone, so an Agent querying the database sees “configuration normal.” The fault sits on the side the database cannot see — only guiding the user to check surfaces it."
     ],
     "changes": [
      {
       "t": "+",
       "text": "user: airplane mode ON, roaming OFF"
      },
      {
       "t": "+",
       "text": "assistant: enable_roaming(C1001, L1002)"
      }
     ],
     "active": [
      "device",
      "carrier",
      "e_ud",
      "e_ac"
     ],
     "badges": {
      "carrier": "looks normal",
      "device": "real fault"
     },
     "problem": "How do you plant a fault that the Agent cannot find just by querying its own database?"
    },
    {
     "title": "Four scoring layers, one counted",
     "short": "Scoring",
     "tag": "TECHNIQUE",
     "body": [
      "evaluation_criteria defines four layers: env_assertions check final state (mobile data on, speed ≥ 200 Mbps and excellent); actions check that key actions happened and which side performed them (toggle_airplane_mode, requestor must be user); communicate_info and nl_assertions check whether necessary information reached the user.",
      "This task's reward_basis is [\"ENV_ASSERTION\"]: the other layers are computed and recorded but do not enter the reward. The scoring basis is declared per task, not fixed globally."
     ],
     "code": "\"env_assertions\": [\n  { \"func_name\": \"assert_mobile_data_status\", \"expected_status\": true },\n  { \"func_name\": \"assert_internet_speed\",\n    \"expected_speed\": 200, \"expected_desc\": \"excellent\" } ],\n\"reward_basis\": [\"ENV_ASSERTION\"]",
     "active": [
      "verifier",
      "e_dv",
      "e_cv"
     ],
     "badges": {
      "verifier": "ENV_ASSERTION only"
     },
     "problem": "What exactly counts as success for this ticket, and which checks enter the reward?"
    },
    {
     "title": "The run: a wrong turn, then dual control",
     "short": "Trajectory",
     "tag": "EXAMPLE",
     "body": [
      "The Agent looks up C1001 and queries L1001, L1002, L1003. At message 17 it wrongly concludes “555-123-2002 is not among your active lines” — based on querying L1001 alone. After the user insists, it queries L1002 and matches.",
      "At message 30 the user — not the Agent — calls check_network_status() and check_status_bar(): Airplane Mode ON, no_service, Data Roaming No. That is dual control: the simulated user owns its own tool set (check_status_bar, toggle_airplane_mode, reseat_sim_card, run_speed_test). The user turns off airplane mode and on roaming (35, 37); the speed test returns 275 Mbps, Excellent (46)."
     ],
     "stats": [
      null,
      null,
      null,
      "1.0"
     ],
     "active": [
      "user",
      "device",
      "e_ud",
      "e_ua"
     ],
     "badges": {
      "user": "msg 30: checks phone",
      "device": "275 Mbps"
     },
     "problem": "What does a real run look like when both the Agent and the user hold tools?"
    },
    {
     "title": "Full marks, yet a policy violation",
     "short": "Hidden flaw",
     "tag": "PITFALL",
     "body": [
      "The telecom policy opens with “You should only make one tool call at a time,” yet in message 4 the Agent issued get_customer_by_phone and get_customer_by_name in one turn. The verifier didn't flag it because reward_basis looks only at final state.",
      "This isn't an oversight in τ²-bench: it is the inherent price of a binary reward, trading process granularity for a single number comparable across models. Production evaluation usually needs more — not just whether the outcome is right, but where the problem lies."
     ],
     "active": [
      "agent",
      "verifier"
     ],
     "badges": {
      "agent": "2 calls in msg 4",
      "verifier": "reward = 1.0"
     },
     "problem": "A run that scores 1.0 can still break the policy it was given."
    },
    {
     "title": "The failed run: evidence ignored",
     "short": "Failure",
     "tag": "PITFALL",
     "body": [
      "In a failed task, the user's number was 555-123-2002 but the Agent settled on L1001 and reasoned from its 3.2/5 GB usage. get_details_by_id(L1001) explicitly returned 555-123-2001; the Agent read it but did not revise, spent dozens of messages on unrelated diagnostics, and escalated to a human.",
      "It did guide the user to turn off data saver (a verified user-side action), but the wrong line meant the 2 GB top-up never happened, and all three final-state assertions failed. The correcting evidence was already in context — the Agent never revisited its conclusion."
     ],
     "stats": [
      null,
      null,
      null,
      "0"
     ],
     "down": [
      "e_ac"
     ],
     "active": [
      "agent",
      "carrier"
     ],
     "badges": {
      "agent": "stuck on L1001"
     },
     "problem": "Why does a failed run fail when the correcting evidence is already in context?"
    },
    {
     "title": "Recap: one task, every question",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "A τ²-bench task packages known information, task instructions, initial state and success conditions. Knowledge boundaries are fields, the simulator gets a grounded behavioral spec, state is split between user and Agent, and scoring layers are aggregated per task.",
      "This single task already raises what counts as success, where tasks come from, who verifies, and how a score becomes a decision — the rest of the chapter takes these in turn."
     ],
     "active": [
      "task",
      "user",
      "agent",
      "device",
      "carrier",
      "verifier"
     ],
     "pst": [
      [
       "Does the Agent actually work?",
       "Evaluate model + Harness; swap models"
      ],
      [
       "Users don't volunteer the cause",
       "known_info as a knowledge boundary"
      ],
      [
       "Simulator agrees with the Agent",
       "Grounded behavioral spec"
      ],
      [
       "Fault visible from the database",
       "Initial state partitioned by side"
      ],
      [
       "What counts as success?",
       "Four layers, reward_basis per task"
      ],
      [
       "Only the Agent can act",
       "Dual control: the user has tools too"
      ],
      [
       "1.0 hides a policy violation",
       "Production evals must also locate the fault"
      ],
      [
       "Evidence read but ignored",
       "Inspect failed trajectories"
      ]
     ]
    }
   ],
   "pst": true
  },
  {
   "id": "7.2",
   "title": "Defining Success: Pass@k vs Pass^k",
   "subtitle": "Can it occasionally work a miracle — or can it deliver every single time?",
   "minutes": 10,
   "level": "Intermediate",
   "pages": "237-239",
   "stats": [
    {
     "icon": "target",
     "label": "SINGLE-RUN p",
     "value": "0.6"
    },
    {
     "icon": "sparkles",
     "label": "PASS@5",
     "value": "—"
    },
    {
     "icon": "shield",
     "label": "PASS^5",
     "value": "—"
    }
   ],
   "learn": [
    "Why a 0.8 success rate means nothing without the business context",
    "Pass@k and Best@k as capability ceilings for the 'technical wonder' phase",
    "Pass^k as the reliability metric real businesses need",
    "How to compute both from p, and how to define the k attempts honestly"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "task",
      "label": "Same Task",
      "sub": "single-run rate p",
      "icon": "target",
      "kind": "data",
      "x": 130,
      "y": 280
     },
     {
      "id": "runs",
      "label": "k Runs",
      "sub": "independent attempts",
      "icon": "repeat",
      "kind": "process",
      "x": 360,
      "y": 280
     },
     {
      "id": "passat",
      "label": "Pass@k",
      "sub": "≥ 1 run passes",
      "icon": "sparkles",
      "kind": "model",
      "x": 610,
      "y": 140,
      "at": 2
     },
     {
      "id": "best",
      "label": "Best@k",
      "sub": "best continuous score",
      "icon": "trophy",
      "kind": "model",
      "shape": "chip",
      "x": 610,
      "y": 260,
      "at": 2
     },
     {
      "id": "passk",
      "label": "Pass^k",
      "sub": "all k runs pass",
      "icon": "shield",
      "kind": "eval",
      "x": 610,
      "y": 420,
      "at": 5
     },
     {
      "id": "wonder",
      "label": "Wonder Demos",
      "sub": "compiler, vuln, Manus",
      "icon": "lightbulb",
      "kind": "user",
      "x": 860,
      "y": 140,
      "at": 3
     },
     {
      "id": "biz",
      "label": "Business Ops",
      "sub": "refunds, payments",
      "icon": "scale",
      "kind": "warn",
      "x": 860,
      "y": 420,
      "at": 5
     }
    ],
    "edges": [
     {
      "id": "e1",
      "from": "task",
      "to": "runs",
      "label": "run k×"
     },
     {
      "id": "e2",
      "from": "runs",
      "to": "passat",
      "label": "any",
      "at": 2
     },
     {
      "id": "e3",
      "from": "runs",
      "to": "best",
      "label": "max",
      "style": "dashed",
      "at": 2
     },
     {
      "id": "e4",
      "from": "passat",
      "to": "wonder",
      "at": 3
     },
     {
      "id": "e5",
      "from": "runs",
      "to": "passk",
      "label": "every",
      "at": 5
     },
     {
      "id": "e6",
      "from": "passk",
      "to": "biz",
      "at": 5
     }
    ],
    "groups": []
   },
   "steps": [
    {
     "title": "0.8 says nothing by itself",
     "short": "Problem",
     "tag": "PROBLEM",
     "body": [
      "The previous section's run passed four of five tasks. For a refund customer-service Agent, 0.8 means one user in five does not get the refund they are owed. For a security Agent hunting vulnerabilities, four out of five is quite respectable.",
      "The difference is how high a success rate the business scenario demands. So before counting anything, decide what 'success' must mean for this deployment."
     ],
     "active": [
      "task",
      "runs",
      "e1"
     ]
    },
    {
     "title": "Technical wonders: Pass@k",
     "short": "Pass@k",
     "tag": "TECHNIQUE",
     "body": [
      "Many models and Agents are still in the technical-wonder phase: a capability ceiling shown under many attempts, a generous time budget and human selection. One success proves it's possible in principle.",
      "That is Pass@k: run the same task k times, count it passed if at least one run passes. When the output is a continuous score, take the best run — Best@k."
     ],
     "active": [
      "passat",
      "best",
      "e2",
      "e3"
     ],
     "problem": "How do we credit an Agent that can succeed in principle but not every time?"
    },
    {
     "title": "What a ceiling looks like",
     "short": "Ceilings",
     "tag": "EXAMPLE",
     "body": [
      "Anthropic's discussion of long-running Agents: work autonomously for a week to write a C compiler from scratch; explore until it finds a counterexample to an important mathematical conjecture; review open-source software over and over until it surfaces a serious security hole that sat there for decades.",
      "For scientific discovery, vulnerability hunting and open-ended creative work, the ceiling is valuable in itself — a human can pick the best of k candidate trajectories."
     ],
     "active": [
      "passat",
      "wonder",
      "e4"
     ],
     "badges": {
      "wonder": "1 success is enough"
     },
     "problem": "When is a single success out of many attempts already valuable?"
    },
    {
     "title": "Manus and OpenClaw rode Pass@k",
     "short": "Products",
     "tag": "EXAMPLE",
     "body": [
      "Manus drew attention by giving people a virtual computer: an audience with no intuition for Agents saw AI operate a computer for half an hour or an hour, completing a complex task step by step. OpenClaw felt like a live colleague: assigned work over instant messaging, reaching every file and online service, reporting back, even waking itself up to handle email.",
      "Early on both had low success rates on complex tasks and steep token costs. But as general-purpose frameworks paired with the strongest models they had a high Pass@k — and those wonders, shared widely on social networks, were key to their success."
     ],
     "active": [
      "wonder"
     ],
     "dim": [
      "task",
      "runs"
     ],
     "problem": "Can products win with low success rates on complex tasks?"
    },
    {
     "title": "Business reliability: Pass^k",
     "short": "Pass^k",
     "tag": "TECHNIQUE",
     "body": [
      "Real businesses care about the opposite: not a single mistake across repeated attempts. Pass^k (“pass consecutive k”) runs the same task k times in a row and requires every run to pass — and none may trigger automatic-failure criteria such as safety or compliance violations or hallucinations.",
      "It answers “can the Agent deliver reliably?” rather than “can it occasionally work a miracle?”"
     ],
     "active": [
      "passk",
      "biz",
      "e5",
      "e6"
     ],
     "badges": {
      "biz": "zero slips"
     },
     "problem": "A refund Agent that succeeds once in k tries still fails real users on the other tries."
    },
    {
     "title": "Same p, wildly different numbers",
     "short": "The math",
     "tag": "EXAMPLE",
     "body": [
      "With independent runs and single-run success rate p: Pass@k = 1 − (1 − p)^k and Pass^k = p^k.",
      "At p = 0.6, k = 5: Pass@5 = 1 − 0.4^5 ≈ 99.0% — it looks like at least one run almost always succeeds. But Pass^5 = 0.6^5 ≈ 7.8%: five in a row without a slip is still hard. The first measures exploration ceilings; only the second approaches what payments, refunds, permission changes and production deployments demand."
     ],
     "code": "p = 0.6, k = 5\nPass@5 = 1 - (1 - 0.6)**5  # ≈ 0.990\nPass^5 = 0.6**5            # ≈ 0.078",
     "stats": [
      null,
      "99.0%",
      "7.8%"
     ],
     "active": [
      "passat",
      "passk"
     ],
     "badges": {
      "passat": "99.0%",
      "passk": "7.8%"
     },
     "problem": "How far apart can the two metrics be for the same Agent?"
    },
    {
     "title": "Say exactly what the k attempts are",
     "short": "Define k",
     "tag": "PITFALL",
     "body": [
      "A report must state whether k means k independent samples of the same task, or k consecutive tasks on a production pipeline.",
      "For operations with side effects you cannot simply “retry until it works.” Sample in a sandbox or a rollback-capable environment instead, and record every failure in the reliability metric."
     ],
     "key": "You can't just retry a refund until it works: sample in a sandbox or rollback-capable environment and count every failure.",
     "active": [
      "runs",
      "biz"
     ],
     "badges": {
      "runs": "sandbox!"
     },
     "problem": "'Run k times' is ambiguous, and retrying actions with side effects is not harmless."
    },
    {
     "title": "Recap: pick the metric for the job",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "Pass@k / Best@k show what is possible given many tries and human selection — right for exploration and demos. Pass^k shows whether the Agent can be trusted to never slip — right for business operations.",
      "Always match the metric to the business's tolerance for failure, and define k precisely."
     ],
     "active": [
      "passat",
      "best",
      "passk",
      "wonder",
      "biz"
     ],
     "stats": [
      null,
      "99.0%",
      "7.8%"
     ],
     "pst": [
      [
       "0.8 means nothing on its own",
       "Define success by business tolerance"
      ],
      [
       "Showing what's possible",
       "Pass@k any pass; Best@k best score"
      ],
      [
       "Ceilings for discovery and demos",
       "A human picks the best of k"
      ],
      [
       "Business needs zero slips",
       "Pass^k: every run passes"
      ],
      [
       "Same p, very different numbers",
       "1 − (1 − p)^k vs p^k"
      ],
      [
       "Ambiguous k, side-effect retries",
       "State k; sample in a sandbox"
      ]
     ]
    }
   ],
   "pst": true
  },
  {
   "id": "7.3",
   "title": "The Evaluation Environment",
   "subtitle": "Same initial state, same Agent, comparable results — or it isn't an experiment.",
   "minutes": 10,
   "level": "Intermediate",
   "pages": "239-240",
   "stats": [
    {
     "icon": "puzzle",
     "label": "COMPONENTS",
     "value": "5"
    },
    {
     "icon": "box",
     "label": "VERIFIERS ENV TYPES",
     "value": "4"
    },
    {
     "icon": "repeat",
     "label": "PROPERTY",
     "value": "Repeatable"
    }
   ],
   "learn": [
    "The five components every repeatable evaluation environment needs",
    "Why tools must be atomic and state must be resettable",
    "How tool-calling environments simplify the setup by dropping the user simulator",
    "The four Verifiers environment types and when to use each"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "agent",
      "label": "Agent",
      "sub": "under test",
      "icon": "bot",
      "kind": "llm",
      "x": 500,
      "y": 280
     },
     {
      "id": "dataset",
      "label": "Dataset",
      "sub": "1 record = 1 case",
      "icon": "file-text",
      "kind": "data",
      "shape": "doc",
      "x": 150,
      "y": 130,
      "at": 3
     },
     {
      "id": "state",
      "label": "Env State",
      "sub": "resettable",
      "icon": "database",
      "kind": "env",
      "shape": "cyl",
      "x": 150,
      "y": 430,
      "at": 4
     },
     {
      "id": "tools",
      "label": "Tools",
      "sub": "atomic, two sides",
      "icon": "wrench",
      "kind": "tool",
      "x": 500,
      "y": 450,
      "at": 5
     },
     {
      "id": "rubric",
      "label": "Rubric",
      "sub": "checks + reward_basis",
      "icon": "list-checks",
      "kind": "eval",
      "x": 850,
      "y": 430,
      "at": 6
     },
     {
      "id": "protocol",
      "label": "Protocol",
      "sub": "order + termination",
      "icon": "workflow",
      "kind": "process",
      "x": 850,
      "y": 130,
      "at": 6
     },
     {
      "id": "usersim",
      "label": "User Sim",
      "sub": "HCI tasks only",
      "icon": "users",
      "kind": "user",
      "shape": "people",
      "x": 500,
      "y": 110,
      "at": 3
     }
    ],
    "edges": [
     {
      "id": "e_d",
      "from": "dataset",
      "to": "agent",
      "label": "ticket",
      "at": 3
     },
     {
      "id": "e_u",
      "from": "usersim",
      "to": "agent",
      "label": "dialogue",
      "at": 3
     },
     {
      "id": "e_s",
      "from": "state",
      "to": "agent",
      "style": "dashed",
      "at": 4
     },
     {
      "id": "e_t",
      "from": "agent",
      "to": "tools",
      "label": "calls",
      "at": 5
     },
     {
      "id": "e_ts",
      "from": "tools",
      "to": "state",
      "label": "mutate",
      "at": 5
     },
     {
      "id": "e_r",
      "from": "tools",
      "to": "rubric",
      "label": "final state",
      "at": 6
     },
     {
      "id": "e_p",
      "from": "protocol",
      "to": "agent",
      "label": "###STOP###",
      "style": "dashed",
      "at": 6
     }
    ],
    "groups": []
   },
   "steps": [
    {
     "title": "A test you can't rerun proves nothing",
     "short": "Problem",
     "tag": "PROBLEM",
     "body": [
      "Once the metric is settled, a score still means nothing unless the run can be repeated. If the database and the device do not start from the same point each time, or if the simulated user is improvised by ad-hoc prompting, two runs of the same Agent are not comparable, and a difference between two Agents is not evidence. And if one high-level tool quietly solves the whole task, the score no longer tests the Agent's planning at all.",
      "The telecom task already contains everything a repeatable environment needs. What are those parts, and what breaks when one of them is missing?"
     ],
     "active": [
      "agent"
     ],
     "badges": {
      "agent": "same input, same result?"
     }
    },
    {
     "title": "An apparatus you can run again",
     "short": "Repeatable",
     "tag": "TECHNIQUE",
     "body": [
      "Once the metric is settled, the question is where to test. An evaluation environment is an apparatus that can be run repeatedly: given the same initial state, the same Agent should produce comparable results.",
      "Using the telecom task as a reference, everything a repeatable environment needs is already present — five components."
     ],
     "active": [
      "agent"
     ],
     "problem": "What turns a one-off demo run into an experiment you can run again?"
    },
    {
     "title": "Dataset: the task file itself",
     "short": "Dataset",
     "tag": "TECHNIQUE",
     "body": [
      "The initial state, the ticket for the Agent, the behavioral spec for the simulator, and the acceptance criteria are packaged into one record. One record is one test case.",
      "In the telecom domain the simulator is fed the user_scenario from the same record — so the counterpart is defined by data, not ad-hoc prompting."
     ],
     "active": [
      "dataset",
      "usersim",
      "e_d",
      "e_u"
     ],
     "problem": "If the simulated user is improvised by prompt instead of defined in the test record, runs don't face the same counterpart."
    },
    {
     "title": "Environment state must reset",
     "short": "State",
     "tag": "TECHNIQUE",
     "body": [
      "Environment state is the mutable information during execution: customers, lines, plans and bills in the database, plus airplane mode, roaming, data saver and remaining data on the device.",
      "It must be resettable — initialization_actions is the reset script. Realism requires state changes to follow business logic; controllability requires every run to start from the same point."
     ],
     "active": [
      "state",
      "e_s"
     ],
     "badges": {
      "state": "reset each run"
     },
     "problem": "Leftover database and device changes make each run start from a different point."
    },
    {
     "title": "Tools: atomic, on both sides",
     "short": "Tools",
     "tag": "PITFALL",
     "body": [
      "The Agent calls carrier-side operations (look up a customer, check usage, top up data, transfer to a human); the user operates switches on the device. Both tool sets are atomic — there is no “solve the user's connectivity problem.”",
      "Too high a level of abstraction reduces the evaluation to a test of a single function call: the planning and reasoning get absorbed into the tool itself."
     ],
     "key": "If one tool can solve the task, you are evaluating the tool's author, not the Agent.",
     "active": [
      "tools",
      "e_t",
      "e_ts"
     ],
     "problem": "A tool that does too much absorbs the planning and reasoning you meant to test."
    },
    {
     "title": "Rubric and interaction protocol",
     "short": "Rubric",
     "tag": "TECHNIQUE",
     "body": [
      "The Rubric is the four layers of checks in evaluation_criteria plus the aggregation rule in reward_basis.",
      "The interaction protocol specifies turn order and termination. Normally the simulated user emits ###STOP###; there is also a turn limit, and the user may end the conversation when its patience runs out — poor communication efficiency counts as failure in itself. Remove any one of the five and the evaluation no longer forms a repeatable loop."
     ],
     "active": [
      "rubric",
      "protocol",
      "e_r",
      "e_p"
     ],
     "badges": {
      "protocol": "patience limit"
     },
     "problem": "Without fixed checks and a termination rule, a run has no defined score or end."
    },
    {
     "title": "Tool-only environments drop the user",
     "short": "Tool-only",
     "tag": "TECHNIQUE",
     "body": [
      "Code generation, data analysis and math have no conversational counterpart: the Agent interacts only with tools, and correctness is decided by execution verification — no human annotation or model judgment.",
      "These environments dispense with the user simulator. The other four take simpler forms: state is a file system or database, the rubric is test code, and the protocol becomes “keep calling tools until an answer is produced or the turn budget runs out.”"
     ],
     "code": "run_python(\"def fib(n): ...\")\n-> {\"result\": [1,1,2,3,5,8]}\nassert fib(10) == 55   # PASS\nassert fib(0) == 0     # PASS\nreward = 1.0",
     "dim": [
      "usersim",
      "e_u"
     ],
     "active": [
      "tools",
      "rubric"
     ],
     "problem": "Coding, data analysis and math tasks have no conversational counterpart to simulate."
    },
    {
     "title": "Verifiers: four environment types",
     "short": "Verifiers",
     "tag": "TECHNIQUE",
     "body": [
      "The Verifiers framework stratifies environments by whether state persists across turns and whether isolation is needed. SingleTurnEnv: no state, no tools — single-turn Q&A, math. ToolEnv: no state, multi-turn tools — search and synthesize. StatefulToolEnv: persistent state — modify a database record and verify the change. SandboxEnv: state + isolation — run code and check output files.",
      "It supports parallel sampling and trajectory caching; every trajectory (observations, actions, rewards) is saved for analysis and replay. Because a tool's effect depends on state, failures should return a clear error message rather than a bare flag, so the Agent can adjust."
     ],
     "active": [
      "state",
      "tools"
     ],
     "badges": {
      "state": "persist?",
      "tools": "isolate?"
     },
     "problem": "Environments differ in whether state persists across turns and whether isolation is needed."
    },
    {
     "title": "Verify action vs verify guidance",
     "short": "Two types",
     "tag": "EXAMPLE",
     "body": [
      "Tool-calling evaluation checks observable state changes — it verifies action. Human-computer interaction evaluation checks the soundness of the communication strategy — it verifies guidance.",
      "In the τ-bench flight example, a user says “My flight has a problem,” the Agent calls lookup_booking(\"BK-98712\"), and double verification requires both DB booking.status == \"cancelled\" and a dialogue containing “refund $150” and “3-5 business days to arrive.”"
     ],
     "active": [
      "usersim",
      "agent",
      "rubric",
      "e_u"
     ],
     "badges": {
      "rubric": "DB + dialogue"
     },
     "problem": "Checking state alone misses whether the Agent told the user the right thing."
    },
    {
     "title": "Recap: five parts, one loop",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "Dataset, Environment State, Tools, Rubric and Interaction Protocol — plus a user simulator when a counterpart is needed — make an evaluation repeatable.",
      "These five components are the reference frame for examining every other benchmark."
     ],
     "active": [
      "agent",
      "dataset",
      "state",
      "tools",
      "rubric",
      "protocol",
      "usersim"
     ],
     "pst": [
      [
       "A run you can't repeat proves nothing",
       "A repeatable apparatus"
      ],
      [
       "Improvised counterpart",
       "Dataset: one record = one test case"
      ],
      [
       "Runs start from different points",
       "Resettable state (initialization_actions)"
      ],
      [
       "One tool solves the task",
       "Atomic tools on both sides"
      ],
      [
       "No defined score or end",
       "Rubric + interaction protocol"
      ],
      [
       "No user to simulate",
       "Tool-only environments"
      ],
      [
       "State and isolation needs differ",
       "Verifiers' four environment types"
      ],
      [
       "State hides what was said",
       "Verify action and guidance"
      ]
     ]
    }
   ],
   "pst": true
  },
  {
   "id": "7.4",
   "title": "Designing the Evaluation Dataset",
   "subtitle": "The environment is the stage; the dataset is the script.",
   "minutes": 15,
   "level": "Intermediate",
   "pages": "240-244",
   "stats": [
    {
     "icon": "filter",
     "label": "SWE-BENCH CUT",
     "value": "71%"
    },
    {
     "icon": "search",
     "label": "GAIA QUESTIONS",
     "value": "466"
    },
    {
     "icon": "check",
     "label": "OSWORLD CHECKS",
     "value": "134"
    }
   ],
   "learn": [
    "How leading benchmarks differ in task source, environment and verifier",
    "Verifier designs that check facts rather than the Agent's self-report",
    "Difficulty stratification and anti-contamination techniques",
    "Why benchmarks need round after round of repair, and the three sources of a production eval set"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "public",
      "label": "Public\nBenchmarks",
      "sub": "screen models",
      "icon": "globe",
      "kind": "neutral",
      "x": 130,
      "y": 120,
      "at": 10
     },
     {
      "id": "inhouse",
      "label": "In-house Set",
      "sub": "real distribution",
      "icon": "folder",
      "kind": "data",
      "x": 130,
      "y": 280,
      "at": 10
     },
     {
      "id": "prod",
      "label": "Prod Feedback",
      "sub": "attributed failures",
      "icon": "history",
      "kind": "user",
      "x": 130,
      "y": 440,
      "at": 10
     },
     {
      "id": "evalset",
      "label": "Eval Set",
      "sub": "tasks + verifiers",
      "icon": "database",
      "kind": "data",
      "shape": "cyl",
      "x": 400,
      "y": 290
     },
     {
      "id": "quality",
      "label": "QC & Upkeep",
      "sub": "repair rounds",
      "icon": "settings",
      "kind": "process",
      "x": 400,
      "y": 110,
      "at": 8
     },
     {
      "id": "verifier",
      "label": "Verifier Depth",
      "sub": "facts, not claims",
      "icon": "shield",
      "kind": "eval",
      "x": 690,
      "y": 120,
      "at": 3
     },
     {
      "id": "difficulty",
      "label": "Difficulty\nTiers",
      "sub": "Level 1/2/3, traps",
      "icon": "bar-chart-3",
      "kind": "model",
      "x": 690,
      "y": 290,
      "at": 5
     },
     {
      "id": "contam",
      "label": "Anti-Leak",
      "sub": "templates, canary",
      "icon": "lock",
      "kind": "warn",
      "x": 690,
      "y": 450,
      "at": 7
     }
    ],
    "edges": [
     {
      "id": "e_pu",
      "from": "public",
      "to": "evalset",
      "style": "dashed",
      "at": 10
     },
     {
      "id": "e_in",
      "from": "inhouse",
      "to": "evalset",
      "at": 10
     },
     {
      "id": "e_pr",
      "from": "prod",
      "to": "evalset",
      "label": "regressions",
      "at": 10
     },
     {
      "id": "e_q",
      "from": "quality",
      "to": "evalset",
      "label": "fix",
      "at": 8
     },
     {
      "id": "e_v",
      "from": "evalset",
      "to": "verifier",
      "at": 3
     },
     {
      "id": "e_d",
      "from": "evalset",
      "to": "difficulty",
      "at": 5
     },
     {
      "id": "e_c",
      "from": "evalset",
      "to": "contam",
      "at": 7
     }
    ],
    "groups": []
   },
   "steps": [
    {
     "title": "A careless dataset gives misleading scores",
     "short": "Problem",
     "tag": "PROBLEM",
     "body": [
      "The environment is the stage; the dataset is the script, and building a high-quality script is very hard. An Agent can claim success when nothing happened, tasks can leak into training data, and vague instructions or too strict or too lenient checks creep in: SWE-bench Verified ended up eliminating 71% of tasks, and OSWorld surfaced 300+ issues in 15 months.",
      "Even a clean public score is not a product decision: +2 points on GAIA bears no necessary relation to your refund success rate. How should tasks be sourced, verified, tiered, protected and maintained?"
     ],
     "active": [
      "evalset"
     ],
     "badges": {
      "evalset": "score ≠ signal"
     }
    },
    {
     "title": "Six benchmarks, six design choices",
     "short": "Compare",
     "tag": "TECHNIQUE",
     "body": [
      "τ²-bench: customer-service HCI; hand-written + combinatorial tasks; user simulator + business DB; four check layers aggregated by reward_basis. SWE-bench Verified: coding; real GitHub issues, manually screened; repo + test suite; FAIL_TO_PASS / PASS_TO_PASS. AndroidWorld: phone GUI; parameterized templates; real emulator; final UI-state assertions.",
      "OSWorld: Linux desktop GUI; starts from preconfigured intermediate states; real VM; 134 evaluation functions. Terminal-Bench: terminal + coding; hand-written; Docker; file-system checks + real execution. GAIA: general assistant gathering information; hand-written + proprietary attachments; open internet; exact string matching."
     ],
     "active": [
      "evalset"
     ],
     "problem": "Which design choices (task source, environment, verifier) set one benchmark apart from another?"
    },
    {
     "title": "SWE-bench: two propositions",
     "short": "F2P / P2P",
     "tag": "SOLUTION",
     "body": [
      "An Agent can easily write an expansive report claiming success when nothing happened. A framework must verify facts a machine can check independently, not the Agent's account of itself.",
      "SWE-bench Verified splits “fixed” into FAIL_TO_PASS (fails before, passes after — the problem was solved) and PASS_TO_PASS (passes both before and after — nothing broke). Check only the first and an Agent can delete the assertions in its way; check only the second and you've checked nothing. It also excludes flaky tests."
     ],
     "key": "Verify what a machine can check independently — never the Agent's own claim of success.",
     "active": [
      "verifier",
      "e_v"
     ],
     "badges": {
      "verifier": "F2P + P2P"
     },
     "problem": "An Agent can write an expansive report claiming success when nothing happened."
    },
    {
     "title": "OSWorld and Terminal-Bench dig deeper",
     "short": "Deep checks",
     "tag": "EXAMPLE",
     "body": [
      "OSWorld's 134 evaluation functions have full OS access: file system, process state, network connections, application internals. A database task checks not just that the report file exists but connects to the DB to verify the SQL ran; a browser task analyzes the DOM, cookies and localStorage, and queries the backend to confirm the form took effect.",
      "Terminal-Bench's build-linux-kernel-qemu: build Linux 6.9 from source, add a custom printk in start_kernel, generate an initramfs, boot under QEMU. Success = the message appears in the boot log. The Agent cannot fake it."
     ],
     "active": [
      "verifier"
     ],
     "badges": {
      "verifier": "superficial ≠ done"
     },
     "problem": "A file that exists or a claim of completion is not proof the work actually took effect."
    },
    {
     "title": "GAIA's three levels diagnose",
     "short": "Difficulty",
     "tag": "EXAMPLE",
     "body": [
      "Tasks at multiple difficulty levels keep a set from going stale as models improve. GAIA's 466 questions: Level 1 needs one or two tools (humans 93.9%, GPT-4 30.3%); Level 2 needs multi-step reasoning (91.8% vs 9.7%); Level 3 needs complex composition (87.3% vs 0%).",
      "The tiers are diagnostic: a Level 1 failure points to basic tool use, Level 2 to multi-step planning and information integration, Level 3 to long-sequence reasoning and complexity management."
     ],
     "active": [
      "difficulty",
      "e_d"
     ],
     "badges": {
      "difficulty": "L3: 87.3% vs 0%"
     },
     "problem": "A single-difficulty set goes stale as models improve and says little about why failures happen."
    },
    {
     "title": "Wide ranges and trap tasks",
     "short": "Traps",
     "tag": "EXAMPLE",
     "body": [
      "Terminal-Bench spans simple MLflow model registration, medium 7-Zip password cracking, difficult Git server + web server integration, up to the hardest: FEAL differential cryptanalysis.",
      "τ²-bench adds trap tasks: the user claims “customer service already approved the cancellation” when it violates policy — testing whether the Agent holds its judgment under pressure and misdirection."
     ],
     "active": [
      "difficulty"
     ],
     "badges": {
      "difficulty": "trap tasks"
     },
     "problem": "Easy, uniform tasks don't test hard skills or whether the Agent holds firm under pressure."
    },
    {
     "title": "Three ways to fight contamination",
     "short": "Anti-leak",
     "tag": "SOLUTION",
     "body": [
      "GAIA: answers can't be retrieved directly — e.g. from NASA's Astronomy Picture of the Day, identify the astronaut, their group, the member with least time in space, formatted exactly; it needs several sources, and some tasks have specially made attachments (PDFs, audio, images) not on the internet. Exact string matching decides correctness.",
      "AndroidWorld: dynamic templates like “change the phone number of contact [CONTACT_NAME] to [NEW_PHONE]” — replaying a fixed action sequence is useless, instances are nearly unlimited, and fixing some parameters isolates factors. Terminal-Bench: a canary GUID in every task; if a model can emit it, the data entered training. It doesn't prevent leakage but makes it detectable."
     ],
     "active": [
      "contam",
      "e_c"
     ],
     "badges": {
      "contam": "canary GUID"
     },
     "problem": "Public tasks end up in training data, so a model can recall answers instead of solving them."
    },
    {
     "title": "τ-bench → τ²-bench: five reworks",
     "short": "Repairs",
     "tag": "PITFALL",
     "body": [
      "1) Vague instructions let answers be guessed → split into known_info and task_instructions. 2) Imprecise success conditions (“the network is back”) → “only excellent counts,” targeting perfunctory fixes. 3) A too-mechanical simulator → emotion, patience limit, grounding.",
      "4) The user operates too → a dual-control environment, so verification also checks the Agent re-read the result of the user's action. 5) Dynamically generated instances (names, numbers, fault combinations) for coverage and leakage resistance."
     ],
     "active": [
      "quality",
      "e_q"
     ],
     "badges": {
      "quality": "5 fixes"
     },
     "problem": "Even a carefully built benchmark ships flaws that show up only after release."
    },
    {
     "title": "Quality costs: SWE-bench and OSWorld",
     "short": "QC cases",
     "tag": "EXAMPLE",
     "body": [
      "SWE-bench Verified eliminated 71% of tasks: OpenAI sampled 1,699 of 2,294, and 93 Python developers checked clarity, edge-case coverage, test stability, reference-patch correctness and difficulty. Only 500 passed — a better signal-to-noise ratio and ~80% lower evaluation cost, which matters when a full frontier run costs thousands of dollars.",
      "OSWorld (April 2024) surfaced 300+ issues in 15 months: environment (anti-scraping, CAPTCHAs, dynamic content), ambiguous descriptions, too strict/lenient verification, incomplete initial state. ~10 people from HKU with MoonShot AI, OpenAI, ByteDance Seed TARS, Anthropic, Simular and others spent two months repairing: version locks and offline backups, rewrites, manual baselines, completeness checks."
     ],
     "stats": [
      "71%",
      null,
      null
     ],
     "active": [
      "quality",
      "evalset"
     ],
     "badges": {
      "evalset": "2,294 → 500"
     },
     "problem": "How much does quality control cost, and is it worth it?"
    },
    {
     "title": "Three sources of a production set",
     "short": "Sources",
     "tag": "SOLUTION",
     "body": [
      "Public benchmarks: coarse model screening and borrowed design techniques — not product decisions (+2 points on GAIA bears no necessary relation to your refund success rate). An in-house business set: the real task distribution, basis for model and Harness decisions; τ²-bench can be the skeleton for any simulated-user eval with your own domain data and tools.",
      "Production trajectory feedback: user corrections, thumbs-down, later state checks or LLM review that found a problem — attributed and settled into regression cases. Most expensive, most accurate. Early on you have benchmarks plus a small hand-written set; later, production cases become the main body."
     ],
     "active": [
      "public",
      "inhouse",
      "prod",
      "e_pu",
      "e_in",
      "e_pr"
     ],
     "problem": "Public benchmark scores rarely translate into decisions about your own product."
    },
    {
     "title": "Recap: borrow the techniques",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "Public scores rarely translate into product decisions, but their techniques — verification depth, parameterized generation, leakage prevention, quality maintenance — are exactly what self-built sets neglect.",
      "Try Experiment 7-2: do benchmark tasks by hand and ask what the cheapest path to slip through is, and whether the verifier would stop it."
     ],
     "active": [
      "public",
      "inhouse",
      "prod",
      "evalset",
      "quality",
      "verifier",
      "difficulty",
      "contam"
     ],
     "pst": [
      [
       "Headline scores hide dataset flaws",
       "Borrow benchmark design techniques"
      ],
      [
       "Benchmarks differ in design",
       "Compare source, env and verifier"
      ],
      [
       "Agent claims success falsely",
       "Verify facts: FAIL_TO_PASS + PASS_TO_PASS"
      ],
      [
       "Superficial artifacts look done",
       "Deep state checks (OSWorld, T-Bench)"
      ],
      [
       "Sets go stale, failures opaque",
       "Diagnostic difficulty tiers"
      ],
      [
       "No pressure or misdirection tests",
       "Wide ranges + trap tasks"
      ],
      [
       "Tasks leak into training",
       "Unretrievable answers, templates, canary"
      ],
      [
       "Flaws found after release",
       "Repeated repair rounds; QC filtering"
      ],
      [
       "Public scores ≠ product decisions",
       "In-house set + production regressions"
      ]
     ]
    }
   ],
   "pst": true
  },
  {
   "id": "7.5",
   "title": "Automated Evaluation Methods",
   "subtitle": "From a pass/fail bit to a concrete, fixable diagnosis.",
   "minutes": 24,
   "level": "Advanced",
   "pages": "244-257",
   "stats": [
    {
     "icon": "scale",
     "label": "VERIFY MODES",
     "value": "4"
    },
    {
     "icon": "shield-alert",
     "label": "VETO FIRED",
     "value": "28/180"
    },
    {
     "icon": "message-square",
     "label": "WRONG REPORTS",
     "value": "1/3"
    }
   ],
   "learn": [
    "The spectrum from deterministic verification to pairwise judgment",
    "How to build Rubrics and run LLM-as-a-Judge without being fooled by bias",
    "Failure attribution: locating the first error and recording it as structured evidence",
    "End-to-end vs trajectory-prefix regression tasks, and Elo-based pairwise ranking"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "det",
      "label": "Deterministic",
      "sub": "SWE-bench tests",
      "icon": "check",
      "kind": "eval",
      "x": 130,
      "y": 110
     },
     {
      "id": "check",
      "label": "Checklist",
      "sub": "τ² four layers",
      "icon": "list-checks",
      "kind": "eval",
      "x": 370,
      "y": 110
     },
     {
      "id": "rubric",
      "label": "Rubric + LLM",
      "sub": "per-dimension scores",
      "icon": "scroll-text",
      "kind": "model",
      "x": 610,
      "y": 110,
      "at": 2
     },
     {
      "id": "pair",
      "label": "Pairwise",
      "sub": "Chatbot Arena",
      "icon": "split",
      "kind": "model",
      "x": 850,
      "y": 110,
      "at": 2
     },
     {
      "id": "judge",
      "label": "Judge Model",
      "sub": "multi-source",
      "icon": "scale",
      "kind": "llm",
      "x": 610,
      "y": 290,
      "at": 3
     },
     {
      "id": "traj",
      "label": "Prod Traces",
      "sub": "corrections, downvotes",
      "icon": "history",
      "kind": "user",
      "x": 130,
      "y": 290,
      "at": 7
     },
     {
      "id": "attrib",
      "label": "Failure\nAttribution",
      "sub": "first error",
      "icon": "search",
      "kind": "warn",
      "x": 370,
      "y": 290,
      "at": 7
     },
     {
      "id": "regress",
      "label": "Regression Set",
      "sub": "E2E + prefix",
      "icon": "database",
      "kind": "data",
      "shape": "cyl",
      "x": 370,
      "y": 450,
      "at": 10
     },
     {
      "id": "elo",
      "label": "Elo Ranking",
      "sub": "Bradley-Terry",
      "icon": "trophy",
      "kind": "process",
      "x": 850,
      "y": 290,
      "at": 11
     }
    ],
    "edges": [
     {
      "id": "s1",
      "from": "det",
      "to": "check",
      "style": "dashed"
     },
     {
      "id": "s2",
      "from": "check",
      "to": "rubric",
      "style": "dashed",
      "label": "less mechanical",
      "at": 2,
      "bend": -70
     },
     {
      "id": "s3",
      "from": "rubric",
      "to": "pair",
      "style": "dashed",
      "at": 2
     },
     {
      "id": "e_rj",
      "from": "rubric",
      "to": "judge",
      "label": "criteria",
      "at": 3
     },
     {
      "id": "e_ja",
      "from": "judge",
      "to": "attrib",
      "label": "low scores",
      "at": 7
     },
     {
      "id": "e_ta",
      "from": "traj",
      "to": "attrib",
      "at": 7
     },
     {
      "id": "e_ar",
      "from": "attrib",
      "to": "regress",
      "label": "freeze prefix",
      "at": 10
     },
     {
      "id": "e_pe",
      "from": "pair",
      "to": "elo",
      "label": "votes",
      "at": 11
     }
    ],
    "groups": [
     {
      "id": "g_spec",
      "label": "VERIFICATION SPECTRUM: MECHANICAL → JUDGED",
      "x": 50,
      "y": 52,
      "w": 900,
      "h": 116
     }
    ]
   },
   "steps": [
    {
     "title": "A 0 score doesn't say what went wrong",
     "short": "Problem",
     "tag": "PROBLEM",
     "body": [
      "The benchmarks so far are almost all deterministic: SWE-bench runs tests, AndroidWorld asserts UI state, GAIA does exact string matching, τ²-bench's four layers run in code. No model overhead, fully reproducible, CI-friendly, easy cross-model ranking.",
      "The price: it can only judge whether the outcome is right, not why it's wrong. The failed τ²-bench task scored 0 — that 0 doesn't say whether the Agent erred at line selection or skipped the top-up. Fine for ranking; exactly the missing information for a production system that must improve."
     ],
     "active": [
      "det",
      "check",
      "s1"
     ]
    },
    {
     "title": "Shift right — but keep the left",
     "short": "Spectrum",
     "tag": "TECHNIQUE",
     "body": [
      "Many production judgments can't be written as assertions: is a complaint reply appropriately worded, did a research report omit a key fact, did memory retrieval confuse two people? So verification shifts right along the spectrum of mechanical verifiability: Deterministic → Checklist → Rubric + LLM → Pairwise (when even dimensions are hard to state).",
      "Moving right doesn't mean abandoning the left. Every check that can be an assertion stays an assertion; LLM judgment is reserved for what truly can't be decided mechanically — deterministic checks are cheaper, more stable, and better long-term regression tests."
     ],
     "key": "Assert what you can; judge only what you can't.",
     "active": [
      "rubric",
      "pair",
      "s2",
      "s3"
     ],
     "problem": "Many production judgments, like whether a complaint reply is well worded, can't be written as assertions."
    },
    {
     "title": "LLM-as-a-Judge and length bias",
     "short": "Judge",
     "tag": "TECHNIQUE",
     "body": [
      "For open-ended outputs (reports, complaint handling, creative content) there is no standard answer and human review doesn't scale. LLM-as-a-Judge scores outputs against an expert-defined Rubric, e.g. a refund reply judged on factual correctness, completeness, logic and hallucination, aggregated by weighted average, a veto, the median of 3 judges, and human review if judges disagree by >2 points.",
      "Judges have biases and variance. The classic is length bias — favoring longer answers that are no more correct. Defenses: penalize verbosity in the Rubric and cap length per task type; equalize lengths in pairwise comparisons; audit score-vs-length correlation regularly."
     ],
     "active": [
      "judge",
      "e_rj"
     ],
     "badges": {
      "judge": "length bias?"
     },
     "problem": "Open-ended outputs have no standard answer, and human review doesn't scale."
    },
    {
     "title": "Four Rubric principles + veto",
     "short": "Rubric",
     "tag": "SOLUTION",
     "body": [
      "Scale AI's “Rubrics as Rewards”: (1) expert guidance — capture core facts and reasoning; (2) comprehensive coverage — accuracy, coherence, completeness, safety, plus explicit Pitfalls; (3) standardized weighting — Essential / Important / Optional / Pitfall, with a Veto (hallucination zeroes the score, also helping prevent keyword-stuffing reward hacks); (4) self-contained criteria — “cites at least two authoritative theories,” not “shows deep understanding.”",
      "Example: “Who is my daughter's pediatrician?” must link “my daughter's name is Lily” with “took Lily to see Dr. Chen” from two sessions."
     ],
     "code": "- name: Factual Correctness\n  weight: essential\n  scoring:\n    4_Excellent: \"Answers Dr. Chen, links to daughter Lily\"\n    1_Fail: \"Wrong doctor, or 'I don't know'\"\n- name: Hallucination Detection\n  weight: veto   # once triggered, total score is zero\nedge_cases:\n  - \"Multiple daughters -> should ask which one\"",
     "active": [
      "rubric",
      "judge"
     ],
     "badges": {
      "rubric": "veto: hallucination"
     },
     "problem": "Vague criteria let judges reward length or keyword stuffing instead of correctness."
    },
    {
     "title": "JSON Cards vs RAG vs Hybrid",
     "short": "Memory exp",
     "tag": "EXAMPLE",
     "body": [
      "Experiment 7-4 compared three memory systems on the same 60 cases (180 real trajectories). Advanced JSON Cards: 95% basic recall / 60% multi-session disambiguation / 50% hidden cross-session links = 68.3% (41/60). RAG: 90 / 40 / 15 = 48.3% (29/60). Hybrid: 80 / 70 / 50 = 66.7% (40/60).",
      "The hybrid did not win by default: it solved 3 questions neither single approach did but fell short on 8 others. RAG collapsed to 15% on cross-session links. And the hallucination veto fired 28 times across 180 judgments — proof of how much a single veto item matters. Grouping low scores by dimension turns a vague drop into a diagnosis: retrieval missed, wrong linking, or unsupported claim."
     ],
     "stats": [
      null,
      "28/180",
      null
     ],
     "active": [
      "judge",
      "rubric"
     ],
     "badges": {
      "judge": "68.3 / 48.3 / 66.7%"
     },
     "problem": "Does rubric judging actually separate competing systems and explain why one loses?"
    },
    {
     "title": "Same-family judges and multimodal judges",
     "short": "Multi-src",
     "tag": "PITFALL",
     "body": [
      "When Agent and judge come from the same family, the Agent can learn the judge's preferences and blind spots — Goodhart's Law: when a metric becomes a target, it ceases to be a good metric. Worse, it gradually learns to avoid the types of errors the judge is bad at detecting, making the scores look perfectly fine. Mitigation: multi-source heterogeneous judging (Agent on Claude → judge with GPT-5 and Gemini), same Rubric, aggregated by weighting or consistency; one fast judge day-to-day, full panel for periodic audits.",
      "Judging extends to modalities: TTS (accuracy, naturalness, voice consistency, emotion — beyond WER), ASR (semantic impact: “one thousand” heard as “ten thousand”), UI via Proposer-Reviewer, video edits via keyframes. In the TTS run, Fish Audio vs OpenAI tied on accuracy (5.00) and naturalness (4.00) but split on emotion/voice — though the Fish S1 reference clip biased voice similarity: choosing the reference is evaluation design."
     ],
     "active": [
      "judge"
     ],
     "badges": {
      "judge": "GPT-5 + Gemini"
     },
     "problem": "An Agent judged by its own model family may learn that judge's preferences and blind spots, so its scores look fine."
    },
    {
     "title": "Failure attribution: the first error",
     "short": "Attribute",
     "tag": "TECHNIQUE",
     "body": [
      "For every failed trajectory, record the main error class, the first step where unacceptable behavior appeared, the relevant tool call or output, and auditable evidence. Later errors are usually chain reactions. Cases surface via explicit user corrections, downvotes, or later checks by state assertions, rules or LLM judges — and need careful human review, because attribution often reveals product problems, not just bugs.",
      "A Coding Agent starter taxonomy: requirement misunderstanding; missing process (committing without tests); tool-call errors; hacking the verification environment (editing assertions, adding skips); incomplete edits (a missed fourth call site); wrong information reported; non-functional regressions (API change without migration); abnormal termination; stopping too early."
     ],
     "active": [
      "traj",
      "attrib",
      "judge",
      "e_ja",
      "e_ta"
     ],
     "badges": {
      "attrib": "earliest cause"
     },
     "problem": "In a failed trajectory, later errors are often just chain reactions of the first error that sent it off course."
    },
    {
     "title": "Structured records, rules first",
     "short": "Records",
     "tag": "SOLUTION",
     "body": [
      "An attribution Agent must never emit a single sentence of “reason for failure.” Records are JSON/YAML citing step numbers, tools and evidence, separating root cause from consequence, judging recoverability, with a confidence. edit_file returns an old_string mismatch and the Agent retries three times: one root cause, three consequences. Rules pre-filter cheaply: completion claims vs commands actually run, diffs touching assertions/skip markers, API changes without migrations. Rules first, LLM second.",
      "Even old_string failures aren't simply “copied wrong.” Store byte hash, code points and token IDs, and find the first divergence along: file bytes → tool return → Harness serialization → model context → token output → decoded string → tool-call parsing → matching. Only if the model's own output diverges first does it become Chapter 8 training data."
     ],
     "active": [
      "attrib"
     ],
     "badges": {
      "attrib": "JSON, not prose"
     },
     "problem": "A one-sentence 'reason for failure' can't be checked, aggregated or traced to its true origin."
    },
    {
     "title": "Right actions, wrong report",
     "short": "Wrong rpt",
     "tag": "PITFALL",
     "body": [
      "Most evaluations assert only on state, so this class hides. τ²-bench: of 704 baseline runs with a communication requirement, 240 failed, 162 failed the communication check, and 80 — a third of all failures — had correct state and a wrong report.",
      "AndroidWorld case: entering expenses from expenses.jpg, the Agent took 32 error-free steps and declared success; the required row (Dress, ¥436.35) was absent. At step 8 it reasoned “I cannot actually see the content of the expenses in the image,” and by step 11 invented four expenses. T3A is text-only — its observation space has no pixels — so the root cause is a missing observation channel plus no legal “information unavailable” exit, not “the model can't OCR.”"
     ],
     "stats": [
      null,
      null,
      "80/240"
     ],
     "active": [
      "attrib",
      "traj"
     ],
     "badges": {
      "traj": "step 8 = first error"
     },
     "problem": "State-only assertions miss runs where the actions were right but the report was wrong."
    },
    {
     "title": "End-to-end vs trajectory-prefix tasks",
     "short": "Regression",
     "tag": "SOLUTION",
     "body": [
      "End-to-end regression starts from the initial state and request, runs the whole workflow, and checks final state, output and safety — closest to production, but hard to localize (OSWorld, AndroidWorld, τ-bench are all E2E). Trajectory-prefix regression freezes context, dialogue, tool returns and state just before the first error and tests only the next action(s): cheaper, isolating one decision boundary — often more important for high-reliability Agents.",
      "Answers are an acceptable action set plus forbidden actions: “read repo rules first,” “ask the user,” “refuse.” E.g. for “the quotes are wrong,” parse scopes (ZH_PROSE, QUOTED_SOURCE, INLINE_CODE, CODE_BLOCK, JSON_OR_SCHEMA…), require minimal edits, and count “keep the text and ask” as permitted when scope is unclear. Faked verification gets hard constraints: assertions may not change; a completion claim must carry real command output."
     ],
     "active": [
      "regress",
      "e_ar",
      "attrib"
     ],
     "badges": {
      "regress": "acceptable set"
     },
     "problem": "End-to-end replays are close to production but can't isolate the decision that failed."
    },
    {
     "title": "Pairwise comparison and Elo",
     "short": "Elo",
     "tag": "TECHNIQUE",
     "body": [
      "Elo quantifies relative ability from many matchups: at 1200 vs 1000, A's expected win rate is ~76%; an upset moves ratings more, so rankings converge quickly. The statistical basis is Bradley-Terry: each model has a latent strength and win probability depends on the difference. Chatbot Arena ranks from millions of anonymous blind votes — no absolute standard needed, but rankings depend on what users happen to ask.",
      "LLM pairwise judges suffer Position Bias (usually favoring the first slot). Evaluate each pair twice with swapped order and average — or count only consistent verdicts, treating others as ties or sending them to humans. Arena randomizes display positions."
     ],
     "code": "E_A  = 1 / (1 + 10**((R_B - R_A) / 400))\nR_A' = R_A + K * (S_A - E_A)",
     "active": [
      "pair",
      "elo",
      "e_pe"
     ],
     "badges": {
      "elo": "1200 vs 1000 → 76%"
     },
     "problem": "When even the scoring dimensions resist definition, how do we rank systems?"
    },
    {
     "title": "Recap: score, diagnose, regress",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "Deterministic checks where possible; Rubric + multi-source LLM judges where not; pairwise when even dimensions resist definition. Then attribute each failure to its first error with structured evidence, and freeze it into end-to-end and trajectory-prefix regression tasks.",
      "Obtaining a piece of information and correctly applying it are different capabilities — prefix tasks test the latter directly. This dataset is the foundation for Chapter 8 post-training and Chapter 9 self-evolution."
     ],
     "active": [
      "det",
      "check",
      "rubric",
      "pair",
      "judge",
      "traj",
      "attrib",
      "regress",
      "elo"
     ],
     "pst": [
      [
       "A 0 doesn't say why",
       "Shift right along the verifiability spectrum"
      ],
      [
       "Judgments that can't be asserted",
       "Assert what you can; judge the rest"
      ],
      [
       "No standard answer, review can't scale",
       "LLM-as-a-Judge against a Rubric"
      ],
      [
       "Judges favor length, keywords",
       "Rubric principles + hallucination veto"
      ],
      [
       "Judge shares the Agent's blind spots",
       "Multi-source heterogeneous judges"
      ],
      [
       "Errors cascade from one cause",
       "Attribute the first error"
      ],
      [
       "Prose failure reasons",
       "Structured records, rules first"
      ],
      [
       "Right actions, wrong report",
       "Check communication, not just state"
      ],
      [
       "E2E can't localize",
       "Trajectory-prefix regression tasks"
      ],
      [
       "No absolute standard",
       "Pairwise comparison + Elo"
      ]
     ]
    }
   ],
   "pst": true
  },
  {
   "id": "7.6",
   "title": "Evaluation-Driven Model Selection",
   "subtitle": "Not 'which model is strongest' but 'which is best on my tasks, at what cost'.",
   "minutes": 16,
   "level": "Intermediate",
   "pages": "257-262",
   "stats": [
    {
     "icon": "timer",
     "label": "2000 THINK @ 50 T/S",
     "value": "40s"
    },
    {
     "icon": "calculator",
     "label": "COST SAVED",
     "value": "—"
    },
    {
     "icon": "trending-up",
     "label": "RE-BENCH 2H",
     "value": "4×"
    }
   ],
   "learn": [
    "Prefill vs decode, TTFT, thinking latency and p95 tail latency",
    "How to weigh cost, performance metrics, rate limits and budget–capability curves",
    "Why model behavior (action threshold) is a selection dimension",
    "How Agent costs grow non-linearly and how to measure optimizations together"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "models",
      "label": "Candidates",
      "sub": "Claude, Gemini, …",
      "icon": "cpu",
      "kind": "model",
      "x": 130,
      "y": 280
     },
     {
      "id": "behavior",
      "label": "Action\nThreshold",
      "sub": "read vs edit",
      "icon": "eye",
      "kind": "neutral",
      "x": 370,
      "y": 110,
      "at": 6
     },
     {
      "id": "evalset",
      "label": "Own Eval Set",
      "sub": "your tasks",
      "icon": "database",
      "kind": "data",
      "shape": "cyl",
      "x": 370,
      "y": 290
     },
     {
      "id": "latency",
      "label": "Latency",
      "sub": "TTFT, decode, p95",
      "icon": "gauge",
      "kind": "eval",
      "x": 620,
      "y": 110,
      "at": 2
     },
     {
      "id": "cost",
      "label": "Cost",
      "sub": "per task, cached",
      "icon": "calculator",
      "kind": "warn",
      "x": 620,
      "y": 290,
      "at": 4
     },
     {
      "id": "perf",
      "label": "Performance",
      "sub": "Pass@1 / Pass^k",
      "icon": "target",
      "kind": "eval",
      "x": 620,
      "y": 450,
      "at": 4
     },
     {
      "id": "decision",
      "label": "Routing\nDecision",
      "sub": "differentiated",
      "icon": "route",
      "kind": "process",
      "x": 860,
      "y": 290
     }
    ],
    "edges": [
     {
      "id": "e_me",
      "from": "models",
      "to": "evalset",
      "label": "run",
      "at": 2
     },
     {
      "id": "e_mb",
      "from": "models",
      "to": "behavior",
      "style": "dashed",
      "at": 6
     },
     {
      "id": "e_el",
      "from": "evalset",
      "to": "latency",
      "at": 2
     },
     {
      "id": "e_ec",
      "from": "evalset",
      "to": "cost",
      "at": 4
     },
     {
      "id": "e_ep",
      "from": "evalset",
      "to": "perf",
      "at": 4
     },
     {
      "id": "e_ld",
      "from": "latency",
      "to": "decision",
      "at": 9
     },
     {
      "id": "e_cd",
      "from": "cost",
      "to": "decision",
      "at": 9
     },
     {
      "id": "e_pd",
      "from": "perf",
      "to": "decision",
      "at": 9
     }
    ],
    "groups": []
   },
   "steps": [
    {
     "title": "A cheaper model beats yours on benchmarks",
     "short": "Problem",
     "tag": "PROBLEM",
     "body": [
      "Your Agent runs on Claude; Gemini releases a cheaper model that beats it on public benchmarks. The real question: on my tasks, is it better, by how much, and what's the switching cost?",
      "A team with an eval system answers in hours: it may find the new model better and cheaper on simple tasks but 5% worse on complex multi-round tool orchestration. Once the gap exceeds sampling noise, the decision is differentiated: migrate simple tasks, keep complex ones — not a blind wholesale switch."
     ],
     "active": [
      "models",
      "evalset",
      "decision"
     ],
     "badges": {
      "decision": "split by task"
     }
    },
    {
     "title": "Two stages explain latency",
     "short": "Prefill",
     "tag": "TECHNIQUE",
     "body": [
      "Selection is evaluation-driven trade-offs, not “choose the strongest.” Throughput and latency untangle with one fact: inference runs in two stages. Prefill reads the whole context at once and sets Time To First Token — longer context, higher TTFT. Decode generates token by token, setting tokens/second.",
      "Decode speed also dictates thinking time: at 50 tokens/s, 2000 thinking tokens take 40 seconds just thinking."
     ],
     "active": [
      "models",
      "evalset",
      "latency",
      "e_me",
      "e_el"
     ],
     "badges": {
      "latency": "TTFT = queue + prefill"
     },
     "problem": "Throughput and latency figures are tangled, and long thinking can make a model feel slow."
    },
    {
     "title": "Latency metrics that matter",
     "short": "Metrics",
     "tag": "TECHNIQUE",
     "body": [
      "Input / output throughput map to prefill / decode speed. TTFT = queuing + prefill: user-perceived responsiveness. Thinking latency: thinking tokens vary severalfold across models and length isn't necessarily correlated with effectiveness — measure it on your own workload.",
      "p95 tail latency — what 95% of requests won't exceed — reflects real experience better than the average, which many fast requests can pull down while a minority suffers severe slowdowns."
     ],
     "active": [
      "latency"
     ],
     "badges": {
      "latency": "watch p95"
     },
     "problem": "Average latency hides the minority of requests that suffer severe slowdowns."
    },
    {
     "title": "Cost and performance, in context",
     "short": "Cost/perf",
     "tag": "TECHNIQUE",
     "body": [
      "Cost covers input / output / cache token prices — but never in isolation: a cheap model with a low success rate can cost more through retries. Compute average cost per task and cost-performance ratio.",
      "Performance: daily scenarios → Pass@1; critical operations → Pass^k; exploratory tasks → Pass@k or Best@k; open-ended tasks → multi-dimensional Rubric scoring."
     ],
     "active": [
      "cost",
      "perf",
      "e_ec",
      "e_ep"
     ],
     "problem": "A cheap per-token price can still cost more per task through retries."
    },
    {
     "title": "Rate limits and budget curves",
     "short": "Budgets",
     "tag": "EXAMPLE",
     "body": [
      "RPM / TPM limits cap concurrency, and some APIs adjust quotas dynamically at peak hours. Robustness: out-of-distribution data, adversarial inputs, long-running stability (mode collapse, attention drift).",
      "A single score at a fixed budget doesn't show long-horizon ability. RE-Bench: at 2 hours per environment the best Agent scored about 4× human experts; humans benefited more from time, narrowly surpassed the best Agent at 8 hours, and scored about 2× higher with 32 total hours. Compare several budget points near your real workload's duration."
     ],
     "active": [
      "perf"
     ],
     "badges": {
      "perf": "2h: 4× · 32h: humans 2×"
     },
     "problem": "Rate limits and robustness also matter, and a single score at a fixed budget can't show long-horizon ability."
    },
    {
     "title": "Behavior: when to stop reading",
     "short": "Behavior",
     "tag": "TECHNIQUE",
     "body": [
      "Models differ in default behavior. Some Coding Agents explore broadly — architecture, callers, tests — before editing; others localize from less evidence, edit early and use test feedback. The first assigns more cost to premature edits; the second more opportunity cost to reading one more file.",
      "The tendency comes from the Harness's system prompt and the model's behavioral policy, shaped by post-training (SFT trajectories, process and outcome rewards). Experiment 7-9 fixes prompt, tools, repos, tests and turn limit to isolate the model, and runs --policy explore-first as a separate campaign to measure the Harness."
     ],
     "active": [
      "behavior",
      "e_mb"
     ],
     "badges": {
      "behavior": "explore vs edit"
     },
     "problem": "Two models with similar scores can still behave differently: explore first or edit early."
    },
    {
     "title": "Why Agent costs grow non-linearly",
     "short": "Cost math",
     "tag": "TECHNIQUE",
     "body": [
      "Model inference: each call resends all history and tool outputs. Without KV Cache, round 1 sends 1000 tokens, round 2 2000, round 3 3000 — 6000 total, not 3000. Thinking tokens are billed though hidden.",
      "Tool calls: API fees, sandbox resources, and the indirect token cost — one web search can return 2000–5000 tokens, rebilled as input every later round. Infrastructure: vector DBs, queues, relational DBs, logging and tracing storage."
     ],
     "code": "round 1: 1000 tokens\nround 2: 2000 tokens\nround 3: 3000 tokens\ntotal  = 6000  (not 3 x 1000)",
     "active": [
      "cost"
     ],
     "badges": {
      "cost": "context accumulates"
     },
     "problem": "Agent costs grow faster than the number of rounds."
    },
    {
     "title": "Measured: savings don't add up",
     "short": "Measured",
     "tag": "EXAMPLE",
     "body": [
      "An eight-turn refund workflow on gpt-4o-mini, four arms. Baseline: 20,700 input tokens, $0.003776 (input grew 1,113 → 3,668 per turn; tool results 9,544 tokens). Stable prefix: 13,568 cached, $0.002707, −28.3%. Compression: 16,177 tokens, $0.003115, −17.5%. Both: $0.002643, −30.0% — not 45.8%, because compression also shortens the cacheable prefix.",
      "Measure combined optimizations on the full workflow; give each lever (KV cache reuse, compression, tiered routing) its own switch. Also: async batch processing for non-real-time work, real-time cost monitoring by task/model/user, and a per-task cost cap that terminates looping Agents."
     ],
     "stats": [
      null,
      "30%",
      null
     ],
     "active": [
      "cost"
     ],
     "badges": {
      "cost": "28.3 + 17.5 ≠ 30"
     },
     "problem": "Do cost optimizations like caching and compression add up when combined?"
    },
    {
     "title": "Mix models — then validate the mix",
     "short": "Routing",
     "tag": "PITFALL",
     "body": [
      "Lightweight models on simple requests cut cost; powerful ones on complex tasks protect quality; specialists (image understanding, code) collaborate via sub-agents.",
      "Any heterogeneous combination must itself be validated. Questions like “which is larger, 9.9 or 9.11?” or “the car wash is 50 meters away — should I walk or drive?” look simple, get routed to a lightweight model, and produce wrong decisions."
     ],
     "active": [
      "decision",
      "e_ld",
      "e_cd",
      "e_pd"
     ],
     "badges": {
      "decision": "9.9 vs 9.11?"
     },
     "problem": "Routing 'simple-looking' requests to a light model can produce wrong decisions."
    },
    {
     "title": "Recap: select on your workload",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "Latency (TTFT, thinking, p95), cost per task, the right performance metric, rate limits, budget curves and default behavior all feed the decision — measured on your own eval set.",
      "Selection is continuous: rerun whenever models change, and validate every routing mix."
     ],
     "active": [
      "models",
      "behavior",
      "evalset",
      "latency",
      "cost",
      "perf",
      "decision"
     ],
     "pst": [
      [
       "New model wins public benchmarks",
       "Rerun your own eval set in hours"
      ],
      [
       "Latency numbers are tangled",
       "Prefill → TTFT, decode → tokens/s"
      ],
      [
       "Averages hide slow requests",
       "Measure p95 and thinking latency"
      ],
      [
       "Cheap tokens, costly tasks",
       "Cost per task + right success metric"
      ],
      [
       "Scores omit limits and long horizons",
       "Rate limits + budget curves"
      ],
      [
       "Same score, different behavior",
       "Measure the action threshold"
      ],
      [
       "Costs grow non-linearly",
       "Account for resent context and tools"
      ],
      [
       "Savings don't add up",
       "Measure combined levers end to end"
      ],
      [
       "Router misroutes easy-looking asks",
       "Validate the model mix"
      ]
     ]
    }
   ],
   "pst": true
  },
  {
   "id": "7.7",
   "title": "Statistical Significance",
   "subtitle": "73% vs 70% on 100 cases is noise, not a reason to switch.",
   "minutes": 7,
   "level": "Advanced",
   "pages": "262",
   "stats": [
    {
     "icon": "bar-chart-3",
     "label": "CI @ n=100, 70%",
     "value": "±9pp"
    },
    {
     "icon": "repeat",
     "label": "SEEDS",
     "value": "3-5"
    },
    {
     "icon": "calculator",
     "label": "SE SHRINKS",
     "value": "1/√n"
    }
   ],
   "learn": [
    "Estimating standard error and confidence intervals for a success rate",
    "Why paired analysis (McNemar, paired bootstrap) beats subtracting two rates",
    "Seeds, sample size and multiple-comparison hygiene",
    "The three-part test for acting on a score gap"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "cfga",
      "label": "Config A",
      "sub": "old model",
      "icon": "settings",
      "kind": "model",
      "x": 130,
      "y": 150,
      "at": 2
     },
     {
      "id": "cfgb",
      "label": "Config B",
      "sub": "new model",
      "icon": "settings",
      "kind": "model",
      "x": 130,
      "y": 420,
      "at": 2
     },
     {
      "id": "noise",
      "label": "Noise",
      "sub": "70% ± 9pp",
      "icon": "triangle-alert",
      "kind": "warn",
      "x": 600,
      "y": 110
     },
     {
      "id": "tasks",
      "label": "Paired Tasks",
      "sub": "same tasks × seeds",
      "icon": "list-checks",
      "kind": "data",
      "x": 370,
      "y": 285,
      "at": 2
     },
     {
      "id": "deltas",
      "label": "Paired Deltas",
      "sub": "per-task winner",
      "icon": "split",
      "kind": "process",
      "x": 600,
      "y": 285,
      "at": 2
     },
     {
      "id": "test",
      "label": "McNemar /\nBootstrap",
      "sub": "significance",
      "icon": "calculator",
      "kind": "eval",
      "x": 840,
      "y": 285,
      "at": 3
     },
     {
      "id": "ship",
      "label": "Act",
      "sub": "switch / ship",
      "icon": "check",
      "kind": "user",
      "x": 840,
      "y": 450,
      "at": 6
     }
    ],
    "edges": [
     {
      "id": "e_a",
      "from": "cfga",
      "to": "tasks",
      "at": 2
     },
     {
      "id": "e_b",
      "from": "cfgb",
      "to": "tasks",
      "at": 2
     },
     {
      "id": "e_td",
      "from": "tasks",
      "to": "deltas",
      "label": "verifier(a), verifier(b)",
      "at": 2,
      "bend": -70
     },
     {
      "id": "e_dt",
      "from": "deltas",
      "to": "test",
      "at": 3
     },
     {
      "id": "e_n",
      "from": "noise",
      "to": "deltas",
      "style": "dashed",
      "at": 2
     },
     {
      "id": "e_s",
      "from": "test",
      "to": "ship",
      "label": "beats noise + reproduces",
      "at": 6
     }
    ],
    "groups": []
   },
   "steps": [
    {
     "title": "73% vs 70% may be pure noise",
     "short": "Problem",
     "tag": "PROBLEM",
     "body": [
      "The evaluation set is finite and outputs are stochastic, so score differences may be pure sampling noise. For a success rate p over n cases, SE(p) ≈ √(p(1 − p) / n).",
      "With 100 cases at 70%, the 95% confidence interval is about 70% ± 9 percentage points. “New model 73% vs old 70%” is not enough to justify switching."
     ],
     "code": "SE = sqrt(p * (1 - p) / n)\n   = sqrt(0.7 * 0.3 / 100) ≈ 0.046\n95% CI ≈ 70% ± 9pp",
     "active": [
      "noise"
     ],
     "badges": {
      "noise": "73 vs 70 = noise"
     }
    },
    {
     "title": "Pair the comparison",
     "short": "Paired",
     "tag": "SOLUTION",
     "body": [
      "When comparing two configurations on the same tasks, prefer paired analysis: record per task which one wins, and judge the difference with McNemar's test or a paired bootstrap — rather than subtracting two independent success rates.",
      "Pairing means both groups share the same tasks and random conditions, not two separate samples compared by their averages."
     ],
     "active": [
      "cfga",
      "cfgb",
      "tasks",
      "deltas",
      "e_a",
      "e_b",
      "e_td"
     ],
     "problem": "Subtracting two independent success rates leaves task-difficulty variance in the comparison."
    },
    {
     "title": "The paired loop",
     "short": "Code",
     "tag": "EXAMPLE",
     "body": [
      "Each task runs under both configs with the same fixed seeds; the verifier's verdicts form a paired delta, and the test runs over all deltas.",
      "This removes task-difficulty variance from the comparison: a hard task is hard for both configs, so only the difference counts."
     ],
     "code": "for task in paired_tasks:\n    for seed in fixed_seeds:\n        a = run(config_a, task, seed)\n        b = run(config_b, task, seed)\n        record_paired_delta(verifier(a), verifier(b))\nreturn paired_bootstrap_or_mcnemar(all_deltas)",
     "active": [
      "deltas",
      "test",
      "e_dt"
     ],
     "problem": "How does a paired comparison look in code?"
    },
    {
     "title": "Seeds and sample size",
     "short": "Seeds & n",
     "tag": "TECHNIQUE",
     "body": [
      "Each Agent run may differ, so run each configuration with several random seeds (say 3–5) and report the mean with the spread. A single run is only good for screening a direction.",
      "If the expected gain is only 2–3 points and the set has only a few dozen tasks, enlarge the sample first — standard error shrinks as 1/√n."
     ],
     "active": [
      "tasks",
      "noise"
     ],
     "badges": {
      "tasks": "3-5 seeds"
     },
     "problem": "One run per configuration, or a few dozen tasks, can't separate a 2-3 point gain from noise."
    },
    {
     "title": "Beware multiple comparisons",
     "short": "Multiple",
     "tag": "PITFALL",
     "body": [
      "Testing several hypotheses in parallel inflates false positives: by chance alone, one of many variants may look significant.",
      "Tighten the significance threshold, or re-run positive results independently before trusting them."
     ],
     "active": [
      "test"
     ],
     "badges": {
      "test": "tighten threshold"
     },
     "problem": "Test many variants at once and one may look significant by chance alone."
    },
    {
     "title": "Recap: three gates before acting",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "A score gap is worth acting on — switching models or shipping a change — only if it exceeds the noise, holds up under paired analysis, and can be reproduced.",
      "Otherwise, collect more tasks or seeds before deciding."
     ],
     "key": "Exceeds noise + survives pairing + reproduces = actionable.",
     "active": [
      "test",
      "ship",
      "e_s"
     ],
     "pst": [
      [
       "73% vs 70% may be noise",
       "Standard error and confidence interval"
      ],
      [
       "Task difficulty swamps the diff",
       "Paired analysis: McNemar / bootstrap"
      ],
      [
       "Single runs vary",
       "3-5 seeds; report mean and spread"
      ],
      [
       "Small gains on small sets",
       "Enlarge n: SE shrinks as 1/√n"
      ],
      [
       "Many variants, false positives",
       "Tighter threshold; independent rerun"
      ]
     ]
    }
   ],
   "pst": true
  },
  {
   "id": "7.8",
   "title": "Agent Observability",
   "subtitle": "You can't open the system — so read its traces like a doctor reads vitals.",
   "minutes": 9,
   "level": "Intermediate",
   "pages": "262-264",
   "stats": [
    {
     "icon": "git-branch",
     "label": "UNIT",
     "value": "Span"
    },
    {
     "icon": "timer",
     "label": "P95 LATENCY",
     "value": "8.4s"
    },
    {
     "icon": "check",
     "label": "TOOL SUCCESS",
     "value": "94.3%"
    }
   ],
   "learn": [
    "What observability means and why Agents make it harder",
    "The trace / span tree data model and standards (OpenTelemetry, OpenInference)",
    "What platforms like LangSmith add: dashboards, A/B tests, prompt versions",
    "How to turn production traces into evaluation assets"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "agent",
      "label": "Agent Run",
      "sub": "one task",
      "icon": "bot",
      "kind": "llm",
      "x": 130,
      "y": 280
     },
     {
      "id": "llmspan",
      "label": "LLM Span",
      "sub": "0.4s · 320 tok",
      "icon": "brain",
      "kind": "llm",
      "shape": "chip",
      "x": 370,
      "y": 140,
      "at": 3
     },
     {
      "id": "trace",
      "label": "Trace",
      "sub": "3.2s · $0.008",
      "icon": "git-branch",
      "kind": "process",
      "x": 370,
      "y": 280,
      "at": 3
     },
     {
      "id": "toolspan",
      "label": "Tool Span",
      "sub": "get_weather 1.8s",
      "icon": "wrench",
      "kind": "tool",
      "shape": "chip",
      "x": 370,
      "y": 420,
      "at": 3
     },
     {
      "id": "otel",
      "label": "OTel /\nOpenInference",
      "sub": "standard protocol",
      "icon": "network",
      "kind": "neutral",
      "x": 610,
      "y": 280,
      "at": 4
     },
     {
      "id": "platform",
      "label": "LangSmith",
      "sub": "Langfuse, Phoenix",
      "icon": "monitor",
      "kind": "eval",
      "x": 850,
      "y": 280,
      "at": 5
     },
     {
      "id": "dash",
      "label": "Dashboard",
      "sub": "cost, p95, quality",
      "icon": "bar-chart-3",
      "kind": "eval",
      "x": 850,
      "y": 110,
      "at": 5
     },
     {
      "id": "evalset",
      "label": "Eval Set",
      "sub": "new regressions",
      "icon": "database",
      "kind": "data",
      "shape": "cyl",
      "x": 610,
      "y": 450,
      "at": 6
     },
     {
      "id": "anon",
      "label": "Anonymize",
      "sub": "strip user data, keys",
      "icon": "lock",
      "kind": "warn",
      "x": 850,
      "y": 450,
      "at": 6
     }
    ],
    "edges": [
     {
      "id": "e_at",
      "from": "agent",
      "to": "trace",
      "label": "emits",
      "at": 3
     },
     {
      "id": "e_tl",
      "from": "trace",
      "to": "llmspan",
      "at": 3
     },
     {
      "id": "e_tt",
      "from": "trace",
      "to": "toolspan",
      "at": 3
     },
     {
      "id": "e_to",
      "from": "trace",
      "to": "otel",
      "at": 4
     },
     {
      "id": "e_op",
      "from": "otel",
      "to": "platform",
      "label": "any backend",
      "at": 5
     },
     {
      "id": "e_pd",
      "from": "platform",
      "to": "dash",
      "at": 5
     },
     {
      "id": "e_pa",
      "from": "platform",
      "to": "anon",
      "label": "failed cases",
      "at": 6
     },
     {
      "id": "e_ae",
      "from": "anon",
      "to": "evalset",
      "at": 6
     }
    ],
    "groups": [
     {
      "id": "g_tree",
      "label": "SPAN TREE",
      "x": 280,
      "y": 90,
      "w": 180,
      "h": 370,
      "at": 3
     }
    ]
   },
   "steps": [
    {
     "title": "You can't open an Agent and watch it",
     "short": "Problem",
     "tag": "PROBLEM",
     "body": [
      "Observability comes from distributed systems: you can't open the system and watch it work, so you infer from its logs, metrics and traces — like a doctor diagnosing from temperature, blood pressure and imaging.",
      "Agents make it harder: the same input can produce different outputs, multi-round reasoning and tool calls create complex paths, and the model's “thinking” is opaque from outside."
     ],
     "active": [
      "agent"
     ]
    },
    {
     "title": "Why it pays off",
     "short": "Value",
     "tag": "TECHNIQUE",
     "body": [
      "Problem diagnosis: complete traces let you replay the whole process instead of guessing. Continuous optimization: see which tasks need many iterations, which tools have the lowest success rate, which retrieval queries always return empty.",
      "Cost management: operating costs can differ by one or two orders of magnitude between tasks, and tracing surfaces the expensive outliers. Accumulated traces underpin later system and model improvement."
     ],
     "active": [
      "agent"
     ],
     "badges": {
      "agent": "10-100× cost spread"
     },
     "problem": "Without recorded runs, teams guess at failures and can't spot the costly outliers."
    },
    {
     "title": "Traces and spans",
     "short": "Span tree",
     "tag": "TECHNIQUE",
     "body": [
      "One task execution = one trace; each LLM call, tool call and retrieval = a span recording input/output, start/end times, token use and errors. Parent-child spans form an execution tree, e.g. an “Agent Main Loop” span with LLM Call and Tool Call children.",
      "Example: “Check Beijing weather for user tomorrow” (3.2s, $0.008): LLM intent recognition (0.4s, 320 tokens) → get_weather(Beijing) via MCP (1.8s; HTTP 1.6s + parse) → LLM generate response (0.8s, 580 tokens) → send_message (0.2s)."
     ],
     "active": [
      "trace",
      "llmspan",
      "toolspan",
      "e_at",
      "e_tl",
      "e_tt"
     ],
     "problem": "What data model captures a branching run of LLM calls, tool calls and retrievals?"
    },
    {
     "title": "Standard protocols decouple",
     "short": "Standards",
     "tag": "SOLUTION",
     "body": [
      "OpenTelemetry is the general-purpose distributed tracing standard; OpenInference defines LLM-specific semantic conventions on top — how to record prompts, model parameters, token usage.",
      "Standards decouple collection from analysis: the same trace data can feed different backends, avoiding vendor lock-in."
     ],
     "active": [
      "otel",
      "e_to"
     ],
     "problem": "Traces in one vendor's own format lock analysis to that vendor."
    },
    {
     "title": "Platforms close the loop",
     "short": "Platforms",
     "tag": "EXAMPLE",
     "body": [
      "LangSmith (also Langfuse, Arize Phoenix) records each execution as a trace session with causal links, using asynchronous batch collection so tracing doesn't add latency. It supports A/B testing with rollback or gradual scaling, prompt version management tied to runtime data, and shared traces.",
      "A sample dashboard: today $12.30 (1,200 calls), month $340 (34K calls); anomaly — task#892 looped search 14 times, costing $2.1; P50/P95/P99 = 2.1s / 8.4s / 15.2s; tool success 94.3%; task success 87%; hallucination 2.1%; 0 security violations; satisfaction 4.3/5."
     ],
     "active": [
      "platform",
      "dash",
      "e_op",
      "e_pd"
     ],
     "badges": {
      "dash": "task#892: 14 loops"
     },
     "problem": "Traces alone don't close the loop from spotting an issue to A/B testing and versioning the fix."
    },
    {
     "title": "Turn traces into evaluation assets",
     "short": "Eval assets",
     "tag": "SOLUTION",
     "body": [
      "The most valuable use: extract failed and suspicious production cases → anonymize (strip user data and keys) → distill into new test cases and regression tests.",
      "The eval set stops being static and becomes a living asset tracking the real user distribution: today's production failures become tomorrow's baseline guards. Observability “sees” the real world; evaluation solidifies it into repeatable standards."
     ],
     "key": "Today's production failure is tomorrow's regression test.",
     "active": [
      "platform",
      "anon",
      "evalset",
      "e_pa",
      "e_ae"
     ],
     "problem": "A static eval set drifts away from what real users actually do."
    },
    {
     "title": "Recap: see, then solidify",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "Traces built from spans, recorded with open standards, analyzed in platforms with cost, latency and quality dashboards — and fed back as anonymized regression cases.",
      "With observability and an evaluation set in place, the next step is translating results into system improvements."
     ],
     "active": [
      "agent",
      "trace",
      "llmspan",
      "toolspan",
      "otel",
      "platform",
      "dash",
      "anon",
      "evalset"
     ],
     "pst": [
      [
       "The Agent's run is opaque",
       "Infer from logs, metrics and traces"
      ],
      [
       "Guessing at failures and cost",
       "Replayable traces show where and why"
      ],
      [
       "Branching runs are hard to record",
       "Trace = tree of spans"
      ],
      [
       "Vendor lock-in",
       "OpenTelemetry + OpenInference"
      ],
      [
       "Traces don't close the loop",
       "Platforms: dashboards, A/B, prompts"
      ],
      [
       "Eval set drifts from reality",
       "Anonymized failures → regression tests"
      ]
     ]
    }
   ],
   "pst": true
  },
  {
   "id": "7.9",
   "title": "From Benchmark Report to Fix",
   "subtitle": "Evidence from one round authorizes only the next action its scope supports.",
   "minutes": 12,
   "level": "Advanced",
   "pages": "264-267",
   "stats": [
    {
     "icon": "bar-chart-3",
     "label": "HEADLINE",
     "value": "88%"
    },
    {
     "icon": "target",
     "label": "WI-FI SLICE",
     "value": "25%"
    },
    {
     "icon": "zap",
     "label": "TOKENS VS CTRL",
     "value": "1×"
    }
   ],
   "learn": [
    "Why you check the evaluation system before touching the Agent",
    "How to read a report for failure clusters instead of headline scores",
    "Staged one-variable experiments: H1, H5, H5C on AndroidWorld",
    "Gating deployment on a larger, reference-environment rerun"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "check",
      "label": "Check Eval\nFirst",
      "sub": "verifier, resources",
      "icon": "shield-alert",
      "kind": "warn",
      "x": 160,
      "y": 420
     },
     {
      "id": "observe",
      "label": "Observe",
      "sub": "find clusters",
      "icon": "eye",
      "kind": "eval",
      "x": 160,
      "y": 150,
      "at": 2
     },
     {
      "id": "hypo",
      "label": "Hypothesize",
      "sub": "cheapest first",
      "icon": "lightbulb",
      "kind": "model",
      "x": 500,
      "y": 110,
      "at": 3
     },
     {
      "id": "exper",
      "label": "Experiment",
      "sub": "one variable",
      "icon": "flask-conical",
      "kind": "process",
      "x": 840,
      "y": 150,
      "at": 3
     },
     {
      "id": "slice",
      "label": "Wi-Fi Slice",
      "sub": "4 tasks, API 35",
      "icon": "phone",
      "kind": "env",
      "x": 500,
      "y": 290,
      "at": 2
     },
     {
      "id": "decide",
      "label": "Decide",
      "sub": "success vs tokens",
      "icon": "scale",
      "kind": "user",
      "x": 840,
      "y": 420,
      "at": 6
     },
     {
      "id": "iterate",
      "label": "Iterate",
      "sub": "116 × 5 rerun",
      "icon": "repeat",
      "kind": "process",
      "x": 500,
      "y": 450,
      "at": 7
     }
    ],
    "edges": [
     {
      "id": "e_co",
      "from": "check",
      "to": "observe",
      "label": "trust signal",
      "at": 2
     },
     {
      "id": "e_oh",
      "from": "observe",
      "to": "hypo",
      "at": 3
     },
     {
      "id": "e_he",
      "from": "hypo",
      "to": "exper",
      "at": 3
     },
     {
      "id": "e_es",
      "from": "exper",
      "to": "slice",
      "style": "dashed",
      "label": "run",
      "at": 3
     },
     {
      "id": "e_ed",
      "from": "exper",
      "to": "decide",
      "at": 6
     },
     {
      "id": "e_di",
      "from": "decide",
      "to": "iterate",
      "at": 7
     },
     {
      "id": "e_io",
      "from": "iterate",
      "to": "observe",
      "style": "dashed",
      "at": 7
     }
    ],
    "groups": []
   },
   "steps": [
    {
     "title": "A drop may be the evaluator, not the Agent",
     "short": "Problem",
     "tag": "PROBLEM",
     "body": [
      "This section is the methodology of iterative Harness optimization: find Harness weak points (insufficient context? missing constraints? inadequate validation? late feedback?), fix them, re-evaluate.",
      "When performance drops, check the evaluation system before the Agent. Resource-starved runtimes killing processes (random failures), verifier bugs marking correct answers wrong, test cases drifting from production — in headline numbers all of these look identical to model degradation. Only full traces tell them apart."
     ],
     "key": "Steer by a distorted signal and the correction is wrong from the very first step.",
     "active": [
      "check"
     ]
    },
    {
     "title": "88% hides a coherent cluster",
     "short": "Read report",
     "tag": "EXAMPLE",
     "body": [
      "The starting report: one run on each of 116 AndroidWorld tasks, about 88% overall. But three of the four SystemWifiTurn* tasks failed, their traces navigating back and forth without confirming final state. Two explanations fit: the Agent didn't know where to go, or the UI representation it received was incomplete.",
      "Raising the step limit would mislead — recasting “can't see the control” as “needs more persistence.” Locate clusters by task and capability tag, replay traces, decide whether failure arose in observation, reasoning, action or verification, then choose a variable. The case is a deliberately narrow slice: four Wi-Fi tasks on an API 35 emulator."
     ],
     "active": [
      "observe",
      "slice"
     ],
     "badges": {
      "slice": "3 of 4 fail"
     },
     "problem": "An 88% headline hides which tasks fail and why."
    },
    {
     "title": "H1: add navigation instructions",
     "short": "H1 prompt",
     "tag": "EXAMPLE",
     "body": [
      "Test the cheapest explanation first. H1 assumed a navigation-knowledge gap: only the treatment got Wi-Fi navigation and final-state-checking instructions.",
      "Result: success 25% → 25%, tokens 0.47× control. No gain — the prompt was not the bottleneck. Retain the original prompt."
     ],
     "stats": [
      null,
      "25%",
      "0.47×"
     ],
     "active": [
      "hypo",
      "exper",
      "e_oh",
      "e_he",
      "e_es"
     ],
     "badges": {
      "exper": "H1: 25% → 25%"
     },
     "problem": "Is the Wi-Fi failure a navigation-knowledge gap that more instructions can fix?"
    },
    {
     "title": "H5: what can the Agent see?",
     "short": "H5 tree",
     "tag": "EXAMPLE",
     "body": [
      "Round two asked about observation. H5 replaced the API-35-incompatible accessibility feed with AndroidWorld's supported UIAutomator tree.",
      "Result: success 25% → 100% — but tokens surged to 2.498× control. The right mechanism, at too high a cost: keep optimizing."
     ],
     "stats": [
      null,
      "100%",
      "2.498×"
     ],
     "active": [
      "exper",
      "slice",
      "e_es"
     ],
     "badges": {
      "exper": "H5: 25% → 100%"
     },
     "problem": "If the prompt isn't the bottleneck, is the Agent missing what it needs to see?"
    },
    {
     "title": "H5C: compact the tree",
     "short": "H5C",
     "tag": "SOLUTION",
     "body": [
      "H5C added no new information: it removed invisible, textless, non-actionable container nodes to see if success held with less noise.",
      "Result: 100% → 100%, tokens 0.506× — success preserved, tokens halved. Advance to a full rerun."
     ],
     "stats": [
      null,
      "100%",
      "0.506×"
     ],
     "active": [
      "exper",
      "slice"
     ],
     "badges": {
      "exper": "H5C: tokens ½"
     },
     "problem": "The full UI tree fixed success but cost about 2.5× the tokens."
    },
    {
     "title": "Why the staged design worked",
     "short": "Lessons",
     "tag": "TECHNIQUE",
     "body": [
      "Across all three rounds the model, task parameters, seed, step limit and emulator stayed fixed, and arm order alternated. The residual problem from one round became the sole change in the next, so attribution was straightforward.",
      "Lessons: more detailed instructions can't restore information the Agent never received — investigate observation before expanding prompts. But more input isn't always better: the full tree fixed visibility while flooding context. No model changed; the Harness's UI representation decided first whether the task was possible, then whether it was economical."
     ],
     "active": [
      "decide",
      "e_ed"
     ],
     "badges": {
      "decide": "observation > prompt"
     },
     "problem": "Why could each round's result be attributed to one cause, and what does that teach?"
    },
    {
     "title": "Gate before you deploy",
     "short": "Gate",
     "tag": "PITFALL",
     "body": [
      "Four tasks per arm can decide whether a larger rerun is worthwhile — not estimate AndroidWorld success. Passing H5C earns only a bigger test: a five-seed run over all 116 tasks in the Pixel 6 / API 33 reference environment with the full third-party app set.",
      "Gate: success non-inferior, tokens ≤ 75% of original, latency ≤ 1.5×. Until then, 4/4 on the slice must not be reported as 100% system-wide success."
     ],
     "active": [
      "iterate",
      "e_di",
      "e_io"
     ],
     "badges": {
      "iterate": "116 × 5 seeds"
     },
     "problem": "4/4 on a four-task slice tempts you to claim system-wide success."
    },
    {
     "title": "Recap: observe → hypothesize → decide",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "H1 showed more prompt detail wouldn't help; H5 found the mechanism and revealed a cost problem; H5C fixed it and qualified for broader testing.",
      "A good benchmark report states more than a score: where the conclusion applies, which guardrails failed, and what must be tested next — turning Agent engineering from alchemy into science."
     ],
     "active": [
      "check",
      "observe",
      "hypo",
      "exper",
      "slice",
      "decide",
      "iterate"
     ],
     "pst": [
      [
       "A drop may be the evaluator's fault",
       "Check the eval system first"
      ],
      [
       "88% hides a failing cluster",
       "Read failure clusters, replay traces"
      ],
      [
       "Is it missing knowledge?",
       "H1 prompt: 25% → 25%, no gain"
      ],
      [
       "Is it missing observation?",
       "H5 UI tree: 25% → 100%"
      ],
      [
       "Fix costs 2.5× tokens",
       "H5C compact tree: tokens halved"
      ],
      [
       "Attributing each change",
       "One variable per round"
      ],
      [
       "Slice success over-claimed",
       "Gate on a full 116-task rerun"
      ]
     ]
    }
   ],
   "pst": true
  },
  {
   "id": "7.10",
   "title": "Internal Evaluation Infrastructure",
   "subtitle": "External evaluation says how good it is; internal says which change made it better.",
   "minutes": 11,
   "level": "Advanced",
   "pages": "267-269",
   "stats": [
    {
     "icon": "puzzle",
     "label": "COMPONENTS",
     "value": "5"
    },
    {
     "icon": "sliders-horizontal",
     "label": "FLAG LAYERS",
     "value": "2"
    },
    {
     "icon": "bot",
     "label": "CASE",
     "value": "OpenClaw"
    }
   ],
   "learn": [
    "Ablation switches and how they reveal feature debt",
    "A/B tests: multiple variants, mechanism vs target metrics, guardrails",
    "Compile-time vs runtime feature flags",
    "Prompt sensitivity assessment and privacy-aware analytics"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "product",
      "label": "Agent Product",
      "sub": "e.g. OpenClaw",
      "icon": "bot",
      "kind": "llm",
      "x": 500,
      "y": 280
     },
     {
      "id": "ablation",
      "label": "Ablation",
      "sub": "bare-model baseline",
      "icon": "scissors",
      "kind": "process",
      "x": 150,
      "y": 130,
      "at": 3
     },
     {
      "id": "ab",
      "label": "A/B Testing",
      "sub": "variants + guardrails",
      "icon": "split",
      "kind": "eval",
      "x": 500,
      "y": 100,
      "at": 4
     },
     {
      "id": "flags",
      "label": "Feature Flags",
      "sub": "compile + runtime",
      "icon": "sliders-horizontal",
      "kind": "tool",
      "x": 850,
      "y": 130,
      "at": 6
     },
     {
      "id": "prompt",
      "label": "Prompt\nSensitivity",
      "sub": "render @ commit",
      "icon": "code",
      "kind": "context",
      "x": 150,
      "y": 430,
      "at": 7
     },
     {
      "id": "privacy",
      "label": "Privacy\nAnalytics",
      "sub": "typed wrappers",
      "icon": "lock",
      "kind": "warn",
      "x": 850,
      "y": 430,
      "at": 8
     },
     {
      "id": "answer",
      "label": "Which Change\nHelped?",
      "sub": "evidence",
      "icon": "target",
      "kind": "user",
      "x": 500,
      "y": 455,
      "at": 9
     }
    ],
    "edges": [
     {
      "id": "e_ab",
      "from": "ablation",
      "to": "product",
      "label": "disable",
      "at": 3
     },
     {
      "id": "e_aa",
      "from": "ab",
      "to": "product",
      "label": "split users",
      "at": 4
     },
     {
      "id": "e_fl",
      "from": "flags",
      "to": "product",
      "label": "switch",
      "at": 6
     },
     {
      "id": "e_pr",
      "from": "prompt",
      "to": "product",
      "label": "CI",
      "at": 7
     },
     {
      "id": "e_pv",
      "from": "privacy",
      "to": "product",
      "label": "safe data",
      "at": 8
     },
     {
      "id": "e_ans",
      "from": "product",
      "to": "answer",
      "at": 9
     }
    ],
    "groups": []
   },
   "steps": [
    {
     "title": "Which change actually made it better?",
     "short": "Problem",
     "tag": "PROBLEM",
     "body": [
      "External evaluation says how good an Agent product is, but not which change made it better. A product ships thinking mode, context compression, automatic memory and background tasks, and its system prompt changes from commit to commit. Does each feature truly improve the experience, or just feel useful? Did the last prompt edit help or hurt?",
      "Answering needs experiments built into the product itself, and data to run them on, even though Agents handle sensitive content."
     ],
     "active": [
      "product"
     ],
     "badges": {
      "product": "which change helped?"
     }
    },
    {
     "title": "From external to internal evaluation",
     "short": "Shift",
     "tag": "TECHNIQUE",
     "body": [
      "So far the chapter evaluated Agents from the outside. The best Agent products also build continuous self-evaluation into the product.",
      "Using OpenClaw (Chapter 5) and public analyses of leading Coding Agents, this section shows an internal system that embeds ML research methodology into product engineering."
     ],
     "active": [
      "product"
     ],
     "problem": "Outside-in evaluation can't attribute a gain or loss to one feature or change."
    },
    {
     "title": "Ablation as routine engineering",
     "short": "Ablation",
     "tag": "SOLUTION",
     "body": [
      "OpenClaw has a master switch that disables several major features at once — thinking mode, context compression, automatic memory, background tasks — creating a “bare model” baseline. Does a feature truly improve the experience, or just feel useful?",
      "The switch must be injected very early in startup, before any module-level constant captures configuration — so ablation must be designed in from the start. Running it before each major release uncovers feature debt: features once effective but no longer needed as models evolve."
     ],
     "key": "Every major feature should be independently disableable, and its actual contribution regularly verified.",
     "active": [
      "ablation",
      "e_ab"
     ],
     "badges": {
      "product": "bare model"
     },
     "problem": "Features that once helped may no longer be needed as models evolve, yet nobody checks."
    },
    {
     "title": "A/B: more than two arms",
     "short": "Variants",
     "tag": "TECHNIQUE",
     "body": [
      "Mature products A/B test their own behavior: randomly split users between old and new versions and compare real data.",
      "Use multiple progressive variants, not just with/without — e.g. a control plus three groups with progressively stricter prompt constraints. This reveals dose-response relationships and helps find the optimal point."
     ],
     "active": [
      "ab",
      "e_aa"
     ],
     "problem": "An offline set can't show a change's effect on real users, and with/without hides the best dose."
    },
    {
     "title": "Mechanism metric ≠ target metric",
     "short": "Mechanism",
     "tag": "PITFALL",
     "body": [
      "The easiest mistake: optimizing what you change. Testing “shorten the Agent's plan file,” plan length is a mechanism metric; the target may be session-level cost. Shorter plans might cut cost — or cause more edit-check-edit loops and higher total output.",
      "Set guardrail metrics — stop if satisfaction falls, operations increase or errors rise, even when the target improves. Record baseline statistics: sample size, percentiles, correlations (e.g. “rejection rate increases monotonically with plan size”) — without them you can't judge significance."
     ],
     "key": "Ask: is what I'm changing the same as what I truly care about? If not, prioritize the target.",
     "active": [
      "ab"
     ],
     "badges": {
      "ab": "guardrails"
     },
     "problem": "Optimizing what you change, like plan length, can hurt what you care about, like session cost."
    },
    {
     "title": "Two-layer feature flags",
     "short": "Flags",
     "tag": "SOLUTION",
     "body": [
      "A feature flag is a remote switch enabling a function without redeploying — for experimentation, gradual rollout and emergency circuit breaking. Compile-time flags physically remove code from the build: internal features don't exist in external builds, even to reverse engineering — a clean ablation.",
      "Runtime flags are delivered by the server and cached on disk; reading slightly stale config beats blocking startup on the network. Group assignment comes from an experimentation platform (e.g. GrowthBook), and each exposure event is logged at most once per session to avoid polluting data."
     ],
     "key": "Feature flags are first-class architectural components, not debugging tools.",
     "active": [
      "flags",
      "e_fl"
     ],
     "problem": "Experiments, gradual rollout and emergency shutoff can't wait for a redeploy."
    },
    {
     "title": "Prompt sensitivity assessment",
     "short": "Prompts",
     "tag": "SOLUTION",
     "body": [
      "The system prompt is the core “code” of Agent behavior, yet often lacks version control and regression tests. OpenClaw provides a tool that extracts the fully rendered system prompt at any Git revision — with all dynamic conditions expanded — to answer: which commit changed the prompt, and what did it do to the eval set?",
      "Practices: (1) make the prompt deterministically renderable; (2) keep versioned snapshots; (3) run eval-set regression on every prompt change, just like CI for code."
     ],
     "active": [
      "prompt",
      "e_pr"
     ],
     "problem": "The system prompt drives behavior yet often lacks version control and regression tests."
    },
    {
     "title": "Privacy-aware analytics",
     "short": "Privacy",
     "tag": "SOLUTION",
     "body": [
      "Evaluation needs data; Agents handle sensitive content. OpenClaw's analytics interface only accepts values wrapped in special types whose names act as an audit trail — declaring “I have verified this is not code or a file path.” Privacy becomes a compile-time type check, not a document.",
      "Design privacy in from the start. If analytics can't collect data safely, you can't evaluate — and privacy-aware design forces precision about what truly needs measuring."
     ],
     "active": [
      "privacy",
      "e_pv"
     ],
     "problem": "Evaluation needs data, but Agents handle sensitive content such as code and file paths."
    },
    {
     "title": "Recap: evaluation in every decision",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "Ablation finds which features matter; A/B testing quantifies each change; feature flags enable experiments and rollback; prompt sensitivity puts the prompt into CI; privacy-aware analytics keeps collection compliant.",
      "Together: evaluation-driven product engineering — not evaluating occasionally, but embedding evaluation into every product decision."
     ],
     "active": [
      "product",
      "ablation",
      "ab",
      "flags",
      "prompt",
      "privacy",
      "answer",
      "e_ans"
     ],
     "pst": [
      [
       "Which change helped?",
       "Internal, in-product evaluation"
      ],
      [
       "Features may be dead weight",
       "Ablation switch → bare-model baseline"
      ],
      [
       "Effect on real users unknown",
       "A/B with progressive variants"
      ],
      [
       "Optimizing the wrong metric",
       "Target metric + guardrails"
      ],
      [
       "Experiments need redeploys",
       "Compile-time + runtime feature flags"
      ],
      [
       "Prompt changes go untested",
       "Renderable, versioned prompts in CI"
      ],
      [
       "Data collection risks privacy",
       "Typed, audited analytics values"
      ]
     ]
    }
   ],
   "pst": true
  },
  {
   "id": "7.11",
   "title": "Simulation Environments",
   "subtitle": "The scoring script becomes the reward script: the bridge to post-training.",
   "minutes": 10,
   "level": "Advanced",
   "pages": "269-271",
   "stats": [
    {
     "icon": "repeat",
     "label": "EPISODES",
     "value": "Millions"
    },
    {
     "icon": "zap",
     "label": "AWORLD SPEEDUP",
     "value": "14.6×"
    },
    {
     "icon": "wrench",
     "label": "AWORLD TOOLS",
     "value": "126"
    }
   ],
   "learn": [
    "How simulation environments differ from evaluation environments",
    "Why validators become RLVR reward functions",
    "The two new demands of training: reset semantics and throughput",
    "The fidelity–scalability spectrum and domain randomization"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "validator",
      "label": "Validator /\nRubric",
      "sub": "from evaluation",
      "icon": "list-checks",
      "kind": "eval",
      "x": 130,
      "y": 130,
      "at": 3
     },
     {
      "id": "reward",
      "label": "Reward Fn",
      "sub": "RLVR",
      "icon": "trophy",
      "kind": "model",
      "x": 370,
      "y": 130,
      "at": 3
     },
     {
      "id": "sim",
      "label": "Sim Env",
      "sub": "practice + auto-score",
      "icon": "box",
      "kind": "env",
      "x": 620,
      "y": 130
     },
     {
      "id": "train",
      "label": "Post-Training",
      "sub": "Chapter 8",
      "icon": "graduation-cap",
      "kind": "llm",
      "x": 860,
      "y": 130,
      "at": 4
     },
     {
      "id": "demands",
      "label": "Reset +\nThroughput",
      "sub": "training-grade",
      "icon": "triangle-alert",
      "kind": "warn",
      "x": 620,
      "y": 290,
      "at": 4
     },
     {
      "id": "mock",
      "label": "Mock API",
      "sub": "million/hour",
      "icon": "code",
      "kind": "neutral",
      "x": 130,
      "y": 450,
      "at": 5
     },
     {
      "id": "aworld",
      "label": "AWorld",
      "sub": "26 MCP servers",
      "icon": "server",
      "kind": "tool",
      "x": 370,
      "y": 450,
      "at": 5
     },
     {
      "id": "robotwin",
      "label": "RoboTwin2",
      "sub": "physics engine",
      "icon": "cpu",
      "kind": "env",
      "x": 620,
      "y": 450,
      "at": 5
     },
     {
      "id": "real",
      "label": "Real World",
      "sub": "non-resettable",
      "icon": "globe",
      "kind": "user",
      "x": 860,
      "y": 450,
      "at": 5
     }
    ],
    "edges": [
     {
      "id": "e_vr",
      "from": "validator",
      "to": "reward",
      "label": "becomes",
      "at": 3
     },
     {
      "id": "e_rs",
      "from": "reward",
      "to": "sim",
      "at": 3
     },
     {
      "id": "e_st",
      "from": "sim",
      "to": "train",
      "label": "episodes",
      "at": 4
     },
     {
      "id": "e_sd",
      "from": "sim",
      "to": "demands",
      "style": "dashed",
      "at": 4
     },
     {
      "id": "f1",
      "from": "mock",
      "to": "aworld",
      "style": "dashed",
      "at": 5
     },
     {
      "id": "f2",
      "from": "aworld",
      "to": "robotwin",
      "style": "dashed",
      "label": "fidelity →",
      "at": 5
     },
     {
      "id": "f3",
      "from": "robotwin",
      "to": "real",
      "style": "dashed",
      "at": 5
     }
    ],
    "groups": [
     {
      "id": "g_spec",
      "label": "FIDELITY ↑ · SCALABILITY ↓",
      "x": 50,
      "y": 390,
      "w": 900,
      "h": 120,
      "at": 5
     }
    ]
   },
   "steps": [
    {
     "title": "Training can't practice on the real world",
     "short": "Problem",
     "tag": "PROBLEM",
     "body": [
      "Post-training (Chapter 8) needs the Agent to practice the same kinds of tasks over and over. The real world cannot host that: it has perfect fidelity but is non-resettable, and hitting real APIs brings bans and side effects.",
      "An evaluation set needs only a few thousand runs to draw conclusions; training must feed millions of interactions, each from a clean state, without letting the Agent simply memorize the configurations. What must an evaluation environment become to serve training?"
     ],
     "active": [
      "sim"
     ],
     "badges": {
      "sim": "millions of episodes?"
     }
    },
    {
     "title": "When evaluation becomes training",
     "short": "Sim env",
     "tag": "TECHNIQUE",
     "body": [
      "The endpoint of evaluation is improvement; its strongest form is training. When the goal expands from evaluating capabilities to cultivating them (Chapter 8), the evaluation environment becomes a simulation environment: a virtual playground where the Agent practices repeatedly and is scored automatically.",
      "Differences: far higher interaction frequency (millions vs thousands), randomization to prevent memorizing configurations, and immediate feedback. Simulation environments are digital (information processing) or embodied (physical perception and manipulation)."
     ],
     "active": [
      "sim"
     ],
     "problem": "Evaluation environments run thousands of times; training needs a place to practice millions of times."
    },
    {
     "title": "The validator is the reward",
     "short": "RLVR",
     "tag": "TECHNIQUE",
     "body": [
      "Evaluation assets convert almost seamlessly into training signals: a well-defined Rubric or validator is essentially a reward function for Reinforcement Learning with Verifiable Rewards (RLVR). The scoring script becomes the reward script.",
      "Whether a test passes or a state meets the standard serves both as evaluation criterion and as reinforcement-learning reward."
     ],
     "key": "Every good verifier you build for evaluation is a future reward function.",
     "active": [
      "validator",
      "reward",
      "sim",
      "e_vr",
      "e_rs"
     ],
     "problem": "Reinforcement learning needs an automatic score for every episode."
    },
    {
     "title": "Training-grade reset and throughput",
     "short": "Demands",
     "tag": "PITFALL",
     "body": [
      "Reliable reset semantics: training runs millions of episodes (one full interaction from initial state to completion), and each must reset to a deterministic, clean state — otherwise residual state from the previous episode contaminates the gradient signal.",
      "Throughput far beyond evaluation: a few thousand runs suffice to draw conclusions, but training must feed millions of interactions in acceptable wall-clock time. Parallelism and per-instance overhead decide whether training is feasible at all."
     ],
     "active": [
      "demands",
      "train",
      "e_st",
      "e_sd"
     ],
     "badges": {
      "demands": "clean reset"
     },
     "problem": "Residual state between episodes contaminates gradients, and slow environments make training infeasible."
    },
    {
     "title": "The fidelity spectrum",
     "short": "Spectrum",
     "tag": "TECHNIQUE",
     "body": [
      "Fidelity trades against scalability. Mock APIs run at unit-test level, millions of times per hour. AWorld's MCP sandbox and the AndroidWorld simulator (116 real-app tasks, UI Automator) sit in the middle. Isaac Gym offers thousands of GPU-parallel instances at slightly compromised accuracy; RoboTwin2's physics engine gives high-precision collisions on a single CPU instance.",
      "The real world has perfect fidelity — but is non-resettable."
     ],
     "active": [
      "mock",
      "aworld",
      "robotwin",
      "real",
      "f1",
      "f2",
      "f3"
     ],
     "badges": {
      "real": "can't reset"
     },
     "problem": "Higher fidelity costs throughput: where on the spectrum should training run?"
    },
    {
     "title": "Digital: AWorld's MCP sandbox",
     "short": "AWorld",
     "tag": "EXAMPLE",
     "body": [
      "AWorld builds a controllable MCP server sandbox for GAIA tasks: 26 MCP servers covering 126 tool functions, avoiding the bans and side effects of hitting real APIs. All tool calls are replayable and auditable.",
      "Its distributed architecture cut serial execution time from 7695 seconds to 525 seconds (14.6× speedup), and stateless design keeps every instance independent for efficient parallelism."
     ],
     "active": [
      "aworld"
     ],
     "badges": {
      "aworld": "7695s → 525s"
     },
     "problem": "Real APIs bring bans and side effects, and serial execution is far too slow."
    },
    {
     "title": "Embodied: OpenVLA + RoboTwin2",
     "short": "Embodied",
     "tag": "EXAMPLE",
     "body": [
      "RoboTwin2 builds dual-arm manipulation on a physics engine (SAPIEN), randomizing object positions, orientations and appearance. Observations: three 224×224 RGB cameras (head + both wrists) plus a 14-dim joint state; actions: a 14-dim control vector (7 DOF per arm).",
      "OpenVLA combines a SigLIP vision encoder, a Llama 2 7B backbone and an action decoder; Action Chunking emits 25 consecutive actions at once (25 steps × 25 = 625 control steps) for “Put the can into the pot.” OSWorld resets via VM snapshots; all such environments also need Chapter 4's isolation and virtual-identity mechanisms."
     ],
     "active": [
      "robotwin"
     ],
     "badges": {
      "robotwin": "25-action chunks"
     },
     "problem": "What does a simulation environment look like for physical manipulation?"
    },
    {
     "title": "Domain randomization",
     "short": "Random",
     "tag": "SOLUTION",
     "body": [
      "High fidelity transfers better to reality but costs more compute. Randomization is another fidelity dimension: moderate randomization improves generalization; excessive randomization makes tasks too hard. RoboTwin2 varies position over 60cm and orientation ±22.5°.",
      "Domain randomization narrows the sim-to-real gap by varying physics, appearance and sensor noise — like practicing grasps under many lights and angles. In digital environments, sim-to-real shows up as rendering and response-time differences, mitigated by randomizing latency and failures."
     ],
     "active": [
      "robotwin",
      "sim"
     ],
     "badges": {
      "sim": "randomize"
     },
     "problem": "Policies trained in one fixed simulation break under real lighting, physics and latency."
    },
    {
     "title": "Recap: the bridge to Chapter 8",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "Validators become reward functions; evaluation environments become simulation environments that demand clean resets and massive throughput, placed deliberately on the fidelity–scalability spectrum.",
      "The evaluation system closes its loop — environment, dataset, automated methods, analysis, improvement — and hands its assets to post-training (Chapter 8) and self-evolution (Chapter 9)."
     ],
     "active": [
      "validator",
      "reward",
      "sim",
      "train",
      "demands",
      "mock",
      "aworld",
      "robotwin",
      "real"
     ],
     "pst": [
      [
       "Can't practice on the real world",
       "Simulation environments"
      ],
      [
       "Training needs a reward",
       "The validator is the reward (RLVR)"
      ],
      [
       "Dirty state, slow episodes",
       "Clean resets + massive throughput"
      ],
      [
       "Fidelity vs scalability",
       "Place the env deliberately on the spectrum"
      ],
      [
       "Real APIs: bans, side effects",
       "Replayable MCP sandbox (AWorld)"
      ],
      [
       "Physical manipulation",
       "Physics-engine sim (RoboTwin2)"
      ],
      [
       "Sim-to-real gap",
       "Moderate domain randomization"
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
    "q": "In a model swap experiment, you hold the Harness constant and plug in a much stronger model, but the score barely moves. What is the most direct reading?",
    "options": [
     "It should use Pass@k, not Pass^k",
     "The eval set is contaminated",
     "The Harness is the bottleneck",
     "The model is the bottleneck"
    ],
    "answer": 2,
    "why": "If a stronger model doesn't raise the score, the limit lies in the Harness (prompts, tools, feedback loops), not model capability."
   },
   {
    "q": "With independent runs and single-run success p = 0.6, what are Pass@5 and Pass^5 approximately?",
    "options": [
     "7.8% and 99.0%",
     "92% and 40%",
     "60% and 60%",
     "99.0% and 7.8%"
    ],
    "answer": 3,
    "why": "Pass@5 = 1 − 0.4^5 ≈ 99.0%; Pass^5 = 0.6^5 ≈ 7.8%. Only the latter reflects business reliability."
   },
   {
    "q": "Why does the τ²-bench user simulator carry a grounding requirement (“Never make up the results of tool calls”)?",
    "options": [
     "So the simulator follows the Agent's lead more quickly",
     "Otherwise the simulated user just confirms the fix",
     "To cut the token cost of each simulated turn",
     "To satisfy the reward_basis aggregation rule"
    ],
    "answer": 1,
    "why": "Without grounding, the simulator follows the Agent and confirms the problem is fixed, so evaluation degenerates."
   },
   {
    "q": "SWE-bench Verified checks both FAIL_TO_PASS and PASS_TO_PASS. What does checking only FAIL_TO_PASS allow?",
    "options": [
     "An Agent to pass by deleting assertions",
     "The full suite to run in less total time",
     "Flaky tests to be detected automatically",
     "Nothing more; it is a sufficient check"
    ],
    "answer": 0,
    "why": "FAIL_TO_PASS alone can be gamed by deleting or rewriting the assertions that block the Agent; PASS_TO_PASS also proves nothing else broke."
   },
   {
    "q": "What does Terminal-Bench's canary GUID achieve?",
    "options": [
     "Makes leakage into training data detectable",
     "Verifies the container's kernel boot log",
     "Prevents benchmark leakage into training",
     "Randomizes task parameters for each run"
    ],
    "answer": 0,
    "why": "If a model can output the GUID, the data entered training. It doesn't prevent leakage but makes it detectable."
   },
   {
    "q": "An Agent is built on Claude. Which judging setup best resists Goodhart-style exploitation?",
    "options": [
     "Keyword matching against a reference answer",
     "A single Claude judge with a long Rubric",
     "GPT-5 and Gemini judges using the same Rubric",
     "Letting the Agent self-grade against the same Rubric"
    ],
    "answer": 2,
    "why": "Multi-source heterogeneous judging uses different families, whose biases are often orthogonal, so the Agent can rarely fool all of them at once."
   },
   {
    "q": "In failure attribution, edit_file returns an old_string mismatch and the Agent retries three times without writing. How should this be recorded?",
    "options": [
     "Four independent root causes, one per attempt",
     "Abnormal termination of the model mid-task",
     "Stopping the task too early before writing",
     "One tool-call error; the retries are consequences"
    ],
    "answer": 3,
    "why": "Attribute the first error that sent the task off course; later retries are downstream symptoms."
   },
   {
    "q": "What distinguishes a trajectory-prefix regression task from an end-to-end one?",
    "options": [
     "It runs the whole workflow from the initial state",
     "Tests only the next action from a frozen pre-error state",
     "It checks only the final environment state at the very end",
     "It ranks two trajectories by pairwise comparison"
    ],
    "answer": 1,
    "why": "Prefix tasks isolate one decision boundary cheaply; answers are an acceptable set plus forbidden actions."
   },
   {
    "q": "With 100 cases and a 70% success rate, the new model scores 73%. What should you conclude?",
    "options": [
     "It is within noise (~±9pp); gather more evidence",
     "Switch to Elo ratings instead of success rate",
     "Switch immediately — 3 points is a clear win",
     "The old model is better; the gain is a fluke"
    ],
    "answer": 0,
    "why": "SE ≈ √(0.7·0.3/100) gives a 95% CI of about ±9pp, so 73 vs 70 is not significant."
   },
   {
    "q": "A stable prefix alone saved 28.3% and history compression alone 17.5%. Together they saved 30%. Why not 45.8%?",
    "options": [
     "Thinking tokens were added only in the combined run",
     "gpt-4o-mini does not support prompt caching",
     "Random measurement error in the token counts",
     "The gains overlap: compression cut cache reuse"
    ],
    "answer": 3,
    "why": "Optimizations interact; always measure the combined workflow rather than adding isolated savings."
   }
  ],
  "thought": [
   "LLM-as-a-Judge uses a language model to evaluate a language model. Does this have systematic blind spots, such as consistently favoring a style of response that humans don't prefer? How can such biases be detected and corrected?",
   "Once benchmark data is public it is quickly absorbed into training data. Does this cat-and-mouse game have an endgame? Design an evaluation method that fundamentally resists data leakage.",
   "Scale AI's four Rubric criteria aim to eliminate subjectivity, yet dimensions like “Is the answer helpful?” or “Is the tone appropriate?” are inherently subjective. How can reliable Rubrics be designed for them?",
   "τ-bench's simulated user is itself an LLM and may underestimate edge cases such as emotionally agitated or unclear users. How can the quality of the simulated user be validated?",
   "Bradley-Terry pairwise ranking assumes transitive preferences, which humans often violate. Where might non-transitive preferences appear in Agent evaluation, and how does that affect ranking reliability?",
   "For an Agent with a single-run success rate of only 60%, how would you combine failure cost, retry cost and side effects to decide whether to report Pass@k or Pass^k, and how large k should be?",
   "Validating a single hypothesis may require hundreds of evaluation runs. How can you maximize the information gained from evaluation under a limited compute budget?",
   "In the AndroidWorld pilot, the full element tree raised success from 25% to 100% at 2.498× tokens, and pruning kept 100% at 0.506×. How would you design automatic pruning rules that remove semantically empty UI nodes without discarding information needed for accessibility, state verification or later actions?",
   "Progressive information disclosure reveals information only as the Agent asks. How does this affect evaluation results, and are conclusions still reliable if the simulator's disclosure strategy differs significantly from real users?"
  ]
 },
 "cheatsheet": [
  {
   "term": "Evaluate model + Harness",
   "def": "Model swap (fixed Harness) locates model vs Harness bottlenecks; ablation locates which Harness component matters."
  },
  {
   "term": "Pass@k vs Pass^k",
   "def": "Pass@k = 1 − (1−p)^k measures the capability ceiling; Pass^k = p^k measures business reliability (p=0.6, k=5: 99.0% vs 7.8%)."
  },
  {
   "term": "Five environment components",
   "def": "Dataset, resettable Environment State, atomic Tools, Rubric, Interaction Protocol — plus a user simulator for HCI tasks."
  },
  {
   "term": "Grounded user simulator",
   "def": "Model the user's knowledge as a field (known_info) and require answers to come from tool calls, or evaluation becomes two models agreeing."
  },
  {
   "term": "Verify facts, not claims",
   "def": "FAIL_TO_PASS + PASS_TO_PASS, OSWorld's 134 state checks, real kernel boot logs — never the Agent's own report."
  },
  {
   "term": "Anti-contamination",
   "def": "Multi-source answers and private attachments (GAIA), parameterized templates (AndroidWorld), canary GUIDs (Terminal-Bench)."
  },
  {
   "term": "Three eval-set sources",
   "def": "Public benchmarks to screen models, in-house business set for decisions, production feedback for regressions (most accurate)."
  },
  {
   "term": "Assert what you can, judge what you can't",
   "def": "Deterministic → Checklist → Rubric + LLM → Pairwise; use multi-source judges, veto items, and defenses against length and position bias."
  },
  {
   "term": "Failure attribution",
   "def": "Find the first error, record it as structured JSON/YAML with evidence, separate root cause from consequence; rules first, LLM second."
  },
  {
   "term": "Trajectory-prefix regression",
   "def": "Freeze state just before the first error and test only the next action against an acceptable action set plus forbidden actions."
  },
  {
   "term": "Significance before switching",
   "def": "SE ≈ √(p(1−p)/n); at n=100, 70% ± 9pp. Use paired tests, 3–5 seeds, and reproduce before acting."
  },
  {
   "term": "Check the eval system first",
   "def": "When scores drop, rule out verifier bugs, resource kills and test drift; then change one variable per round (H1 → H5 → H5C)."
  }
 ]
});
