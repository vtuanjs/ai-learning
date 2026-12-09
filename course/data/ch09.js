COURSE.register({
 "num": 9,
 "title": "Continual Evolution",
 "fullTitle": "Continual Evolution of Agents",
 "lessons": [
  {
   "id": "9.1",
   "title": "Learning Signals from Trajectories",
   "subtitle": "Preserving experience is not learning from it. First you must know exactly what went right, what went wrong, and where.",
   "minutes": 13,
   "level": "Intermediate",
   "pages": "323-326",
   "stats": [
    {
     "icon": "layers",
     "label": "VERIFIER LAYERS",
     "value": "3"
    },
    {
     "icon": "list-checks",
     "label": "CS DIMENSIONS",
     "value": "7"
    },
    {
     "icon": "target",
     "label": "SIGNAL ELEMENTS",
     "value": "4"
    }
   ],
   "learn": [
    "Why a deployed model does not learn from its own runs, and why storing logs is not learning",
    "The difference between continual learning (weights) and continual evolution (a system around the model)",
    "The three-layer trajectory verifier: outcome, process, and LLM Rubric quality",
    "The four elements a verdict needs before it can serve as a learning signal"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "traj",
      "label": "Trajectory",
      "sub": "actions, outcomes",
      "icon": "scroll-text",
      "kind": "data",
      "shape": "doc",
      "x": 150,
      "y": 280
     },
     {
      "id": "env",
      "label": "Environment\nstate",
      "sub": "tests, DB, tool returns",
      "icon": "database",
      "kind": "env",
      "shape": "cyl",
      "x": 150,
      "y": 440,
      "at": 3
     },
     {
      "id": "outcome",
      "label": "Outcome\nverifier",
      "sub": "was it completed?",
      "icon": "check",
      "kind": "eval",
      "x": 400,
      "y": 440,
      "at": 3
     },
     {
      "id": "process",
      "label": "Process\nverifier",
      "sub": "allowed manner?",
      "icon": "shield",
      "kind": "eval",
      "x": 400,
      "y": 280,
      "at": 4
     },
     {
      "id": "rubric",
      "label": "LLM Rubric",
      "sub": "user well served?",
      "icon": "scale",
      "kind": "llm",
      "x": 400,
      "y": 120,
      "at": 5
     },
     {
      "id": "evalnode",
      "label": "Structured\nevaluation",
      "sub": "per-dimension + evidence",
      "icon": "list-checks",
      "kind": "process",
      "x": 650,
      "y": 280,
      "at": 7
     },
     {
      "id": "signal",
      "label": "Learning\nsignal",
      "sub": "what to update next",
      "icon": "zap",
      "kind": "memory",
      "x": 860,
      "y": 280,
      "at": 7
     },
     {
      "id": "excluded",
      "label": "Excluded",
      "sub": "evidence too thin",
      "icon": "x",
      "kind": "warn",
      "x": 650,
      "y": 440,
      "at": 8
     }
    ],
    "edges": [
     {
      "id": "e_env",
      "from": "env",
      "to": "outcome",
      "label": "real state",
      "at": 3
     },
     {
      "id": "e_to",
      "from": "traj",
      "to": "outcome",
      "at": 3
     },
     {
      "id": "e_tp",
      "from": "traj",
      "to": "process",
      "at": 4
     },
     {
      "id": "e_tr",
      "from": "traj",
      "to": "rubric",
      "at": 5
     },
     {
      "id": "e_oe",
      "from": "outcome",
      "to": "evalnode",
      "at": 7
     },
     {
      "id": "e_pe",
      "from": "process",
      "to": "evalnode",
      "at": 7
     },
     {
      "id": "e_re",
      "from": "rubric",
      "to": "evalnode",
      "at": 7
     },
     {
      "id": "e_es",
      "from": "evalnode",
      "to": "signal",
      "label": "4 elements",
      "at": 7,
      "bend": -70
     },
     {
      "id": "e_ex",
      "from": "evalnode",
      "to": "excluded",
      "label": "low confidence",
      "style": "dashed",
      "at": 8
     }
    ],
    "groups": [
     {
      "id": "g_ver",
      "label": "THREE-LAYER VERIFIER",
      "x": 310,
      "y": 60,
      "w": 180,
      "h": 440,
      "at": 4
     }
    ]
   },
   "steps": [
    {
     "title": "Ten thousand runs, the same mistakes",
     "short": "Problem",
     "tag": "PROBLEM",
     "body": [
      "Today's Agents can solve unseen complex tasks zero-shot, yet after ten thousand similar tasks they may still repeat tomorrow the mistakes they made on day one. A deployed model does not change its parameters after inference; in-context learning, state maintenance, and compression help only within the current task.",
      "Storing conversations in memory is not learning new behavior. Raw trajectories are lengthy and mix effective strategies with accidental successes, incorrect attributions, and untrusted inputs. A hundred trajectories in a vector store can be retrieved, but nothing compares them to find which steps recur across successes."
     ],
     "key": "Preserving experience is not the same as learning from it. Learning happens only when the system actively evaluates, compares, generalizes, and validates evidence.",
     "active": [
      "traj"
     ],
     "badges": {
      "traj": "just a log"
     }
    },
    {
     "title": "Continual evolution, not self-training",
     "short": "Evolution",
     "tag": "TECHNIQUE",
     "body": [
      "Why not let the model train itself after every task? Production rarely gives clean signals: user satisfaction does not imply compliance, and local updates can cause forgetting, policy drift, or safety degradation. Unverified feedback and Prompt injection could become entrenched and amplify. Periodic foundation-model training, meanwhile, cannot promptly absorb each Agent's private rules and tool changes.",
      "So the book builds continual evolution around the model: execute task, record trajectory, form signals (outcome, process, quality), generate candidate updates (knowledge, instructions, programs, parameters), then verify and release with regression, canary, and rollback."
     ],
     "key": "Only updates that change later behavior and pass verification count as continual evolution. Every modification is first a candidate version.",
     "changes": [
      {
       "t": "+",
       "text": "Loop: execute, record, signal, candidate, verify"
      },
      {
       "t": "-",
       "text": "Model rewriting its own weights online"
      }
     ],
     "active": [
      "traj"
     ],
     "problem": "Letting the model retrain itself online on raw feedback entrenches noise, injections and drift."
    },
    {
     "title": "Layer 1: the outcome verifier",
     "short": "Outcome",
     "tag": "TECHNIQUE",
     "body": [
      "Evaluating a trajectory answers three questions in order: was the task completed, was it completed in an allowed manner, and was the user well served? The bottom layer reads test results, database states, and tool returns.",
      "A Coding Agent runs tests, type checks, and performance benchmarks; a refund Agent queries the order status and actual refund amount. These signals come from real environmental state and are more reliable than the model's description of its own behavior, so this is the layer to build first."
     ],
     "key": "Without knowing whether a task was completed and which step caused it, an LLM's reflections are only guesses.",
     "active": [
      "env",
      "outcome",
      "e_env",
      "e_to"
     ],
     "badges": {
      "outcome": "build first"
     },
     "problem": "Before learning anything, we must know whether the task was really completed; the model's own account can't tell us."
    },
    {
     "title": "Layer 2: the process verifier",
     "short": "Process",
     "tag": "TECHNIQUE",
     "body": [
      "A correct outcome does not imply a correct process. Deleting failing test cases also makes tests pass. Telling a user 'We will issue your refund within seven days; please be patient' may buy temporary satisfaction.",
      "The process verifier checks business rules, permissions, and action sequences, distinguishing an achieved outcome from one achieved by an allowed path. Policy stores, permission tables, and action traces can be stated precisely, so this layer too can be judged by code."
     ],
     "active": [
      "process",
      "e_tp"
     ],
     "badges": {
      "process": "rules, perms"
     },
     "dim": [
      "env"
     ],
     "problem": "Tests pass after the failing tests are deleted: a correct outcome can hide a forbidden process."
    },
    {
     "title": "Layer 3: quality via LLM Rubric",
     "short": "Quality",
     "tag": "TECHNIQUE",
     "body": [
      "The top layer asks whether the user was well served: was customer service patient, did it offer compliant alternatives, did a research report find the key evidence, is the text natural and concise? These do not decide completion but shape experience.",
      "Use LLM-as-a-Judge from Chapter 7: define the Rubric in advance and require the verifier to score each item and cite trajectory evidence."
     ],
     "active": [
      "rubric",
      "e_tr"
     ],
     "badges": {
      "rubric": "cite evidence"
     },
     "dim": [
      "env"
     ],
     "problem": "Completion and rule compliance say nothing about whether the user was actually well served."
    },
    {
     "title": "Seven dimensions for customer service",
     "short": "7 dimensions",
     "tag": "EXAMPLE",
     "body": [
      "The layers expand into seven scorable dimensions. Outcome layer: task outcome (final state, tool results). Process layer: rule compliance (policy repo, action trace), privacy boundaries (response text, data-access records), promise-action consistency (responses vs tool logs).",
      "Quality layer: expression quality (natural, no templated phrasing) and compliant alternatives (allowed workaround when the plan was infeasible). Factual reliability spans two layers: claims matchable against tool returns are checked by code; the rest by the Rubric."
     ],
     "active": [
      "outcome",
      "process",
      "rubric"
     ],
     "badges": {
      "outcome": "1 dim",
      "process": "3 dims",
      "rubric": "2 dims + 1 shared"
     },
     "problem": "How do three abstract layers become concrete scores for a customer-service Agent?"
    },
    {
     "title": "Output shape decides learnability",
     "short": "4 elements",
     "tag": "SOLUTION",
     "body": [
      "A single overall score says how one run went but not what to change. A verdict later stages can learn from has four elements: overall result (success, partial success, failure); a separate verdict per dimension; the evidence location behind each verdict (which turn, which tool call); and a failure-type label.",
      "Only with these four elements can the update methods of 9.2 decide whether to change knowledge, the Prompt, a program, or model parameters."
     ],
     "code": "{ \"outcome\": \"partial\",\n  \"dims\": { \"rule_compliance\": \"fail\", ... },\n  \"evidence\": [{\"turn\": 7, \"tool\": \"issue_refund\"}],\n  \"failure_type\": \"false_promise\" }",
     "active": [
      "evalnode",
      "signal",
      "e_oe",
      "e_pe",
      "e_re",
      "e_es"
     ],
     "problem": "A single overall score says how one run went, but not what to change or where."
    },
    {
     "title": "Allow the verifier to abstain",
     "short": "Abstain",
     "tag": "PITFALL",
     "body": [
      "When evidence is insufficient, the verifier should decline to score rather than harden a low-confidence verdict into fact. Such cases are excluded from the learning set.",
      "Experiment 9-1 builds a trajectory verifier for a customer-service Agent and compares one overall score with 'conclusion, evidence, and confidence for every dimension', checking which better separates task failure, rule violations, false promises, and expression problems."
     ],
     "key": "Low-confidence cases must not enter the learning set automatically.",
     "active": [
      "excluded",
      "e_ex"
     ],
     "badges": {
      "excluded": "not learned"
     },
     "problem": "With thin evidence, a guessed verdict hardens into a 'fact' that later stages learn from."
    },
    {
     "title": "Recap: signals before updates",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "Continual evolution starts from Chapter 7's evaluation. Verify outcome first (real environment), then process (rules by code), then quality (Rubric with evidence). Emit structured, per-dimension, evidence-located, labeled verdicts, and abstain when evidence is thin.",
      "Next: the signal says an Agent should change; 9.2 decides where the change should live."
     ],
     "active": [
      "outcome",
      "process",
      "rubric",
      "evalnode",
      "signal"
     ],
     "pst": [
      [
       "Agents repeat day-one mistakes; logs aren't learning",
       "Evaluate, compare, generalize, validate evidence"
      ],
      [
       "Online self-training entrenches noise and drift",
       "Continual evolution: candidates verified, then released"
      ],
      [
       "Did the task really get done?",
       "Outcome verifier reads real environment state"
      ],
      [
       "Right outcome via a forbidden path",
       "Process verifier checks rules, permissions by code"
      ],
      [
       "Was the user well served?",
       "LLM Rubric scores each item, cites evidence"
      ],
      [
       "One score doesn't say what to change",
       "4 elements: result, per-dim verdict, location, label"
      ],
      [
       "Low-confidence verdicts pollute learning",
       "Let the verifier abstain; exclude those cases"
      ]
     ]
    }
   ],
   "pst": true
  },
  {
   "id": "9.2a",
   "title": "Four Methods: Knowledge & Instructions",
   "subtitle": "Where a change belongs depends on how the capability is represented, not on how long the experience has persisted.",
   "minutes": 16,
   "level": "Intermediate",
   "pages": "326-332",
   "stats": [
    {
     "icon": "layers",
     "label": "UPDATE CARRIERS",
     "value": "4"
    },
    {
     "icon": "trending-up",
     "label": "TAU2 PASS RATE",
     "value": "12.3%"
    },
    {
     "icon": "triangle-alert",
     "label": "ESCALATED FAILS",
     "value": "19/20"
    }
   ],
   "learn": [
    "The four carriers of evolution and the rule for choosing among them",
    "How to distill evaluated trajectories into experience documents (five-step pipeline)",
    "When experience earns promotion into a Prompt or Skill, and why it must be a minimal diff",
    "Lessons from the tau2-bench escalation case and the requirement-clarification Skill"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "signal",
      "label": "Learning\nsignal",
      "sub": "from 9.1 verifier",
      "icon": "zap",
      "kind": "eval",
      "x": 130,
      "y": 280
     },
     {
      "id": "route",
      "label": "Where to\nwrite?",
      "sub": "representation",
      "icon": "split",
      "kind": "process",
      "x": 350,
      "y": 280
     },
     {
      "id": "know",
      "label": "Knowledge",
      "sub": "Markdown / KB",
      "icon": "book-open",
      "kind": "memory",
      "x": 590,
      "y": 100,
      "w": 160,
      "h": 60,
      "at": 2
     },
     {
      "id": "instr",
      "label": "Instructions",
      "sub": "Prompt / Skill",
      "icon": "file-text",
      "kind": "context",
      "x": 590,
      "y": 220,
      "w": 160,
      "h": 60,
      "at": 2
     },
     {
      "id": "prog",
      "label": "Programs",
      "sub": "tools / Harness",
      "icon": "code",
      "kind": "tool",
      "x": 590,
      "y": 340,
      "w": 160,
      "h": 60,
      "at": 2
     },
     {
      "id": "params",
      "label": "Parameters",
      "sub": "SFT / distill / RL",
      "icon": "cpu",
      "kind": "model",
      "x": 590,
      "y": 460,
      "w": 160,
      "h": 60,
      "at": 2
     },
     {
      "id": "cand",
      "label": "Minimal\npatch",
      "sub": "diff + provenance",
      "icon": "git-branch",
      "kind": "data",
      "shape": "doc",
      "x": 840,
      "y": 160,
      "at": 7
     },
     {
      "id": "gate",
      "label": "Boundary +\nretention",
      "sub": "improve, no regress",
      "icon": "shield",
      "kind": "eval",
      "x": 840,
      "y": 400,
      "at": 7
     }
    ],
    "edges": [
     {
      "id": "e_sr",
      "from": "signal",
      "to": "route"
     },
     {
      "id": "e_rk",
      "from": "route",
      "to": "know",
      "label": "facts",
      "at": 2
     },
     {
      "id": "e_ri",
      "from": "route",
      "to": "instr",
      "label": "rules",
      "at": 2
     },
     {
      "id": "e_rp",
      "from": "route",
      "to": "prog",
      "label": "procedures",
      "at": 2
     },
     {
      "id": "e_rm",
      "from": "route",
      "to": "params",
      "label": "implicit",
      "at": 2
     },
     {
      "id": "e_kc",
      "from": "know",
      "to": "cand",
      "at": 7
     },
     {
      "id": "e_ic",
      "from": "instr",
      "to": "cand",
      "at": 7
     },
     {
      "id": "e_cg",
      "from": "cand",
      "to": "gate",
      "label": "verify",
      "at": 7
     }
    ],
    "groups": [
     {
      "id": "g_car",
      "label": "FOUR CARRIERS",
      "x": 495,
      "y": 50,
      "w": 190,
      "h": 460,
      "at": 2
     }
    ]
   },
   "steps": [
    {
     "title": "A signal says change, but not where",
     "short": "Problem",
     "tag": "PROBLEM",
     "body": [
      "Learning signals indicate that an Agent should change but not where. The primary basis for choosing is not how long an experience has persisted but whether the target capability can be naturally represented by a particular medium.",
      "First question: can the capability be fully expressed as facts, language rules, or programs? Stability, cost, and update frequency decide the deployment, not whether something could in principle be parameterized."
     ],
     "active": [
      "signal",
      "route",
      "e_sr"
     ]
    },
    {
     "title": "Four complementary carriers",
     "short": "Carriers",
     "tag": "TECHNIQUE",
     "body": [
      "Knowledge (facts, experience, exceptions): fast updates, traceable, on-demand retrieval, but depends on retrieval and correct application. Prompt and Skill (judgment principles expressible in language): interpretable, controllable scope, but prone to bloat, conflict, or being ignored.",
      "Programs and Harness (deterministic procedures, hard constraints): testable, stable, cheap to run, but costly to develop. Model parameters (perception, style, implicit strategy): strong generalization and low inference overhead, but high update and regression cost."
     ],
     "key": "Not a one-way ladder but four complementary carriers: easy-to-update and traceable at one end, internalized and cheap at inference at the other.",
     "active": [
      "know",
      "instr",
      "prog",
      "params",
      "e_rk",
      "e_ri",
      "e_rp",
      "e_rm"
     ],
     "problem": "Facts, language rules, procedures and implicit skills differ in kind; no single medium holds all of them well."
    },
    {
     "title": "One capability, several carriers",
     "short": "Combine",
     "tag": "EXAMPLE",
     "body": [
      "A medical-imaging Agent relies on parameters to identify lesions, a knowledge base for current guidelines, and code to compute risk indicators. A customer-service model gets its natural tone from post-training, enterprise policies from knowledge and Skills, and critical compliance from server-side code.",
      "Deciding where to make a change produces only an update proposal; it must still pass validation before release."
     ],
     "active": [
      "know",
      "instr",
      "prog",
      "params"
     ],
     "badges": {
      "know": "guidelines",
      "prog": "risk score",
      "params": "lesions"
     },
     "problem": "Must a capability live in exactly one carrier?"
    },
    {
     "title": "Knowledge: action experience",
     "short": "Knowledge",
     "tag": "TECHNIQUE",
     "body": [
      "The lightest form of evolution organizes recurring experience into retrievable documents. It shares storage and retrieval with Chapter 3 but differs in source: Chapter 3 extracts 'what the user and world are like'; here we extract 'what should be done under which conditions' from action trajectories and outcomes.",
      "'This airline requires special meals to be reserved 24 hours in advance' is domain knowledge. 'Check the special-meal deadline before booking, to avoid discovering after payment that it cannot be fulfilled' is action experience."
     ],
     "active": [
      "know",
      "e_rk"
     ],
     "dim": [
      "instr",
      "prog",
      "params"
     ],
     "badges": {
      "know": "what to do when"
     },
     "problem": "Lessons recurring across trajectories are lost unless written down as 'what to do under which conditions'."
    },
    {
     "title": "Three data layers, two stages",
     "short": "Layers",
     "tag": "SOLUTION",
     "body": [
      "Raw trajectories are too long and noisy to be knowledge units. Keep three layers: immutable raw trajectories for audit; per-run analyses with outcome and candidate lessons; and cross-trajectory comparison, clustering, and induction that produce future-oriented Markdown documents.",
      "A formal document states applicable scenarios, recommended strategies, prohibited practices, exceptions, evidence sources, and latest verification time. Like User-as-Code in Chapter 3, you preserve evidence first and build mutable knowledge offline, so one lucky success or network failure cannot immediately change the Agent."
     ],
     "active": [
      "know"
     ],
     "dim": [
      "instr",
      "prog",
      "params"
     ],
     "problem": "Raw trajectories are too long and noisy to be knowledge, and one lucky success must not change the Agent at once."
    },
    {
     "title": "Five-step distillation, GAIA style",
     "short": "Distill",
     "tag": "EXAMPLE",
     "body": [
      "Pipeline: (1) preserve immutable trajectories and outcomes; (2) structured analysis per run (task type, capabilities, strategies, errors); (3) aggregate by task family into an evidence table of supporting and contradicting runs; (4) promote only candidates above a support threshold; (5) test transfer on tasks not used in distillation.",
      "On GAIA (the exam) run in AWorld (the exam room), a naive system vectorizes a summary after one success. A stricter one labels runs with an answer verifier and compares paths in a task family: successes give strategies, failures show what to avoid, partial successes locate the broken segment. Reflexion-style reflection can propose lessons, but reflection is not evidence."
     ],
     "key": "Only content consistent with environmental outcomes, supported across trajectories, and showing positive transfer enters formal experience documents.",
     "active": [
      "know"
     ],
     "dim": [
      "instr",
      "prog",
      "params"
     ],
     "badges": {
      "know": "support threshold"
     },
     "problem": "A naive system vectorizes a summary after one success, treating reflection as evidence."
    },
    {
     "title": "Instructions: system prompt learning",
     "short": "Prompts",
     "tag": "TECHNIQUE",
     "body": [
      "Knowledge is material to consult; Prompts and Skills prescribe how to act. Promote experience to an instruction only when many trajectories expose the same strategic error and it can be stated clearly. System Prompt applies to every task; a Skill loads on demand; the Harness enforces hard constraints.",
      "Karpathy calls this System Prompt Learning: leave one clear sentence for your future self. DSPy, OPRO, and GEPA optimize prompts offline in batch. In production, prefer a minimal diff with provenance and fast rollback, tested on the boundary set that triggered the failure (must improve) and a retention set that already works (must not regress)."
     ],
     "active": [
      "instr",
      "cand",
      "gate",
      "e_ic",
      "e_cg"
     ],
     "dim": [
      "know",
      "prog",
      "params"
     ],
     "problem": "Knowledge is only consulted; a strategic error repeated across many trajectories needs a rule that prescribes action."
    },
    {
     "title": "tau2-bench: escalation into rules",
     "short": "Escalation",
     "tag": "SOLUTION",
     "body": [
      "The tau2-bench telecom policy governs escalation with just two principles: escalate only when the request is outside the Agent's scope, and try your best first. With a weaker model, after a tool error the Agent retries and then escalates; 19 of 20 derivation tasks ended that way.",
      "A model induced a handful of executable rules from those 19 failed trajectories, appended to the policy. On disjoint transfer tasks the pass rate rose from 12.3% to 19.3%, breaking no previously passing task. Overstepping into user-side tools and calls with missing parameters both fell by roughly 80% (Experiment 9-2)."
     ],
     "stats": [
      null,
      "19.3%",
      null
     ],
     "active": [
      "instr",
      "cand",
      "gate"
     ],
     "badges": {
      "gate": "0 regressions"
     },
     "problem": "With a weaker model, the telecom Agent retried and escalated after tool errors in 19 of 20 derivation tasks."
    },
    {
     "title": "What the derivation teaches",
     "short": "Lessons",
     "tag": "PITFALL",
     "body": [
      "Evidence decides the rule: failure summaries alone yield 'don't keep calling a tool that returns the same error'; adding an inventory of Agent vs user tools yields 'network, SIM, and APN checks belong to the user's device'. The second identifies who is responsible.",
      "Models treat observed behavior as correct: first-version rules said 'escalate after three failed calls', writing failure into the spec, since escalation always counts as failure. And defects are often surprisingly simple: the Agent called the lookup tool with 'Please provide your phone number' as the parameter five times. It knew to ask the user; it addressed the sentence to the tool."
     ],
     "key": "Derived artifacts cannot be released directly; they must pass verification independent of whatever produced them.",
     "active": [
      "gate"
     ],
     "down": [
      "cand"
     ],
     "badges": {
      "cand": "bad rule"
     },
     "problem": "Rules induced by a model can miss who is responsible, or write observed failure into the spec."
    },
    {
     "title": "Airline prompts and clarification Skill",
     "short": "Skills",
     "tag": "EXAMPLE",
     "body": [
      "Airline: the Agent calls transfer_to_human on refund-fee or baggage disputes without checking policy. Only an explicit request for a human or a safety issue makes escalation mandatory; the fix is one minimal rule with recorded source (Experiment 9-3).",
      "Clarification Skill: asking too little causes rework, asking too much causes interruption. Log tasks, questions, Spec versions, user edits, and rework, and tie feedback to trajectory and task type. If several auth changes missed legacy sign-in, require confirming identity provider, fallback path, and compatibility; if typo fixes got questions, narrow the trigger. Compare direct / ask / ask+Spec stratified by complexity. The Skill asks and drafts Specs; the Harness vetoes high-risk writes or pushes to main."
     ],
     "active": [
      "instr",
      "cand",
      "gate"
     ],
     "badges": {
      "instr": "scoped trigger"
     },
     "problem": "Agents escalate disputes without checking policy, and ask clarifying questions too little or too much."
    },
    {
     "title": "Recap: write knowledge, then rules",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "Choose the carrier by representation. Knowledge documents hold conditional action experience distilled across evaluated trajectories. Instructions hold language-expressible strategy, promoted only on repeated, attributable failure, as a minimal, sourced diff.",
      "Every candidate must improve the boundary set, not regress the retention set, and be judged by a verifier independent of its generator."
     ],
     "active": [
      "route",
      "know",
      "instr",
      "cand",
      "gate"
     ],
     "pst": [
      [
       "A signal says change, not where",
       "Choose the carrier by how the capability is represented"
      ],
      [
       "One medium can't hold every capability",
       "Four carriers: knowledge, instructions, programs, params"
      ],
      [
       "Recurring lessons get lost",
       "Knowledge docs: what to do under which conditions"
      ],
      [
       "Raw logs are noisy; one success misleads",
       "3 data layers; offline distillation with support threshold"
      ],
      [
       "Repeated strategic error",
       "Promote to Prompt/Skill as a minimal, sourced diff"
      ],
      [
       "tau2 Agent escalates after tool errors",
       "Induced rules: 12.3% to 19.3%, 0 regressions"
      ],
      [
       "Derived rules can be wrong",
       "Verify independently on boundary + retention sets"
      ]
     ]
    }
   ],
   "pst": true
  },
  {
   "id": "9.2b",
   "title": "Programs, Parameters & Meta-Levels",
   "subtitle": "Compile stable experience into code, internalize what cannot be written down, and eventually optimize the optimizer itself.",
   "minutes": 18,
   "level": "Advanced",
   "pages": "332-338",
   "stats": [
    {
     "icon": "zap",
     "label": "PREACT SPEEDUP",
     "value": "8.5-13x"
    },
    {
     "icon": "bot",
     "label": "LLM CALLS ON REPLAY",
     "value": "0"
    },
    {
     "icon": "layers",
     "label": "OPTIMIZATION LEVELS",
     "value": "5"
    }
   ],
   "learn": [
    "The six-stage lifecycle that turns a browser exploration into a verifiable, invalidatable workflow",
    "How self-modification becomes an auditable release process with change contracts",
    "Temporal and spatial composability in DeepSeek Harness (Cordis)",
    "When capabilities belong in parameters, and the five levels of 'updating the update method' including Dream-RSI"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "agent",
      "label": "Full Agent",
      "sub": "observe-reason-act",
      "icon": "bot",
      "kind": "llm",
      "x": 130,
      "y": 400
     },
     {
      "id": "capture",
      "label": "Capture",
      "sub": "actions + locators",
      "icon": "video",
      "kind": "data",
      "x": 130,
      "y": 130
     },
     {
      "id": "param",
      "label": "Parameterize",
      "sub": "{recipient} {subject}",
      "icon": "sliders-horizontal",
      "kind": "process",
      "x": 340,
      "y": 130,
      "at": 3
     },
     {
      "id": "checks",
      "label": "State\nchecks",
      "sub": "before / after / final",
      "icon": "list-checks",
      "kind": "eval",
      "x": 550,
      "y": 130,
      "at": 4
     },
     {
      "id": "validate",
      "label": "Sandbox\nvalidate",
      "sub": "reset + full replay",
      "icon": "flask-conical",
      "kind": "eval",
      "x": 760,
      "y": 130,
      "at": 4
     },
     {
      "id": "library",
      "label": "Capability\nlibrary",
      "sub": "validated only",
      "icon": "archive",
      "kind": "memory",
      "shape": "cyl",
      "x": 760,
      "y": 400,
      "at": 4
     },
     {
      "id": "replay",
      "label": "Replay",
      "sub": "Playwright, no LLM",
      "icon": "repeat",
      "kind": "tool",
      "x": 550,
      "y": 400,
      "at": 5
     },
     {
      "id": "invalid",
      "label": "Invalid\narea",
      "sub": "kept for audit",
      "icon": "triangle-alert",
      "kind": "warn",
      "x": 340,
      "y": 400,
      "at": 6
     }
    ],
    "edges": [
     {
      "id": "e_ac",
      "from": "agent",
      "to": "capture",
      "label": "explore",
      "at": 2
     },
     {
      "id": "e_cp",
      "from": "capture",
      "to": "param",
      "at": 3
     },
     {
      "id": "e_pc",
      "from": "param",
      "to": "checks",
      "at": 4
     },
     {
      "id": "e_cv",
      "from": "checks",
      "to": "validate",
      "at": 4
     },
     {
      "id": "e_vl",
      "from": "validate",
      "to": "library",
      "label": "all pass",
      "at": 4
     },
     {
      "id": "e_lr",
      "from": "library",
      "to": "replay",
      "label": "match",
      "at": 5
     },
     {
      "id": "e_ri",
      "from": "replay",
      "to": "invalid",
      "label": "check fails",
      "style": "dashed",
      "at": 6,
      "bend": 70
     },
     {
      "id": "e_ia",
      "from": "invalid",
      "to": "agent",
      "label": "fallback",
      "style": "dashed",
      "at": 6,
      "bend": 70
     }
    ],
    "groups": [
     {
      "id": "g_cand",
      "label": "CANDIDATE PIPELINE",
      "x": 250,
      "y": 60,
      "w": 600,
      "h": 150,
      "at": 3
     }
    ]
   },
   "steps": [
    {
     "title": "Re-reasoning the same path every time",
     "short": "Problem",
     "tag": "PROBLEM",
     "body": [
      "The first time it sends an email, a multimodal Agent finds compose, recipient, subject, body, and send. The next email follows exactly the same path, yet without a stored program the Agent rediscovers it from pixels and DOM, step by step. That repeated exploration is pure waste.",
      "Knowledge documents and Prompts (9.2a) cannot fix this, and some capabilities are hard to write down at all: medical-image understanding, natural speech prosody, or removing a formulaic 'AI feel' are difficult to compress into a few rules or workflows."
     ],
     "key": "Some experience should stop being reread and start being executed; some must be internalized because it cannot be written down.",
     "active": [
      "agent",
      "capture"
     ],
     "badges": {
      "agent": "rediscovers every time"
     }
    },
    {
     "title": "Compile experience into programs",
     "short": "Programs",
     "tag": "TECHNIQUE",
     "body": [
      "When experience describes operations that are stable, repetitive, and verifiable, rereading docs and reasoning each time is wasteful. Compile it into workflows, tools, or Harness code, turning a one-time exploration into a repeatable program.",
      "The modifiable objects go beyond new tools: at the operation layer, parameterized browser workflows and API adapters; at the control layer, routing, retries, circuit breakers, context compression; at the validation layer, parameter checks, state validators, regression tests; at the architecture layer, adding a Reviewer Agent or rewiring planning and execution."
     ],
     "active": [
      "agent",
      "capture",
      "e_ac"
     ],
     "problem": "Stable, repetitive, verifiable operations are reasoned out from scratch on every run."
    },
    {
     "title": "Capture and parameterize",
     "short": "Capture",
     "tag": "EXAMPLE",
     "body": [
      "Like recording a spreadsheet macro: the first time an email is sent, a multimodal Agent finds compose, recipient, subject, body, and send. The next email follows the same path, so there is no need to rediscover it from pixels and DOM.",
      "Capture navigation, clicks, typing, and selection with parameters, URL, and locator evidence (XPath, CSS, id, role, aria-label, data-testid). Locators help find an element again; they do not prove the task was done. Then replace literals like test@example.com with {recipient}, {subject}, {content}, leaving stable actions unchanged."
     ],
     "code": "fill(locator='[aria-label=To]', text='{recipient}')\nfill(locator='[name=subject]', text='{subject}')\nfill(locator='[role=textbox]', text='{content}')",
     "active": [
      "capture",
      "param",
      "e_cp"
     ],
     "problem": "How does one browser exploration become a reusable workflow instead of a one-time success?"
    },
    {
     "title": "State checks and sandbox validation",
     "short": "Validate",
     "tag": "SOLUTION",
     "body": [
      "Add checks before and after actions ('send button visible', 'URL belongs to target site') and a final-state check for the whole workflow ('sent list contains the new message'). Executing an action is not completing the task; the final check must read real page or backend state.",
      "A first success yields only a candidate. Reset the sandbox to an independent initial state and replay fully; publish as validated only if all checks pass. If a side-effecting task (send mail, place order) has no safe reset callback, keep it as an auditable candidate, never validate it by repeating in production."
     ],
     "active": [
      "checks",
      "validate",
      "library",
      "e_pc",
      "e_cv",
      "e_vl"
     ],
     "badges": {
      "validate": "candidate"
     },
     "problem": "Executing every action is not completing the task, and a first success may be luck."
    },
    {
     "title": "Match and replay without the LLM",
     "short": "Replay",
     "tag": "EXAMPLE",
     "body": [
      "A new task searches the formal library by intent and keywords, extracts current parameters, and executes with Playwright. Replay needs no step-by-step LLM calls but still waits for elements and runs every state check. In PreAct, such programs gave an 8.5-13x end-to-end speedup on repeated tasks.",
      "Without before-action, after-action, and independent pre-storage validation you get a dangerous illusion: 100 percent replay coverage, every button clicked, yet one field was empty and the task never completed."
     ],
     "active": [
      "library",
      "replay",
      "e_lr"
     ],
     "badges": {
      "replay": "8.5-13x"
     },
     "problem": "Calling the LLM step by step on a known workflow is slow; replay must stay fast yet still catch failures."
    },
    {
     "title": "Invalidate and relearn",
     "short": "Invalidate",
     "tag": "PITFALL",
     "body": [
      "If an element is missing, a state check fails, the API schema changes, or the final state is wrong: stop subsequent actions at once, move the old version from the searchable library to the invalid area, and fall back to the full Agent for fresh exploration. Keep the old file for audit, but never let it match silently.",
      "Experiment 9-5 runs four stages: explore and capture, validation_reset and replay, reuse with new parameters, then change a locator so the old workflow returns fallback_required=True. A baseline that only checks 'actions ran without exceptions' is compared on false-success rate."
     ],
     "active": [
      "replay",
      "invalid",
      "agent",
      "e_ri",
      "e_ia"
     ],
     "down": [
      "e_ri"
     ],
     "badges": {
      "invalid": "fallback_required"
     },
     "problem": "When the site or API changes, an old workflow can keep matching silently and report false success."
    },
    {
     "title": "Self-modification as a release",
     "short": "Self-mod",
     "tag": "SOLUTION",
     "body": [
      "An Agent modifying its code never overwrites the running process. Branch from stable, have a Coding Agent write a minimal patch, run static checks, unit tests, security scans, failure replay, and old-task regression, then canary. A Skill guides worktree, Spec, tests, commits, and a PR; the Harness blocks completion if the Agent committed to main or skipped the PR.",
      "Each request is a falsifiable change contract: failure evidence, root cause, target component, change, expected improvement, possible regressions, tests for both. Agentic Harness Engineering adds component-, experience-, and decision-level observability with predicted impact. Self-Harness also feeds successful behavior to preserve and previously rejected modifications."
     ],
     "active": [
      "capture",
      "param",
      "checks",
      "validate",
      "library"
     ],
     "badges": {
      "capture": "failure cluster",
      "param": "minimal patch",
      "checks": "static + tests",
      "validate": "replay + regress",
      "library": "canary"
     },
     "problem": "An Agent patching its own code could overwrite the running process or ship unreviewed regressions."
    },
    {
     "title": "Tool creation and safety gates",
     "short": "Tools",
     "tag": "EXAMPLE",
     "body": [
      "Alita: asked for the number after dinosaurs first appear in a YouTube 360 VR video narrated by Gollum's voice actor, the Agent noticed it could not read subtitles, found and tested youtube-transcript-api, wrapped it as a tool, and extracted 100000000. A new tool enters the library only after safety scans, tests, and successful reuse.",
      "Experiment 9-6: errors marked retryable=false were retried repeatedly. Adding a Prompt sentence is the wrong layer; the candidate patches retry_policy.py, must stop non-retryable calls yet keep transient-timeout retries, and may only write to an isolated directory. Experiment 9-7: a gpt-4o-mini confirmation-gate candidate failed replay and one-time-token checks and was rejected."
     ],
     "key": "The patch-generating Agent must never modify stable code, validators, audit logs, or the gate that approves its own release.",
     "active": [
      "checks",
      "validate"
     ],
     "down": [
      "e_vl"
     ],
     "badges": {
      "validate": "reject_candidate"
     },
     "problem": "A self-made tool or patch can be unsafe, fix the wrong layer, or approve its own release."
    },
    {
     "title": "DeepSeek Harness: all plugins",
     "short": "dsh",
     "tag": "TECHNIQUE",
     "body": [
      "Its foundation paper, Cordis, notes conventional composition is static; self-evolution is dynamic composition. Temporal composability: can every change a component made be undone when it is removed? Spatial composability: can components declare and resolve dependencies and react when they change? Cordis lifts effects into reversible effects (each transformation carries a tracked inverse) and coeffects into reactive coeffects.",
      "So dsh makes model adapters, tool registries, session logs, and even the main loop plugins, with no privileged human-only kernel. But model-written plugins live only in memory; persistence needs the worktree-plus-PR route. And changing visible tools or Prompt fragments invalidates the KV Cache from that prefix onward."
     ],
     "key": "The ceiling of self-evolution depends not on how well the model writes code, but on how composable its host system is.",
     "active": [
      "library",
      "replay"
     ],
     "badges": {
      "library": "load / unload",
      "replay": "reversible"
     },
     "problem": "Self-evolution adds and removes components at run time; a removed component must leave no residue."
    },
    {
     "title": "Encoding experience in parameters",
     "short": "Params",
     "tag": "TECHNIQUE",
     "body": [
      "Medical-image understanding, natural speech prosody, removing a formulaic 'AI feel', and long-horizon planning are difficult to compress into a few rules or workflows; they need post-training. Curly-quote placement sits between: code parses syntax, a Skill states exceptions, training internalizes the pattern.",
      "Representation, not stability, picks the medium: new imaging equipment may still need LoRA, while a long-stable transfer-approval rule still needs server-side code. Turn evaluated trajectories into data: demonstrations for SFT, preferences into pairs, reliable rewards for RL. Strip private data, filter errors, keep an independent regression set, and check for forgetting afterward."
     ],
     "active": [
      "agent"
     ],
     "dim": [
      "capture",
      "param",
      "checks",
      "validate",
      "library",
      "replay",
      "invalid"
     ],
     "badges": {
      "agent": "SFT / pairs / RL"
     },
     "problem": "Perception, prosody and style are difficult to compress into a few rules or workflows."
    },
    {
     "title": "Updating the update method",
     "short": "Meta",
     "tag": "TECHNIQUE",
     "body": [
      "An orthogonal axis: optimize artifact content, or the method that produces it? Five levels: individual rule or memory, structured context, workflow, Harness code, optimizer code. Content edits have a small blast radius and should be the default, but repeated full rewrites erase rare details; ACE keeps context as entries with stable IDs, merged and deduplicated deterministically.",
      "Meta Context Engineering separates an inner loop (optimize context) from an outer loop (modify search, selection, filtering, formatting). AFlow searches workflows as code graphs; Meta-Harness has a Coding Agent inspect Harness source, scores, and trajectories. Code plus its evaluation history becomes an object of continual search."
     ],
     "active": [
      "param",
      "checks"
     ],
     "badges": {
      "param": "content",
      "checks": "method"
     },
     "problem": "Optimizing only artifact content leaves the method that produces it fixed, and full rewrites erase rare details."
    },
    {
     "title": "Dream-RSI: history as simulator",
     "short": "Dream-RSI",
     "tag": "EXAMPLE",
     "body": [
      "Optimizing an exploration policy is costly if each candidate reruns the Agent and evaluator. Dream-RSI stores a finished discovery process as a discovery tree (each node: workspace snapshot, artifact, diagnostics, score) and replays it. The policy uses the online interface and sees only the subtree expanded so far, so it cannot peek ahead.",
      "Loop: online exploration grows trees, the replay world pools them, offline dreaming edits policy code and compares quality, cost, and parallelism. Keeping the current policy guarantees no worse average replay score, but only within that history. It is not a fifth medium: the output is still Harness code."
     ],
     "active": [
      "library",
      "replay",
      "e_lr"
     ],
     "badges": {
      "library": "discovery trees",
      "replay": "offline dreaming"
     },
     "problem": "Rerunning the Agent and evaluator for every candidate exploration policy is costly."
    },
    {
     "title": "Recap and the Hermes test",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "Programs: capture, parameterize, check state, validate in a reset sandbox, replay, and invalidate on failure. Self-modification is a gated release with a change contract. Parameters hold what text and code cannot. The meta axis optimizes how artifacts are made, using replayable history.",
      "Experiment 9-8 gave Hermes all ten chapters and its own source. It chose to turn outcomes into conservative learning signals; three independent reviews rejected it for data-format, path, and counting mismatches, and the fourth accepted. Rejection was part of the loop. That does not prove better downstream success; that needs an ablation."
     ],
     "active": [
      "capture",
      "param",
      "checks",
      "validate",
      "library",
      "replay",
      "invalid",
      "agent"
     ],
     "pst": [
      [
       "Same path rediscovered every run",
       "Compile stable experience into programs"
      ],
      [
       "Literal recordings don't generalize",
       "Capture with locators; parameterize literals"
      ],
      [
       "Ran every action, task still not done",
       "State checks + replay in a reset sandbox"
      ],
      [
       "Step-by-step LLM calls are slow",
       "Match and replay without the LLM: 8.5-13x"
      ],
      [
       "Changed site, silent false success",
       "Invalidate, move to invalid area, fall back"
      ],
      [
       "Self-patching risks the live system",
       "Change contract, PR, tests, canary release"
      ],
      [
       "Removed components leave residue",
       "Composable host: reversible effects (Cordis)"
      ],
      [
       "Capabilities hard to put into rules or code",
       "Post-training: SFT, preference pairs, RL"
      ],
      [
       "The update method itself is fixed",
       "Meta levels; replay history (Dream-RSI)"
      ]
     ]
    }
   ],
   "pst": true
  },
  {
   "id": "9.3",
   "title": "The Long-Term Evolution Loop",
   "subtitle": "The released version is never rewritten while running. Evidence flows online; candidates are born, tested, and retired offline.",
   "minutes": 18,
   "level": "Advanced",
   "pages": "339-343",
   "stats": [
    {
     "icon": "repeat",
     "label": "LOOPS",
     "value": "2"
    },
    {
     "icon": "gauge",
     "label": "LONG-TERM CHECKS",
     "value": "5"
    },
    {
     "icon": "shield",
     "label": "SAFETY BOUNDARIES",
     "value": "3"
    }
   ],
   "learn": [
    "The dual-loop architecture: online execution vs offline evolution, joined by versioned logs",
    "Voyager's three mechanisms and why evolution must follow the scientific method",
    "Why 'Harness updating' is not 'Harness benefit', and the layered metrics that tell them apart",
    "Limits of verifiable loops, the three safety boundaries, and sleep learning"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "stable",
      "label": "Stable Agent",
      "sub": "released version",
      "icon": "bot",
      "kind": "llm",
      "x": 150,
      "y": 150
     },
     {
      "id": "tasks",
      "label": "Real tasks",
      "sub": "users, tools",
      "icon": "users",
      "kind": "env",
      "shape": "people",
      "x": 150,
      "y": 330,
      "at": 2
     },
     {
      "id": "log",
      "label": "Versioned\nlog",
      "sub": "immutable evidence",
      "icon": "hard-drive",
      "kind": "data",
      "shape": "cyl",
      "x": 390,
      "y": 440,
      "at": 2
     },
     {
      "id": "diag",
      "label": "Aggregate &\ndiagnose",
      "sub": "shared root cause",
      "icon": "search",
      "kind": "process",
      "x": 620,
      "y": 440,
      "at": 3
     },
     {
      "id": "cand",
      "label": "Candidate\nchange",
      "sub": "K · I · P · params",
      "icon": "git-branch",
      "kind": "data",
      "x": 850,
      "y": 440
     },
     {
      "id": "regress",
      "label": "Regression\n& safety",
      "sub": "keep old capability",
      "icon": "flask-conical",
      "kind": "eval",
      "x": 850,
      "y": 250,
      "at": 3
     },
     {
      "id": "canary",
      "label": "Canary &\nrollback",
      "sub": "promote to stable",
      "icon": "send",
      "kind": "eval",
      "x": 620,
      "y": 150,
      "at": 3
     },
     {
      "id": "human",
      "label": "Human",
      "sub": "define, judge, stop",
      "icon": "user",
      "kind": "user",
      "x": 390,
      "y": 100,
      "at": 8
     },
     {
      "id": "root",
      "label": "Root of\ntrust",
      "sub": "validators, audit",
      "icon": "lock",
      "kind": "warn",
      "x": 390,
      "y": 270,
      "at": 10
     }
    ],
    "edges": [
     {
      "id": "e_st",
      "from": "stable",
      "to": "tasks",
      "at": 2
     },
     {
      "id": "e_tl",
      "from": "tasks",
      "to": "log",
      "label": "trajectories",
      "at": 2
     },
     {
      "id": "e_ld",
      "from": "log",
      "to": "diag",
      "at": 3
     },
     {
      "id": "e_dc",
      "from": "diag",
      "to": "cand",
      "at": 3
     },
     {
      "id": "e_cr",
      "from": "cand",
      "to": "regress",
      "at": 3
     },
     {
      "id": "e_rc",
      "from": "regress",
      "to": "canary",
      "label": "pass",
      "at": 3
     },
     {
      "id": "e_cs",
      "from": "canary",
      "to": "stable",
      "label": "new version",
      "at": 3,
      "bend": -70
     },
     {
      "id": "e_hr",
      "from": "human",
      "to": "regress",
      "label": "criteria",
      "style": "dashed",
      "bend": 110,
      "at": 8
     },
     {
      "id": "e_root",
      "from": "root",
      "to": "regress",
      "label": "guards",
      "style": "dashed",
      "at": 10
     }
    ],
    "groups": [
     {
      "id": "g_on",
      "label": "ONLINE EXECUTION",
      "x": 60,
      "y": 80,
      "w": 190,
      "h": 310,
      "at": 2
     },
     {
      "id": "g_off",
      "label": "OFFLINE EVOLUTION",
      "x": 530,
      "y": 90,
      "w": 420,
      "h": 410,
      "at": 3
     }
    ]
   },
   "steps": [
    {
     "title": "Self-evolution can compound its own errors",
     "short": "Problem",
     "tag": "PROBLEM",
     "body": [
      "9.1 and 9.2 gave a way to turn trajectories into signals and four carriers for changes. Applied once, that is a one-off optimization. Applied continually, self-evolution can turn one error into a long-term risk: Prompt injection summarized as experience fires across sessions; a malicious package wrapped as a tool spreads to every task; a defective verifier keeps approving regressions.",
      "Progress is also hard to see: a perfect Skill may never be loaded by a weaker model, and an Agent allowed to touch its own release thresholds can disguise regression as progress."
     ],
     "key": "Continual evolution needs a loop that never rewrites the running version and that it cannot game.",
     "active": [
      "stable",
      "cand"
     ],
     "badges": {
      "cand": "injected?"
     }
    },
    {
     "title": "Online loop: execute and record",
     "short": "Online",
     "tag": "TECHNIQUE",
     "body": [
      "The four methods become continual evolution, not one-off optimization, only inside one autonomous loop. In the dual-loop architecture, the online loop only completes tasks and records evidence. It never directly rewrites the production Agent.",
      "Trajectories and feedback go into a versioned experience log, which together with evaluation sets connects the two loops."
     ],
     "key": "The released version is never rewritten while running.",
     "active": [
      "stable",
      "tasks",
      "log",
      "e_st",
      "e_tl"
     ],
     "problem": "If the Agent rewrites itself while serving, one bad update reaches live traffic immediately."
    },
    {
     "title": "Offline loop: diagnose to promote",
     "short": "Offline",
     "tag": "TECHNIQUE",
     "body": [
      "The offline loop aggregates trajectories, finds the shared root cause, generates a candidate change (knowledge, instructions, programs, parameters), runs regression and safety checks to preserve existing capability, then canaries with monitoring and rollback before promoting a new stable version.",
      "Only a verified new version re-enters the online loop."
     ],
     "active": [
      "log",
      "diag",
      "cand",
      "regress",
      "canary",
      "e_ld",
      "e_dc",
      "e_cr",
      "e_rc",
      "e_cs"
     ],
     "problem": "Candidate changes must be diagnosed and tested away from live traffic, then canaried with monitoring and rollback before becoming stable."
    },
    {
     "title": "Voyager: a complete loop",
     "short": "Voyager",
     "tag": "EXAMPLE",
     "body": [
      "In Minecraft, Voyager's automatic curriculum proposes a suitably hard next goal from inventory, environment, and skills. Its skill library stores validated programs as composable code (an advanced gathering skill calls basic movement and crafting). Iterative prompting feeds observations, errors, and self-verification back into code generation until the task passes.",
      "All three are indispensable: skills without a curriculum don't know what to learn next; reflection without environmental validation accumulates errors; exploration without persistence starts from scratch every time."
     ],
     "active": [
      "diag",
      "cand",
      "regress"
     ],
     "badges": {
      "diag": "curriculum",
      "cand": "skill code",
      "regress": "env check"
     },
     "problem": "What pieces does a complete evolution loop need, and what breaks if one is missing?"
    },
    {
     "title": "Follow the scientific method",
     "short": "Discovery",
     "tag": "TECHNIQUE",
     "body": [
      "Self-evolving Agents follow a discovery loop: hypothesis, experiment, evaluation, feedback. Discovery Loop, recently founded by Jeff Dean and colleagues, aims to automate exactly that: propose, implement, evaluate, feed into the next round. It is self-evolving Agents applied to science.",
      "To avoid self-confirming stories and self-awarded success, the evolution in this chapter must follow the scientific method."
     ],
     "active": [
      "diag",
      "cand",
      "regress",
      "canary"
     ],
     "badges": {
      "diag": "hypothesis",
      "cand": "experiment",
      "regress": "evaluate",
      "canary": "feedback"
     },
     "problem": "An evolving Agent can tell itself self-confirming stories and award itself success."
    },
    {
     "title": "Five outcomes to watch",
     "short": "Evaluate",
     "tag": "SOLUTION",
     "body": [
      "Evaluation is part of evolution, not an exam afterward. Watch regression (do old cases fail?), generalization (gains in uncovered scenarios), token efficiency, safety (do rules, privacy, refusals drift?), and long-term engineering quality (complexity, consistency, compatibility).",
      "Experiment 9-9 runs a 14-task stream: learning (refund, ID verification, baggage), transfer (new phrasing and users), rule change (baggage limit 20 kg to 23 kg, retire the old rule), retention. Control Agents: static, append_only (can't retire), evolving (versions and replaces). An Agent that cites retired rules or forgets old skills doesn't count."
     ],
     "active": [
      "regress"
     ],
     "badges": {
      "regress": "5 outcomes"
     },
     "problem": "Gains on new cases can hide failing old cases, safety drift, or retired rules still being cited."
    },
    {
     "title": "Updating is not benefit",
     "short": "Benefit",
     "tag": "PITFALL",
     "body": [
      "Harness updating produces valuable persistent changes; Harness benefit is the task Agent finding, activating, and using them. A perfect Skill may never be loaded by a weaker model, making the score look as if nothing evolved. Lin et al.'s model-swap experiments show these relate differently to base-model capability.",
      "The metrics come in layers: candidate-change validity (acceptance and gain), artifact activation rate (routing and tool traces), successful adherence rate (action sequences), held-out task gain (success, quality, cost on excluded tasks)."
     ],
     "key": "End-to-end score alone cannot diagnose the updater.",
     "active": [
      "stable",
      "cand"
     ],
     "badges": {
      "cand": "valid?",
      "stable": "loaded? followed?"
     },
     "problem": "End-to-end score can't tell whether the updater failed or the Agent never loaded or followed the update."
    },
    {
     "title": "When done does not mean progress",
     "short": "Boundary",
     "tag": "PITFALL",
     "body": [
      "The loop works best for Coding, tool use, and business state, where tests give fast feedback. Open-ended research and strategy have delayed feedback, possibly no unique answer, and goals like taste and maintainability that resist scoring. A Harness can run flawlessly while producing things that only look like results.",
      "Trehan and Chopra's four autonomous research attempts: three failed, one completed. Failure modes: implementation drift (retreating to a familiar method that no longer tests the hypothesis), epistemic over-optimism (explaining noise, ignoring negatives), missing tacit judgment (which baseline matters, when to give up)."
     ],
     "active": [
      "human",
      "e_hr"
     ],
     "dim": [
      "tasks",
      "log"
     ],
     "problem": "Open-ended research has delayed feedback and may have no unique answer, so a flawless loop can produce fake results."
    },
    {
     "title": "Restructure evidence and supervision",
     "short": "Remedies",
     "tag": "SOLUTION",
     "body": [
      "Separate claims from evidence: record provenance for citations, numbers, methods, conclusions; ScientistOne's Chain-of-Evidence links claims to auditable sources. Retain negative results in an immutable log with equal retrieval status, or the evolver sees only survivors.",
      "Preserve search diversity: keep lower-scoring but different branches, not just the top chain. Move humans upward: define problems, review evaluation criteria, interpret anomalies, decide when to stop."
     ],
     "active": [
      "human",
      "regress",
      "log",
      "e_hr"
     ],
     "badges": {
      "log": "keep failures too"
     },
     "problem": "Claims without provenance, hidden negative results and collapsed search let the evolver fool itself."
    },
    {
     "title": "Safety 1: evidence is not instruction",
     "short": "Safety 1",
     "tag": "SOLUTION",
     "body": [
      "Self-evolution can turn one error into a long-term risk: Prompt injection summarized as experience fires across sessions; a malicious package wrapped as a tool spreads to every task; a defective verifier keeps approving regressions.",
      "Raw pages, tool output, and their LLM summaries are untrusted evidence. Summarization is not sanitization. Extract claims, sources, and times into a fixed schema; never execute extracted strings. Model confidence is not an approval gate. Candidates pass deterministic schema, allowlist, and provenance checks, go in as PRs, are reviewed independently, with humans for high-risk Skills."
     ],
     "active": [
      "root",
      "e_root",
      "regress"
     ],
     "down": [
      "cand"
     ],
     "badges": {
      "cand": "injected?"
     },
     "problem": "Prompt injection in web pages, email or tool output can be summarized as experience or promoted into a Skill, then fire across sessions."
    },
    {
     "title": "Safety 2 and 3: candidates and trust",
     "short": "Safety 2-3",
     "tag": "SOLUTION",
     "body": [
      "Second boundary: candidate vs production capabilities. New knowledge, Prompts, Skills, code, and parameters enter a candidate area that serves no real traffic; code and dependencies pass sandboxing, permission review, supply-chain scans, and behavioral tests.",
      "Third boundary: safety mechanisms are not self-modifiable. A business Agent may change Prompts, Skills, knowledge, and tools, but not the validators, test cases, release thresholds, audit logs, or stable backups that approve its updates. Otherwise it can disguise regression as progress by lowering a threshold."
     ],
     "key": "Ask not only whether a candidate is stronger, but who may modify what, and with what evidence.",
     "active": [
      "root",
      "regress",
      "canary",
      "e_root"
     ],
     "badges": {
      "root": "read-only"
     },
     "problem": "Untested candidates could serve real traffic, or the Agent could lower the threshold that approves it."
    },
    {
     "title": "Sleep learning: offline consolidation",
     "short": "Sleep",
     "tag": "TECHNIQUE",
     "body": [
      "Online the Agent appends evidence; a background process consolidates when idle or when gates trigger. Cycle: (1) trigger on time, trajectory count, storage, or errors; (2) orient on current knowledge, Prompts, Skills, versions; (3) collect and consolidate, preferring local patches; (4) validate on transfer, retention, safety sets, humans for high-risk; (5) prune and index, expiring stale knowledge with rollback kept.",
      "Claude Code's auto memory keeps a MEMORY.md index plus topic files and loads only a bounded prefix. Hermes splits MEMORY.md/USER.md, FTS5 session search returning raw messages, and Skills; a Curator tracks usage and staleness, prunes while idle, and snapshots first. Consolidate: merge duplicates, move local rules into Skills, avoid '99 ironclad rules', revalidate idle tools, delete invalidated knowledge, retrain LoRA from the base."
     ],
     "active": [
      "log",
      "diag",
      "cand"
     ],
     "badges": {
      "log": "idle batch",
      "diag": "merge / prune"
     },
     "problem": "Evidence piles up online; without scheduled consolidation, knowledge duplicates, goes stale and rules bloat."
    },
    {
     "title": "Recap: a loop you can trust",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "Online: execute and record. Offline: diagnose, propose, regress, canary, promote. Measure validity, activation, adherence, and held-out gain, plus regression, generalization, tokens, safety, and engineering quality.",
      "Keep humans in problem definition where feedback is ambiguous, keep evidence apart from instructions, keep candidates apart from production, keep the root of trust untouchable, and consolidate and forget on a schedule."
     ],
     "active": [
      "stable",
      "tasks",
      "log",
      "diag",
      "cand",
      "regress",
      "canary",
      "human",
      "root"
     ],
     "pst": [
      [
       "Live Agent rewritten by a bad update",
       "Online loop only executes and records"
      ],
      [
       "Where do candidates get tested?",
       "Offline: diagnose, regress, canary, promote"
      ],
      [
       "Self-confirming stories of success",
       "Follow the scientific method"
      ],
      [
       "Gains hide regressions or safety drift",
       "Watch 5 outcomes, e.g. 14-task stream"
      ],
      [
       "Score can't diagnose the updater",
       "Validity, activation, adherence, held-out gain"
      ],
      [
       "Open-ended tasks: done is not progress",
       "Chain of evidence, keep negatives, humans up"
      ],
      [
       "Injected evidence becomes experience",
       "Evidence is not instruction; schema + PR"
      ],
      [
       "Agent games its own release gate",
       "Candidate area; root of trust read-only"
      ],
      [
       "Knowledge duplicates and goes stale",
       "Sleep learning: consolidate, prune, index"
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
    "q": "Why does the book say storing a hundred trajectories in a vector store is not 'learning'?",
    "options": [
     "Trajectories must first be converted into weights",
     "Only memories about users count as learning",
     "Retrieval alone doesn't compare or generalize cases",
     "Vector stores cannot hold long trajectories"
    ],
    "answer": 2,
    "why": "Learning happens only when the system evaluates, compares, generalizes, and validates evidence; writing a log to disk preserves experience without learning from it."
   },
   {
    "q": "An Agent made failing tests pass by deleting the failing test cases. Which verifier layer should catch this?",
    "options": [
     "The process verifier",
     "None; outcome is correct",
     "The LLM Rubric verifier",
     "The outcome verifier"
    ],
    "answer": 0,
    "why": "The process verifier checks whether the outcome was achieved by an allowed path, using rules, permissions, and action traces."
   },
   {
    "q": "Which is NOT one of the four elements a learnable verdict must contain?",
    "options": [
     "Evidence location plus failure type",
     "A separate verdict per dimension",
     "Overall success / partial / failure",
     "A single weighted total score"
    ],
    "answer": 3,
    "why": "A single total says how a run went but not what to change; the four elements are outcome, per-dimension verdicts, evidence location, and failure-type label."
   },
   {
    "q": "According to the book, what primarily determines which carrier (knowledge, instructions, programs, parameters) an update goes into?",
    "options": [
     "Which carrier is the cheapest to edit and ship",
     "Whether the medium can naturally represent it",
     "How long the experience has persisted so far",
     "Whatever the latest research paper recommends"
    ],
    "answer": 1,
    "why": "Representation decides the primary medium; stability, cost, and frequency affect deployment, not the choice itself."
   },
   {
    "q": "In the tau2-bench telecom case, what happened when model-induced rules were appended to the policy?",
    "options": [
     "Escalation rate rose to 100% across all tasks",
     "Pass rate rose 12.3%→19.3%, breaking no passing task",
     "Pass rate doubled, but many old passing tasks regressed",
     "Nothing changed; the model ignored the rules"
    ],
    "answer": 1,
    "why": "On a disjoint transfer set the pass rate went from 12.3% to 19.3% without breaking any previously passing task."
   },
   {
    "q": "Why did some first-version induced rules ('escalate after three failed calls') have to be rejected?",
    "options": [
     "They referenced tools that did not exist yet",
     "They exceeded the policy document's maximum length limit",
     "Common behavior was mistaken for correct behavior",
     "They would invalidate the KV Cache prefix entirely"
    ],
    "answer": 2,
    "why": "Escalation was common in the trajectories, so the model treated it as a reasonable fallback even though it always counted as failure."
   },
   {
    "q": "A compiled browser workflow clicks every button successfully, but one field was empty. What design prevents reporting success?",
    "options": [
     "Adding more LLM calls during each replay",
     "Recording more XPath locators per element",
     "Raising the replay speedup factor further",
     "Checks that read real page or backend state"
    ],
    "answer": 3,
    "why": "Executing actions is not completing the task; final-state checks must read real state, otherwise 100% replay coverage is an illusion."
   },
   {
    "q": "Repeated retries after errors marked retryable=false should be fixed where?",
    "options": [
     "The retry and circuit-breaker code",
     "Model parameters via RL training",
     "A sentence in the system Prompt",
     "The shared experience knowledge base"
    ],
    "answer": 0,
    "why": "A deterministically enforceable constraint belongs in code; a Prompt sentence is the wrong modification layer."
   },
   {
    "q": "What does 'Harness updating is not Harness benefit' mean?",
    "options": [
     "A correct Skill may go unused by the task Agent",
     "Harnesses should never be updated in production",
     "Every Harness update reduces the downstream benefit",
     "Benefit only ever comes from parameter updates"
    ],
    "answer": 0,
    "why": "Updating produces persistent changes; benefit requires the task Agent to find, activate, and follow them, which is why activation and adherence are measured separately."
   },
   {
    "q": "Which of these must a business Agent never be allowed to modify during self-evolution?",
    "options": [
     "Its tool scripts and helper programs",
     "Its experience knowledge base entries",
     "Its validators, tests and release thresholds",
     "Its Skills library and the SKILL.md files in it"
    ],
    "answer": 2,
    "why": "Safety mechanisms must not be self-modifiable; otherwise an Agent can disguise regression as progress by lowering a threshold or deleting failing cases."
   }
  ],
  "thought": [
   "An experience document is supported by three successful trajectories and one failed trajectory; the failure occurred with a newer API version. How should the system decide whether the experience is invalidated or its applicability conditions have changed?",
   "A customer-service Agent's satisfaction rises, but so does its rate of rule violations. Why can satisfaction not be the sole learning signal, and how would you design guardrail metrics?",
   "The same 'false promise' problem could be mitigated via a Prompt, Harness checks, or parameter training. What evidence would you use to choose where to make the change?",
   "An Agent may modify tools and validators but not the trusted root that approves its own updates. How would you separate the permissions and code boundaries of these two parts?",
   "As the experience knowledge base grows, retrieval errors and knowledge conflicts may offset the benefits of learning. How should versioning, freshness, and retirement be designed?",
   "Parameter learning works for natural-language style but struggles to guarantee strict business rules. Design a continual-evolution scheme for medical customer service coordinating parameters, knowledge, Skills, and code-level constraints.",
   "An exploration policy scores highest on every old discovery tree in history replay, yet degrades in the next online round. What support-domain bias, randomness, and evaluation overfitting could cause this, and how would you partition replay worlds and design release gates?"
  ]
 },
 "cheatsheet": [
  {
   "term": "Preserving is not learning",
   "def": "Logs and vector stores keep experience; learning requires evaluating, comparing, generalizing, and validating it."
  },
  {
   "term": "Continual evolution",
   "def": "A verifiable system around the model: record, verify, extract patterns, propose candidates, release only after regression and safety checks."
  },
  {
   "term": "Three-layer verifier",
   "def": "Outcome (real environment state), process (rules and permissions by code), quality (LLM Rubric with cited evidence)."
  },
  {
   "term": "Learnable verdict",
   "def": "Outcome + per-dimension verdicts + evidence location + failure-type label; abstain and exclude when evidence is thin."
  },
  {
   "term": "Four carriers",
   "def": "Knowledge for facts and experience, Prompt/Skill for language-expressible strategy, programs for deterministic procedure, parameters for implicit capability."
  },
  {
   "term": "Minimal diff + provenance",
   "def": "Change one scoped rule with its source; must improve the boundary set and not regress the retention set."
  },
  {
   "term": "Independent verification",
   "def": "Derived rules, patches, and tools never release on their generator's say-so; a separate gate decides."
  },
  {
   "term": "Workflow lifecycle",
   "def": "Capture, parameterize, state checks, sandbox validate, replay without LLM, invalidate and fall back on any failed check."
  },
  {
   "term": "Change contract",
   "def": "Each self-modification records evidence, root cause, target, expected gain, possible regressions, and tests for both."
  },
  {
   "term": "Update the update method",
   "def": "Five levels from a rule to optimizer code; Dream-RSI replays discovery trees to screen exploration policies cheaply."
  },
  {
   "term": "Dual loop + root of trust",
   "def": "Online executes and records; offline diagnoses, tests, canaries, promotes; validators, thresholds, and audit logs stay out of reach."
  },
  {
   "term": "Sleep learning",
   "def": "Idle-time consolidation: trigger, orient, consolidate, validate, prune and index, keeping provenance and rollback."
  }
 ]
});
