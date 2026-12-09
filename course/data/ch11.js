COURSE.register({
 "num": 11,
 "title": "Afterword",
 "fullTitle": "Afterword: Back to Agent = LLM + Context + Tools",
 "lessons": [
  {
   "id": "A",
   "title": "Afterword: Back to the Formula",
   "subtitle": "Agent = LLM + Context + Tools. Two clouds remain, and models and Harnesses will keep evolving together.",
   "minutes": 10,
   "level": "Beginner",
   "pages": "381-383",
   "stats": [
    {
     "icon": "puzzle",
     "label": "FORMULA TERMS",
     "value": "3"
    },
    {
     "icon": "cloud",
     "label": "OPEN CLOUDS",
     "value": "2"
    },
    {
     "icon": "trending-up",
     "label": "HARNESS-ONLY GAIN",
     "value": "52.8→66.5%"
    }
   ],
   "learn": [
    "How the book's three arcs map back to Agent = LLM + Context + Tools",
    "The two clouds: real-time streaming interaction and learning from experience",
    "The Small World vs Big World hypotheses",
    "Why models will eat the Harness layer by layer but never completely"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "llm",
      "label": "LLM",
      "sub": "reasoning",
      "icon": "brain",
      "kind": "llm",
      "x": 150,
      "y": 130,
      "at": 2
     },
     {
      "id": "ctx",
      "label": "Context",
      "sub": "what it sees",
      "icon": "file-text",
      "kind": "context",
      "x": 150,
      "y": 280,
      "at": 2
     },
     {
      "id": "tools",
      "label": "Tools",
      "sub": "what it can do",
      "icon": "wrench",
      "kind": "tool",
      "x": 150,
      "y": 430,
      "at": 2
     },
     {
      "id": "agent",
      "label": "Agent",
      "sub": "verified doing right",
      "icon": "bot",
      "kind": "process",
      "x": 390,
      "y": 280
     },
     {
      "id": "cloud1",
      "label": "Real-time\nstreaming",
      "sub": "cloud 1",
      "icon": "radio",
      "kind": "warn",
      "x": 640,
      "y": 110
     },
     {
      "id": "cloud2",
      "label": "Learning from\nexperience",
      "sub": "cloud 2",
      "icon": "graduation-cap",
      "kind": "warn",
      "x": 640,
      "y": 270
     },
     {
      "id": "users",
      "label": "Real business",
      "sub": "real challenges",
      "icon": "users",
      "kind": "user",
      "shape": "people",
      "x": 860,
      "y": 240,
      "at": 7
     },
     {
      "id": "harness",
      "label": "Harness",
      "sub": "patches weak spots",
      "icon": "settings",
      "kind": "tool",
      "x": 640,
      "y": 440,
      "at": 7
     },
     {
      "id": "model2",
      "label": "Next model",
      "sub": "internalizes patches",
      "icon": "cpu",
      "kind": "model",
      "x": 860,
      "y": 440,
      "at": 7
     }
    ],
    "edges": [
     {
      "id": "e_la",
      "from": "llm",
      "to": "agent",
      "at": 2
     },
     {
      "id": "e_ca",
      "from": "ctx",
      "to": "agent",
      "at": 2
     },
     {
      "id": "e_ta",
      "from": "tools",
      "to": "agent",
      "at": 2
     },
     {
      "id": "e_a1",
      "from": "agent",
      "to": "cloud1",
      "style": "dashed",
      "at": 4
     },
     {
      "id": "e_a2",
      "from": "agent",
      "to": "cloud2",
      "style": "dashed",
      "at": 5
     },
     {
      "id": "e_uh",
      "from": "users",
      "to": "harness",
      "label": "challenges",
      "at": 7
     },
     {
      "id": "e_hm",
      "from": "harness",
      "to": "model2",
      "label": "training signal",
      "at": 7,
      "bend": -70
     },
     {
      "id": "e_mu",
      "from": "model2",
      "to": "users",
      "label": "serves",
      "at": 7
     }
    ],
    "groups": [
     {
      "id": "g_f",
      "label": "AGENT = LLM + CONTEXT + TOOLS",
      "x": 60,
      "y": 60,
      "w": 430,
      "h": 440,
      "at": 2
     }
    ]
   },
   "steps": [
    {
     "title": "Two clouds still hang over Agents",
     "short": "Problem",
     "tag": "PROBLEM",
     "body": [
      "Ten chapters built Agents from LLM + Context + Tools, then evaluated, evolved and organized them. Yet, like Kelvin's two clouds over physics in 1900, two problems remain. Most Agents are turn-by-turn request-response, but the world doesn't wait. And on the job, the pitfalls and tricks of each task are mostly discarded with the context.",
      "A third question faces every builder: if each model generation absorbs more of what the Harness used to do, what work lasts?"
     ],
     "active": [
      "agent",
      "cloud1",
      "cloud2"
     ]
    },
    {
     "title": "Ten chapters, one formula",
     "short": "Formula",
     "tag": "TECHNIQUE",
     "body": [
      "The book opened with Agent = LLM + Context + Tools, understood at the implementation, intuitive, and academic layers, plus the orchestration spectrum from workflows to autonomous Agents.",
      "Building (Ch 2-6): context, memory and knowledge, tools, code generation as meta-capability, interaction beyond text. Evaluation and Evolution (Ch 7-9): trustworthy signals, post-training, continual evolution. Collaboration (Ch 10): multi-agent organization of context, tools, and responsibility."
     ],
     "active": [
      "llm",
      "ctx",
      "tools",
      "agent",
      "e_la",
      "e_ca",
      "e_ta"
     ],
     "problem": "Ten chapters of techniques are hard to hold together as separate topics."
    },
    {
     "title": "Chapter 9 as the convergence point",
     "short": "Converge",
     "tag": "TECHNIQUE",
     "body": [
      "The three levels are not independent shelves. Without trajectories and knowledge systems, experience has nowhere to live; without code capability, an Agent cannot modify tools and Harnesses; without evaluation, it cannot tell progress from regression.",
      "Chapter 9 is where the book shifts from 'how to build an Agent' to 'how to make an Agent improve over the long term'."
     ],
     "active": [
      "agent",
      "ctx",
      "tools"
     ],
     "badges": {
      "agent": "improves over time"
     },
     "problem": "Building, evaluation and collaboration look like separate shelves, but Chapter 9's long-term improvement depends on all the earlier foundations."
    },
    {
     "title": "Cloud 1: real-time interaction",
     "short": "Cloud 1",
     "tag": "SOLUTION",
     "body": [
      "Like Kelvin's two clouds over physics in 1900, two clouds hang over Agents. First: most Agents are turn-by-turn request-response, but the world doesn't wait. A living Agent listens and speaks while thinking and notices unprompted that an email needs handling.",
      "Two paths: fast/slow architectural separation (a fast frontend keeps rhythm, a slow backend thinks deeply) and faster inference. Xiaomi MiMo pushed a 1T-parameter model past 1000 token/s on one 8-GPU node; the Taalas HC1 hardcodes an 8B model into a chip at about 17000 token/s with under 100 ms response."
     ],
     "active": [
      "cloud1",
      "e_a1"
     ],
     "badges": {
      "cloud1": "17000 tok/s"
     },
     "problem": "Turn-by-turn request-response Agents can't keep up with a world that doesn't wait."
    },
    {
     "title": "Cloud 2: accumulating experience",
     "short": "Cloud 2",
     "tag": "PITFALL",
     "body": [
      "Today's models are like a genius with superb memory who can't learn anything new: they memorize human knowledge in training, but on the job the pitfalls and tricks of each task are mostly discarded with the context.",
      "Whether this matters depends on two opposing hypotheses."
     ],
     "active": [
      "cloud2",
      "e_a2"
     ],
     "dim": [
      "cloud1"
     ],
     "problem": "On the job, the pitfalls and tricks of each task are discarded along with the context."
    },
    {
     "title": "Small World vs Big World",
     "short": "Worlds",
     "tag": "TECHNIQUE",
     "body": [
      "Small World: a model with trillions of parameters already holds nearly all important general knowledge; learning once suffices. Programming is AI's strongest domain because it is humanity's most open field; labs now go industry by industry distilling expertise. The bottleneck is data.",
      "Big World: a company's coding standards, presentation style, or a client's temperament are in no training corpus and change constantly, so models must keep learning after deployment, through Chapter 3 memory and Chapter 9 evolution. RSI and AI for Science push to frontiers with no ready answers."
     ],
     "key": "The model's strongest capability will ultimately be not memorization, but learning and adaptation.",
     "active": [
      "cloud2"
     ],
     "badges": {
      "cloud2": "Big World"
     },
     "problem": "Does discarding on-the-job experience matter? Two opposing hypotheses disagree."
    },
    {
     "title": "Co-evolution of models and Agents",
     "short": "Flywheel",
     "tag": "TECHNIQUE",
     "body": [
      "Models and Agents are not upstream and downstream; they move together. Every stretch of 'spaghetti' fallback code (multi-level compression, retries that trip after thousands of failures, permission checks defaulting to unsafe) marks where the model is still shaky.",
      "Users pose real challenges; Harnesses patch what models can't do; those patches become training signals; the next model internalizes them and that code can be deleted. A self-reinforcing flywheel."
     ],
     "active": [
      "users",
      "harness",
      "model2",
      "e_uh",
      "e_hm",
      "e_mu"
     ],
     "problem": "'Spaghetti' fallback code piles up in the Harness wherever the model is still shaky."
    },
    {
     "title": "Will models eat the Harness?",
     "short": "Eat?",
     "tag": "SOLUTION",
     "body": [
      "Yes, layer by layer, never completely. Chapter 6's interruption and interjection moved into the model. But training takes months and the business can't wait; models can't internalize every real constraint; and each generation opens a new frontier where it is least reliable. The Harness migrates with the frontier: general methods win in the end, but the road there is paved by the Harness.",
      "The flywheel spins fastest for those holding both ends, as Anthropic does with Claude Code. In one experiment, changing only the harness, same model, lifted task accuracy from 52.8% to 66.5%: big leverage, precisely because the model isn't there yet."
     ],
     "active": [
      "harness",
      "model2",
      "e_hm"
     ],
     "badges": {
      "harness": "52.8% to 66.5%"
     },
     "problem": "Each model generation internalizes more of what the Harness does. Will models eventually eat the Harness?"
    },
    {
     "title": "Recap: what lasts",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "Model builders: spin the flywheel so real feedback flows into training fast. Application builders: the Harness is a sharp short-term lever, but each model generation erases some Harness-only advantages; lasting moats usually lie outside technology: exclusive data, distribution, trust, network effects, and human-Agent physical scenarios. Use the Harness to buy time.",
      "APIs and leaderboards turn over; three questions don't: what it sees, what it can do, and how to verify it's doing things right. The book's text, figures, and experiment code are open source. Now, go create something."
     ],
     "active": [
      "llm",
      "ctx",
      "tools",
      "agent",
      "users",
      "harness",
      "model2"
     ],
     "pst": [
      [
       "Ten chapters, many techniques",
       "Agent = LLM + Context + Tools, three arcs"
      ],
      [
       "Levels look like separate shelves",
       "Chapter 9 converges them into improvement"
      ],
      [
       "Cloud 1: the world doesn't wait",
       "Fast/slow split, faster inference"
      ],
      [
       "Cloud 2: experience discarded",
       "Keep learning after deployment"
      ],
      [
       "Small World or Big World?",
       "Learning and adaptation as the key capability"
      ],
      [
       "Harness patches where models are shaky",
       "Co-evolution flywheel: patches train models"
      ],
      [
       "Will models eat the Harness?",
       "Layer by layer, never completely"
      ],
      [
       "What lasts?",
       "Data, distribution, trust; 3 lasting questions"
      ]
     ]
    }
   ],
   "pst": true
  }
 ],
 "practice": {
  "quiz": [],
  "thought": []
 },
 "cheatsheet": []
});
