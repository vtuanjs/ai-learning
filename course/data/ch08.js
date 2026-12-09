COURSE.register({
 "num": 8,
 "title": "Model Post-Training",
 "fullTitle": "Model Post-Training: Mid-training, SFT, RL and Distillation",
 "lessons": [
  {
   "id": "8.1",
   "title": "The Four Training Stages",
   "subtitle": "Pre-training builds the library, Mid-training fills the gaps, SFT teaches the protocol, RL refines the policy.",
   "minutes": 16,
   "level": "Intermediate",
   "pages": "274-280",
   "stats": [
    {
     "icon": "layers",
     "label": "STAGES",
     "value": "4"
    },
    {
     "icon": "database",
     "label": "SFT DATA",
     "value": "1K–tens of K"
    },
    {
     "icon": "gauge",
     "label": "RL COST VS SFT",
     "value": "10s–100s ×"
    },
    {
     "icon": "puzzle",
     "label": "LORA PARAMS",
     "value": "1-5%"
    }
   ],
   "learn": [
    "What Pre-training, Mid-training, SFT and RL each optimize and what they cost",
    "Why SFT is mathematically the same task as pre-training (plus loss masking)",
    "The two preconditions for RL: format support and capability support (pass@k)",
    "Why SFT tends to memorize and RL tends to generalize in controlled experiments"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "pre",
      "label": "Pre-training",
      "sub": "predict next token",
      "icon": "book-open",
      "kind": "model",
      "x": 110,
      "y": 150,
      "at": 2,
      "w": 130
     },
     {
      "id": "mid",
      "label": "Mid-training",
      "sub": "target distribution",
      "icon": "graduation-cap",
      "kind": "process",
      "x": 310,
      "y": 150,
      "at": 4,
      "w": 130
     },
     {
      "id": "sft",
      "label": "SFT",
      "sub": "imitate demos",
      "icon": "list-checks",
      "kind": "process",
      "x": 510,
      "y": 150,
      "at": 5,
      "w": 130
     },
     {
      "id": "rl",
      "label": "RL",
      "sub": "maximize reward",
      "icon": "trophy",
      "kind": "eval",
      "x": 710,
      "y": 150,
      "at": 7,
      "w": 130
     },
     {
      "id": "agent",
      "label": "Agent LLM",
      "sub": "the brain",
      "icon": "brain",
      "kind": "llm",
      "x": 900,
      "y": 150,
      "w": 130
     },
     {
      "id": "web",
      "label": "Internet text",
      "sub": "trillions of tokens",
      "icon": "globe",
      "kind": "data",
      "shape": "cyl",
      "x": 110,
      "y": 390,
      "at": 3
     },
     {
      "id": "dom",
      "label": "Domain corpus",
      "sub": "+ retention data",
      "icon": "folder",
      "kind": "data",
      "shape": "cyl",
      "x": 310,
      "y": 390,
      "at": 4
     },
     {
      "id": "demo",
      "label": "Demo pairs",
      "sub": "input → output",
      "icon": "file-text",
      "kind": "data",
      "shape": "doc",
      "x": 510,
      "y": 390,
      "at": 5
     },
     {
      "id": "env",
      "label": "Env + reward",
      "sub": "trial and error",
      "icon": "target",
      "kind": "env",
      "x": 710,
      "y": 390,
      "at": 9
     }
    ],
    "edges": [
     {
      "id": "e1",
      "from": "pre",
      "to": "mid",
      "at": 4
     },
     {
      "id": "e2",
      "from": "mid",
      "to": "sft",
      "at": 5
     },
     {
      "id": "e3",
      "from": "sft",
      "to": "rl",
      "label": "format ok",
      "at": 10,
      "bend": -70
     },
     {
      "id": "e4",
      "from": "rl",
      "to": "agent",
      "at": 7
     },
     {
      "id": "d1",
      "from": "web",
      "to": "pre",
      "style": "dashed",
      "at": 3
     },
     {
      "id": "d2",
      "from": "dom",
      "to": "mid",
      "style": "dashed",
      "at": 4
     },
     {
      "id": "d3",
      "from": "demo",
      "to": "sft",
      "style": "dashed",
      "at": 5
     },
     {
      "id": "d4",
      "from": "env",
      "to": "rl",
      "style": "dashed",
      "label": "reward",
      "at": 9
     }
    ],
    "groups": [
     {
      "id": "g1",
      "label": "FOUNDATION",
      "x": 30,
      "y": 90,
      "w": 380,
      "h": 380,
      "at": 4
     },
     {
      "id": "g2",
      "label": "BEHAVIOR SHAPING",
      "x": 430,
      "y": 90,
      "w": 360,
      "h": 380,
      "at": 10
     }
    ]
   },
   "steps": [
    {
     "title": "One model, several different gaps",
     "short": "Problem",
     "tag": "PROBLEM",
     "body": [
      "A freshly pre-trained model is erudite but not user-friendly: ask it a question and it may continue with more questions. A model that can barely read Korean cannot be fixed by teaching it how to answer. A model fine-tuned on limited demonstrations that treated J/Q/K as 10 loses performance when those values change at test time.",
      "Each failure sits in a different place: the foundation, the protocol, or the policy. Training that targets the wrong one wastes money, and the stages differ in cost by orders of magnitude."
     ],
     "key": "Before training anything, ask which gap you are filling and which stage's signal can fill it.",
     "active": [
      "agent"
     ],
     "badges": {
      "agent": "which gap?"
     }
    },
    {
     "title": "The four-stage map",
     "short": "The map",
     "tag": "TECHNIQUE",
     "body": [
      "This chapter turns to the “brain” of the formula and asks how capability gets baked into the weights. Modern capability development splits into four parts: Pre-training lays the general foundation, Mid-training fills knowledge and capability gaps on the target distribution, and SFT and RL shape behavior according to output requirements and task objectives.",
      "The analogy: Pre-training is a general education, Mid-training is intensive study of specialist textbooks, SFT is a teacher demonstrating solution conventions, and RL is working problems yourself and refining your approach from the outcomes."
     ],
     "key": "Two threads run through the chapter: in its controlled experiments “SFT memorizes, RL generalizes”, and data and environment matter more than algorithms.",
     "active": [
      "pre"
     ],
     "problem": "Capability has to be baked into the weights, but foundation, protocol and policy need different data, objectives and costs."
    },
    {
     "title": "Pre-training: predict the next token",
     "short": "Pre-train",
     "tag": "TECHNIQUE",
     "body": [
      "Show the model the start of a text and have it guess the next token: given “The capital of China is”, it should assign high probability to “Beijing”. The gap between guess and truth is the loss; repeating this over trillions of tokens forces the model to digest grammar, facts, logic and basic reasoning.",
      "The key idea to carry forward: the model’s output is a probability distribution over the vocabulary, and training is adjusting that distribution. The four stages differ only in what is desired and what signal defines it. After pre-training the model is erudite but not user-friendly — ask a question and it may continue with more questions."
     ],
     "key": "Pre-training is the most expensive step (often tens of millions of dollars) and the foundation of every later capability.",
     "active": [
      "pre",
      "web",
      "d1"
     ],
     "badges": {
      "pre": "$$$$"
     },
     "problem": "A model starts with no language, facts or reasoning at all: where does the foundation come from?"
    },
    {
     "title": "Mid-training: continue on the target data",
     "short": "Mid-train",
     "tag": "TECHNIQUE",
     "body": [
      "If a model can barely read Korean, does not know an enterprise’s internal protocols, or never formed the code and long-context representations a task needs, teaching it “how to answer” cannot fix that. Mid-training keeps the next-token objective but narrows the data to the target domain and mixes in general retention data to control forgetting.",
      "It is also called Continued Pre-training (CPT), Domain-Adaptive (DAPT) or Task-Adaptive (TAPT) pre-training. Unlike SFT, it computes loss over whole documents, so it absorbs large, interconnected bodies of knowledge; a small QA SFT set only reinforces a few access paths."
     ],
     "key": "Prefer Mid-training for large, stable domain knowledge; prefer RAG when knowledge must stay updateable and traceable.",
     "active": [
      "mid",
      "dom",
      "d2",
      "e1"
     ],
     "problem": "The base model never learned the target language or domain, and teaching it how to answer cannot fix that."
    },
    {
     "title": "SFT = next-token prediction, new data",
     "short": "SFT",
     "tag": "TECHNIQUE",
     "body": [
      "Mathematically SFT and pre-training are the same task and minimize the same loss. Only two things differ: the data is curated “user question → ideal answer” pairs, and the loss is computed only on the response (loss masking) — question tokens are masked so the model learns how to answer, not how to ask.",
      "Because SFT maximizes the probability of every token in the labeled response, it is extremely sample-efficient for fixed formats (a few thousand examples suffice) but can overfit surface patterns when coverage is thin. It encodes protocol knowledge — format, style, process — not large amounts of factual knowledge."
     ],
     "code": "sample = [Q Q Q Q | A A A A A]\nloss_mask = [0 0 0 0 | 1 1 1 1 1]\nloss = -sum(mask * log P(token))",
     "active": [
      "sft",
      "demo",
      "d3",
      "e2"
     ],
     "badges": {
      "sft": "loss on answer"
     },
     "problem": "A pre-trained model is fluent but continues questions instead of answering them in the required format."
    },
    {
     "title": "LoRA: the default cost saver",
     "short": "LoRA",
     "tag": "SOLUTION",
     "body": [
      "Full fine-tuning must store gradients and optimizer states for billions of parameters. LoRA freezes the original weights and attaches a small low-rank “patch” with only 1%–5% of the parameters, approaching full fine-tuning quality while perturbing the base model less, which lowers the risk of catastrophic forgetting.",
      "Validated rules of thumb: apply LoRA to all major weight matrices, especially the MLP layers (attention-only costs accuracy); use a learning rate about 10× that of full fine-tuning; use rank 64–256 for SFT, but rank 8–32 or even 1 for RL, since each RL round carries little information. One inference server can host many adapters for multi-tenant service."
     ],
     "key": "The book treats LoRA as the default engineering choice for every post-training method.",
     "active": [
      "sft"
     ],
     "badges": {
      "sft": "LoRA r=64-256"
     },
     "problem": "Full fine-tuning stores gradients and optimizer states for billions of parameters and risks catastrophic forgetting."
    },
    {
     "title": "SFT vs RL: different objectives",
     "short": "SFT vs RL",
     "tag": "TECHNIQUE",
     "body": [
      "SFT maximizes the likelihood of the labeled answer; RL maximizes expected reward. In GeneralPoints the limited SFT demonstrations treated J/Q/K as 10, and performance fell when those values changed at test time; RL’s strategy of recomputing the answer transferred better out-of-distribution.",
      "SFT: token-level supervision, high sample efficiency, stable and fast. RL: policy-generated trajectories plus scalar rewards, often tens to hundreds of times the cost of SFT, prone to oscillation. A biased reward can make RL overfit too — the slogan is a measured result, not a law."
     ],
     "key": "SFT is best for solidifying format/style/process; RL for generalizing to new scenarios and exploring better strategies.",
     "active": [
      "sft",
      "rl",
      "agent",
      "e4"
     ],
     "stats": [
      null,
      null,
      "10s–100s ×",
      null
     ],
     "problem": "SFT demos taught J/Q/K = 10 and accuracy fell when the values changed: which objective transfers better?"
    },
    {
     "title": "Mass-covering vs mode-seeking",
     "short": "Modes",
     "tag": "TECHNIQUE",
     "body": [
      "A question admits several families of good answers, each a “mode”. Maximum-likelihood SFT tends to be mass-covering: it spreads probability over every mode seen in demonstrations. RL with the common reverse-KL constraint tends to be mode-seeking: it concentrates mass on a few high-reward modes.",
      "Post-training also shapes when a model acts. GPT-family coding models may read more of a repository before editing; Claude-family models may localize from fewer files, implement, then use test feedback. That is a policy in the parameters weighing “read one more file” against “submit and validate”; Experiment 7-9 shows the behavior moves with the model inside an identical harness."
     ],
     "active": [
      "sft",
      "rl"
     ],
     "badges": {
      "sft": "cover modes",
      "rl": "seek modes"
     },
     "problem": "Why do SFT and RL leave differently shaped output distributions, and how does post-training shape when a model acts?"
    },
    {
     "title": "What online feedback adds",
     "short": "Online",
     "tag": "TECHNIQUE",
     "body": [
      "First, RL can evaluate candidates beyond a fixed demo set — SimpleVLA-RL discovered a “push-cut” action absent from human demonstrations. Second, it exploits tasks where verification is easier than generation: math can be checked, code tested, proofs verified (the strength of RLVR, and the opening for reward hacking).",
      "Third, it trains on states the current policy actually visits. Offline imitation suffers covariate shift: in specific settings worst-case error can grow roughly as T² with trajectory length, while online data aggregation can reduce it to about T. SFT studies an existing map; RL uses reward as a compass to explore routes beyond it."
     ],
     "key": "Many systems use SFT for a stable starting point, then add RL once reward and environment are trustworthy.",
     "active": [
      "rl",
      "env",
      "d4"
     ],
     "badges": {
      "env": "push-cut found"
     },
     "problem": "SFT's direct signal comes only from recorded demos: what extra opportunities does online feedback give RL?"
    },
    {
     "title": "Before RL: format and capability support",
     "short": "Preconds",
     "tag": "PITFALL",
     "body": [
      "RL learns from rewards on the model’s own outputs, so two things must hold. Format support: if the task needs JSON or a tool call and the model emits unparseable text, the reward cannot tell success from failure — hence the familiar “SFT first, RL second”. Capability support: sample held-out tasks and measure pass@1 and pass@k.",
      "If pass@1 is low but pass@k climbs with k, the good policy is in the distribution with too little mass — RL has something to amplify. If pass@k stays near zero, a GRPO group with only a 0/1 terminal reward will likely be all zeros, the within-group advantage vanishes, and you just wait ~1/p trials for luck. Then diagnose: missing knowledge → Mid-training; capability not expressible through the interface → SFT; partial progress → partial rewards or a curriculum."
     ],
     "code": "pass@k = 1 - (1 - p)^k\np = 0.05, k = 16  ->  pass@16 ≈ 0.56   # illustrative",
     "key": "RL raises the probability of existing-but-unlikely success; it cannot create knowledge from an all-zero reward. A strong base (DeepSeek-R1-Zero) can skip SFT.",
     "active": [
      "rl",
      "env",
      "d4",
      "e3"
     ],
     "badges": {
      "e3": "parseable?"
     },
     "problem": "RL starts on a model that emits unparseable output or never succeeds, so the reward has nothing to amplify."
    },
    {
     "title": "Recap: the map of the chapter",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "Pre-training (very high cost) teaches language and world knowledge; Mid-training (medium-high) fills domain and foundational gaps with loss on every token; SFT (low, hours to days) installs instruction following and output protocols with loss only on the response; RL (high) learns transferable decision strategies by maximizing expected reward.",
      "Before each transition ask what is missing: the foundation, the protocol, or the policy."
     ],
     "key": "Training = reshaping a probability distribution. The stages differ in what is desired and which signal defines it.",
     "active": [
      "pre",
      "mid",
      "sft",
      "rl",
      "agent",
      "e1",
      "e2",
      "e3",
      "e4"
     ],
     "pst": [
      [
       "No language, facts or reasoning",
       "Pre-training: next-token prediction at scale"
      ],
      [
       "Missing domain, language or capability",
       "Mid-training on target data + retention mix"
      ],
      [
       "Fluent but ignores format and instructions",
       "SFT on (question → answer), loss on answer only"
      ],
      [
       "Full fine-tuning too costly, forgets",
       "LoRA: low-rank patch, 1%–5% of parameters"
      ],
      [
       "Demos memorized, accuracy drops when rules change",
       "RL maximizes expected reward; transfers better"
      ],
      [
       "Need strategies beyond the demo set",
       "Online feedback: verify, explore, on-policy states"
      ],
      [
       "RL on unparseable output or pass@k ≈ 0",
       "Check format and capability support first"
      ]
     ]
    }
   ],
   "pst": true
  },
  {
   "id": "8.2",
   "title": "Classic RL Agents to Modern Agents",
   "subtitle": "Q-learning needed 10,000 games to learn a treasure hunt; a pretrained LLM finished it on the first try.",
   "minutes": 15,
   "level": "Intermediate",
   "pages": "280-289",
   "stats": [
    {
     "icon": "repeat",
     "label": "Q-LEARNING EPISODES",
     "value": "~10,000"
    },
    {
     "icon": "bot",
     "label": "LLM FIRST TRY",
     "value": "18 steps"
    },
    {
     "icon": "route",
     "label": "OPTIMAL PATH",
     "value": "11 steps"
    }
   ],
   "learn": [
    "The agent-environment loop, trajectories, value functions and the five RL elements",
    "MDPs, the Bellman equation and a worked Q-learning update",
    "Why thinking tokens and pretrained priors change sample efficiency",
    "Why the field’s priority order became prior > environment > algorithm"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "agent",
      "label": "RL Agent",
      "sub": "policy π, ε-greedy",
      "icon": "bot",
      "kind": "process",
      "x": 250,
      "y": 140
     },
     {
      "id": "env",
      "label": "Environment",
      "sub": "maze: key/door/guard",
      "icon": "map",
      "kind": "env",
      "x": 750,
      "y": 140
     },
     {
      "id": "traj",
      "label": "Trajectory",
      "sub": "S0,A0,R1,S1,A1…",
      "icon": "history",
      "kind": "data",
      "shape": "doc",
      "x": 500,
      "y": 290,
      "at": 3
     },
     {
      "id": "q",
      "label": "Q-table",
      "sub": "145 states × 7 actions",
      "icon": "database",
      "kind": "memory",
      "shape": "cyl",
      "x": 200,
      "y": 430
     },
     {
      "id": "llm",
      "label": "LLM Agent",
      "sub": "pretrained prior",
      "icon": "brain",
      "kind": "llm",
      "x": 800,
      "y": 430,
      "at": 7
     },
     {
      "id": "prior",
      "label": "Prior > Env",
      "icon": "lightbulb",
      "kind": "neutral",
      "shape": "chip",
      "w": 170,
      "x": 500,
      "y": 470,
      "at": 9
     }
    ],
    "edges": [
     {
      "id": "a",
      "from": "agent",
      "to": "env",
      "label": "action A(t)",
      "bend": -50
     },
     {
      "id": "s",
      "from": "env",
      "to": "agent",
      "label": "state + reward",
      "bend": -50
     },
     {
      "id": "t",
      "from": "env",
      "to": "traj",
      "style": "dashed",
      "at": 3
     },
     {
      "id": "td",
      "from": "traj",
      "to": "q",
      "label": "TD update",
      "at": 6
     },
     {
      "id": "lt",
      "from": "traj",
      "to": "llm",
      "label": "experience",
      "style": "dashed",
      "at": 8
     },
     {
      "id": "pl",
      "from": "prior",
      "to": "llm",
      "at": 9
     }
    ],
    "groups": []
   },
   "steps": [
    {
     "title": "10,000 games to find a treasure",
     "short": "Exp 8-1",
     "tag": "PROBLEM",
     "body": [
      "The treasure hunt has hidden mechanisms, multi-step dependencies (optimal solution: 11 steps) and sparse rewards. First 1,000 episodes: 0% wins, 124 states. First 5,000: still no stable wins, 133 states. Episodes 7,000–8,000: win rate climbs from 34% to 96%. At 10,000: 100% wins, 145 states, the 11-step optimum found.",
      "It all runs in under 10 seconds — but in real agent scenarios every phone call costs money and every wrong action may be irreversible. Prior-free tabular Q-learning needs heavy interaction, does not transfer between environments, and must re-explore every new task."
     ],
     "stats": [
      "10,000",
      null,
      "11 steps"
     ],
     "active": [
      "agent",
      "env",
      "q",
      "a",
      "s"
     ],
     "badges": {
      "q": "145 states"
     }
    },
    {
     "title": "The agent-environment loop",
     "short": "Loop",
     "tag": "TECHNIQUE",
     "body": [
      "Reinforcement learning is learning which actions to take in each situation to maximize cumulative reward. At every step the agent observes the state, chooses an action, and the environment returns a new state and a reward — like chess, where each move is an action and the game’s result is the reward.",
      "The boundary rule is simple: anything the agent cannot arbitrarily change belongs to the environment. In the book’s maze world: R(Defeat Guard) = +50, R(Move) = 0, and the agent explores with ε-greedy (90% best action, 10% random)."
     ],
     "active": [
      "agent",
      "env",
      "a",
      "s"
     ],
     "badges": {
      "env": "R=+50 guard"
     },
     "problem": "What exactly is the agent learning from, game after game, in the treasure hunt?"
    },
    {
     "title": "Trajectories, value and delayed reward",
     "short": "Value",
     "tag": "TECHNIQUE",
     "body": [
      "The interaction yields a trajectory: state → action → reward → new state…; a policy’s quality shows up in its trajectories. A value function answers “from this state, following my policy, how much total reward will I collect?” — the chess master’s intuitive read of a position.",
      "Two features separate RL from supervised and unsupervised learning: trial-and-error search (no teacher provides the right answer) and delayed reward (a good move pays off only at the end). This creates the exploration-exploitation trade-off."
     ],
     "code": "G = R1 + γ·R2 + γ²·R3 + ...   (γ = 0.99)",
     "active": [
      "traj",
      "t"
     ],
     "problem": "Most moves earn no immediate reward: how does an agent judge a move whose payoff arrives many steps later?"
    },
    {
     "title": "Five elements and many agents",
     "short": "Elements",
     "tag": "TECHNIQUE",
     "body": [
      "Every RL system has an action space (discrete or continuous), a policy, a reward signal (immediate, though the goal is long-term), a value function (sixty years of RL research point to value estimation as central), and optionally an environment model (model-based vs model-free).",
      "Compare five agents: a newborn gazelle (continuous muscle actions, balance +), a vacuum robot, a chess grandmaster (win +1, loss −1), a customer-service agent (think/speak/API call; solved +, handling time −) and a code assistant (think/search/edit/execute; tests pass +, bug introduced −). LLM agents compose tokens and tool calls into variable-length action sequences that are difficult to enumerate at once."
     ],
     "active": [
      "agent",
      "env"
     ],
     "problem": "What components must every RL agent have, from a newborn gazelle to a code assistant?"
    },
    {
     "title": "MDP and the Markov property",
     "short": "MDP",
     "tag": "TECHNIQUE",
     "body": [
      "An MDP is the quintuple (S, A, P, R, γ). Its core assumption is the Markov property: the future depends only on the current state, which must contain all decision-relevant history. In chess the state includes not just piece placement but side to move, castling and en passant rights, and fifty-move/repetition information.",
      "Go has 361 finite move positions; Atari exposes a few to a dozen discrete actions; robots use continuous but bounded actions. Small discrete spaces allow tabular methods; continuous spaces need policy gradients and actor-critic."
     ],
     "active": [
      "env",
      "traj"
     ],
     "problem": "What must a state contain for the agent's next decision to be well-defined?"
    },
    {
     "title": "Q-learning and the Bellman equation",
     "short": "Q-learning",
     "tag": "TECHNIQUE",
     "body": [
      "Q-learning stores a value for every state-action pair. The Bellman equation says an action’s true value is the immediate reward plus the best value reachable from the next state. Each step nudges the old estimate toward the observed one-step result — temporal-difference (TD) learning.",
      "Worked example: picking up the red key in the storage room. Q was 0.25, reward +5, best next value 0.63, α = 0.2, γ = 0.99. Q-learning is off-policy: it can learn the optimal policy from exploratory data, given enough coverage."
     ],
     "code": "Q(s,a) ← Q(s,a) + α[r + γ·max Q(s',a') − Q(s,a)]\nQ = 0.25 + 0.2 × [5 + 0.99×0.63 − 0.25]\n  = 0.25 + 0.2 × 5.374 = 1.325",
     "active": [
      "traj",
      "q",
      "td"
     ],
     "badges": {
      "q": "0.25 → 1.325"
     },
     "problem": "How does tabular Q-learning turn one step of experience into a better value estimate?"
    },
    {
     "title": "LLM policies: thinking as an action",
     "short": "LLM policy",
     "tag": "TECHNIQUE",
     "body": [
      "The practical change LLMs bring is that a pretrained language policy represents internal computation as variable-length token sequences, generated by the same policy as external actions. Thinking tokens don’t change the world, but they can improve the final action: the action now includes how long to think and what to think about.",
      "Compositional actions make search spaces explode — learning from scratch is searching a desert blindfolded. But pre-training gives structured paths (“identify conditions → recall formulas → calculate”) a high prior probability. RL then reshapes path probabilities from that starting distribution."
     ],
     "active": [
      "llm"
     ],
     "badges": {
      "llm": "<think>…"
     },
     "problem": "Token and tool-call actions make the search space explode: learning from scratch is searching a desert blindfolded."
    },
    {
     "title": "Experiment 8-2: semantics beat symbols",
     "short": "Exp 8-2",
     "tag": "SOLUTION",
     "body": [
      "In the same treasure hunt, an LLM agent (Kimi K3, with a buffer of up to 50 experiences) finished in 18 steps on its first try: it picked up a rusty sword, deduced “door locked → need key”, anticipated the sword would be too weak and crafted a silver sword at step 8, defeated the guard at step 13, and reached the treasure at step 18.",
      "To Q-learning, “door”, “key” and “sword” are meaningless symbols. Q-learning runs 10,000 games in 10 s; the LLM takes 1–2 minutes per game — but in the real world interaction cost dominates GPU time. When rules change, Q-learning retrains from scratch; the LLM adapts by reasoning."
     ],
     "stats": [
      null,
      "18 steps",
      null
     ],
     "active": [
      "llm",
      "lt",
      "traj"
     ],
     "dim": [
      "q"
     ],
     "badges": {
      "llm": "1st try win"
     },
     "problem": "Can a pretrained LLM solve the same treasure hunt without thousands of games of trial and error?"
    },
    {
     "title": "Prior > environment > algorithm",
     "short": "Priors",
     "tag": "TECHNIQUE",
     "body": [
      "Shunyu Yao’s “The Second Half” traces OpenAI’s path. 2015–2016, algorithm-centric: DQN on Atari, but each new environment trained from scratch. 2016–2018, environment matters: Gym, Universe, Dota 2 — yet web navigation stayed unsolved. 2018–present, awakening of priors: GPT-2/3, WebGPT, ChatGPT.",
      "The key discovery: priors can be acquired in ways unrelated to RL — language pre-training. For decades the order may have been backwards. Kimi K3 illustrates the LLM+RL paradigm; OpenVLA (imitation-trained on ~1M robot demos, i.e. SFT) showcases the LLM-era VLA architecture."
     ],
     "key": "Traditional RL still shines where simulation is cheap and repeatable; where interaction is costly, the LLM’s sample efficiency wins.",
     "active": [
      "prior",
      "pl",
      "llm"
     ],
     "problem": "Better algorithms and richer environments still left web navigation unsolved: what was missing?"
    },
    {
     "title": "Recap: from tables to priors",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "RL = agent, environment, reward, policy, value. Tabular Q-learning learns via Bellman/TD updates but needs thousands of episodes and doesn’t transfer. LLM agents bring semantic state, thinking-as-action and pretrained priors, so a single episode can succeed.",
      "Post-training writes into parameters what external rules cannot fully express."
     ],
     "active": [
      "agent",
      "env",
      "traj",
      "q",
      "llm",
      "prior",
      "a",
      "s",
      "td",
      "lt",
      "pl"
     ],
     "pst": [
      [
       "Q-learning needs 10,000 games, no transfer",
       "Pretrained priors: LLM wins on the first try"
      ],
      [
       "What is the agent learning from?",
       "Agent-environment loop: state, action, reward"
      ],
      [
       "Most steps earn no immediate reward",
       "Trajectories and value functions"
      ],
      [
       "What must every RL system have?",
       "Actions, policy, reward, value, optional env model"
      ],
      [
       "When is a decision well-defined?",
       "MDP and the Markov property"
      ],
      [
       "Turning one step into a better estimate",
       "Bellman equation, TD update"
      ],
      [
       "Compositional actions explode the search",
       "Thinking as action + pretrained path priors"
      ],
      [
       "Algorithms and environments weren't enough",
       "Prior > environment > algorithm"
      ]
     ]
    }
   ],
   "pst": true
  },
  {
   "id": "8.3",
   "title": "Model Pre-training Basics",
   "subtitle": "Post-training optimizes inside the space pre-training built — its ceiling is set here.",
   "minutes": 9,
   "level": "Intermediate",
   "pages": "289-290",
   "stats": [
    {
     "icon": "cpu",
     "label": "MINIMIND",
     "value": "100M params"
    },
    {
     "icon": "timer",
     "label": "TRAIN TIME",
     "value": "~14 h"
    },
    {
     "icon": "zap",
     "label": "TOTAL COST",
     "value": "$34"
    }
   ],
   "learn": [
    "The tokenization → pre-training → post-training pipeline",
    "Next-token prediction as cross-entropy minimization",
    "How QK Norm and Muon tripled convergence on a tiny budget",
    "The VLM recipe: frozen vision encoder + projection layer + LLM"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "text",
      "label": "Raw text",
      "sub": "“I like programming”",
      "icon": "file-text",
      "kind": "data",
      "shape": "doc",
      "x": 110,
      "y": 150,
      "at": 2
     },
     {
      "id": "tok",
      "label": "Tokenizer",
      "sub": "I/like/program/ming",
      "icon": "scissors",
      "kind": "process",
      "x": 310,
      "y": 150,
      "at": 2
     },
     {
      "id": "llm",
      "label": "LLM",
      "sub": "MiniMind 100M",
      "icon": "brain",
      "kind": "llm",
      "x": 510,
      "y": 150
     },
     {
      "id": "dist",
      "label": "P(x_t | x<t)",
      "sub": "distribution",
      "icon": "bar-chart-3",
      "kind": "eval",
      "x": 710,
      "y": 150,
      "at": 3
     },
     {
      "id": "loss",
      "label": "Loss",
      "sub": "−Σ log P",
      "icon": "target",
      "kind": "warn",
      "x": 900,
      "y": 150,
      "w": 120,
      "at": 3
     },
     {
      "id": "img",
      "label": "Image",
      "sub": "224×224",
      "icon": "image",
      "kind": "data",
      "shape": "doc",
      "x": 110,
      "y": 410,
      "at": 5
     },
     {
      "id": "vit",
      "label": "CLIP ViT",
      "sub": "frozen, 196 tokens",
      "icon": "eye",
      "kind": "model",
      "x": 310,
      "y": 410,
      "at": 5
     },
     {
      "id": "proj",
      "label": "Projection",
      "sub": "Linear(768, 512)",
      "icon": "link",
      "kind": "process",
      "x": 510,
      "y": 410,
      "at": 5
     },
     {
      "id": "desc",
      "label": "Description",
      "sub": "“a huge waterfall…”",
      "icon": "message-square",
      "kind": "user",
      "x": 760,
      "y": 410,
      "at": 5
     }
    ],
    "edges": [
     {
      "id": "e1",
      "from": "text",
      "to": "tok",
      "at": 2
     },
     {
      "id": "e2",
      "from": "tok",
      "to": "llm",
      "label": "tokens",
      "at": 2,
      "bend": -70
     },
     {
      "id": "e3",
      "from": "llm",
      "to": "dist",
      "at": 3
     },
     {
      "id": "e4",
      "from": "dist",
      "to": "loss",
      "at": 3
     },
     {
      "id": "e5",
      "from": "loss",
      "to": "llm",
      "label": "update",
      "style": "dashed",
      "bend": 110,
      "at": 3
     },
     {
      "id": "v1",
      "from": "img",
      "to": "vit",
      "at": 5
     },
     {
      "id": "v2",
      "from": "vit",
      "to": "proj",
      "at": 5
     },
     {
      "id": "v3",
      "from": "proj",
      "to": "llm",
      "label": "visual tokens",
      "at": 5
     },
     {
      "id": "v4",
      "from": "llm",
      "to": "desc",
      "at": 5
     }
    ],
    "groups": [
     {
      "id": "g1",
      "label": "VLM (EXPERIMENT 8-4)",
      "x": 30,
      "y": 340,
      "w": 870,
      "h": 150,
      "at": 5
     }
    ]
   },
   "steps": [
    {
     "title": "Post-training hits a ceiling set earlier",
     "short": "Why",
     "tag": "PROBLEM",
     "body": [
      "SFT and RL optimize within the representation space that pre-training established; the knowledge structure laid down in pre-training determines the ceiling of post-training.",
      "This optional section builds intuition with two supplementary experiments: training a small language model from scratch, and extending it with vision."
     ],
     "key": "Post-training cannot exceed the representational ceiling set by pre-training.",
     "active": [
      "llm"
     ]
    },
    {
     "title": "From text to tokens",
     "short": "Tokenize",
     "tag": "TECHNIQUE",
     "body": [
      "Training follows tokenization → pre-training (with Mid-training when needed) → post-training. Tokenization segments text into discrete units — “I like programming” might become “I”, “like”, “program”, “ming” — the smallest units the model processes.",
      "Pre-training then shows the model the beginning of a segment and asks it to predict the next token."
     ],
     "active": [
      "text",
      "tok",
      "llm",
      "e1",
      "e2"
     ],
     "problem": "Before a model can learn anything, raw text must become discrete units it can process."
    },
    {
     "title": "Next-token loss",
     "short": "Loss",
     "tag": "TECHNIQUE",
     "body": [
      "The model outputs a probability distribution for the next token; comparing it with the true token gives the cross-entropy loss, and parameters move to reduce it. Over massive text this simple goal yields language rules → world knowledge → basic reasoning.",
      "After pre-training, output is fluent but unstructured and doesn’t follow instructions. Post-training — SFT on labeled pairs and preference optimization such as DPO — turns it into an assistant."
     ],
     "code": "Loss = −Σ log P(x_t | x_1 … x_{t−1})\n→ minimize cross-entropy",
     "active": [
      "llm",
      "dist",
      "loss",
      "e3",
      "e4",
      "e5"
     ],
     "badges": {
      "dist": "top token 42%"
     },
     "problem": "What single objective turns trillions of tokens into grammar, facts and basic reasoning?"
    },
    {
     "title": "Exp 8-3: an LLM from scratch for $34",
     "short": "Exp 8-3",
     "tag": "SOLUTION",
     "body": [
      "MiniMind, a 100-million-parameter model, is trained end to end on a consumer GPU. Two algorithmic changes — QK Norm and the Muon optimizer — triple convergence speed and noticeably improve generation quality: about 14 hours and $34 in total.",
      "Stage by stage: after pre-training it answers “What is the highest mountain in the world?” but in non-standard format; after SFT, instruction following and formatting improve markedly; preference optimization further cuts factual errors and unnatural phrasing. It still errs on complex problems."
     ],
     "key": "With a fixed small budget, algorithmic improvements offer better value than simply scaling size.",
     "active": [
      "llm",
      "loss"
     ],
     "badges": {
      "llm": "Muon 3× faster"
     },
     "problem": "Training a language model from scratch seems out of reach on one consumer GPU and a small budget."
    },
    {
     "title": "Exp 8-4: training your own VLM",
     "short": "Exp 8-4",
     "tag": "SOLUTION",
     "body": [
      "A VLM must align “what is seen” with “what is said”. A frozen CLIP ViT turns a 224×224 image into 196 visual tokens of dimension 768. A projection layer, Linear(768, 512) with ~400K parameters, is the only part trained from scratch — the translator into MiniMind’s 512-dim space. The LLM generates the description.",
      "Strategy: freeze the LLM and train only the projection during alignment, then unfreeze the LLM for SFT on high-quality image-description pairs — avoiding catastrophic forgetting. Adding an action output to the same architecture gives the VLA models of Chapter 6."
     ],
     "active": [
      "img",
      "vit",
      "proj",
      "llm",
      "desc",
      "v1",
      "v2",
      "v3",
      "v4"
     ],
     "badges": {
      "vit": "frozen",
      "proj": "trained"
     },
     "dim": [
      "text",
      "tok",
      "dist",
      "loss"
     ],
     "problem": "A text-only LLM cannot see images: how do we add vision without wrecking what it already learned?"
    },
    {
     "title": "Recap: what pre-training gives",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "Under a limited budget, algorithmic and architectural improvements often beat raw scale. The projection layer is efficient and scalable but its limited expressiveness can bottleneck deep cross-modal understanding.",
      "Pre-training supplies descriptive knowledge and language modeling — not instruction following or task-oriented behavior. And SFT/RL cannot bypass a language or domain that pre-training never covered: that gap is Mid-training’s job."
     ],
     "active": [
      "text",
      "tok",
      "llm",
      "dist",
      "loss",
      "img",
      "vit",
      "proj",
      "desc"
     ],
     "pst": [
      [
       "Post-training can't exceed its base",
       "Understand what pre-training lays down"
      ],
      [
       "Raw text isn't something a model can process",
       "Tokenization into discrete units"
      ],
      [
       "How does plain text become knowledge?",
       "Next-token prediction, cross-entropy loss"
      ],
      [
       "Pre-trained output ignores instructions",
       "SFT, then preference optimization (DPO)"
      ],
      [
       "Training from scratch on a tiny budget",
       "QK Norm + Muon: 3× faster, about $34"
      ],
      [
       "Adding vision without forgetting",
       "Frozen ViT + trained projection, then SFT"
      ]
     ]
    }
   ],
   "pst": true
  },
  {
   "id": "8.4",
   "title": "Mid-training: Filling the Gaps",
   "subtitle": "When pass@k stays near zero because knowledge is missing, demos and rewards can’t supply it — repair the foundation first.",
   "minutes": 12,
   "level": "Advanced",
   "pages": "291-292",
   "stats": [
    {
     "icon": "split",
     "label": "GAP TYPES",
     "value": "2"
    },
    {
     "icon": "recycle",
     "label": "REPLAY FORMS",
     "value": "2"
    },
    {
     "icon": "globe",
     "label": "KOREAN MIX",
     "value": "80/20"
    }
   ],
   "learn": [
    "The two gaps Mid-training repairs: knowledge and foundational capability",
    "Why SFT is a poor vehicle for injecting large bodies of knowledge",
    "A five-step recipe for building Mid-training data with replay and gates",
    "How continued pre-training taught Mistral 7B Korean — and cost English"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "fail",
      "label": "Failure slices",
      "sub": "low pass@k",
      "icon": "filter",
      "kind": "eval",
      "x": 110,
      "y": 140,
      "at": 4
     },
     {
      "id": "corpus",
      "label": "Target corpus",
      "sub": "docs, repos, CoT",
      "icon": "folder",
      "kind": "data",
      "shape": "cyl",
      "x": 320,
      "y": 140,
      "at": 4
     },
     {
      "id": "replay",
      "label": "Replay data",
      "sub": "general + lifted",
      "icon": "recycle",
      "kind": "memory",
      "shape": "cyl",
      "x": 320,
      "y": 420,
      "at": 5
     },
     {
      "id": "mix",
      "label": "Capability mix",
      "sub": "long text, CoT, agent",
      "icon": "sliders-horizontal",
      "kind": "process",
      "x": 530,
      "y": 280,
      "at": 5
     },
     {
      "id": "model",
      "label": "Base model",
      "sub": "loss on every token",
      "icon": "brain",
      "kind": "llm",
      "x": 740,
      "y": 280
     },
     {
      "id": "gates",
      "label": "Gates",
      "sub": "pass@k, retention",
      "icon": "list-checks",
      "kind": "eval",
      "x": 700,
      "y": 460,
      "at": 6
     },
     {
      "id": "rag",
      "label": "RAG for facts",
      "icon": "search",
      "kind": "context",
      "shape": "chip",
      "w": 170,
      "x": 860,
      "y": 110,
      "at": 7
     },
     {
      "id": "next",
      "label": "→ SFT → RL",
      "icon": "route",
      "kind": "neutral",
      "shape": "chip",
      "x": 890,
      "y": 460,
      "at": 2
     }
    ],
    "edges": [
     {
      "id": "e1",
      "from": "fail",
      "to": "corpus",
      "label": "what's missing",
      "at": 4,
      "bend": -70
     },
     {
      "id": "e2",
      "from": "corpus",
      "to": "mix",
      "at": 5
     },
     {
      "id": "e3",
      "from": "replay",
      "to": "mix",
      "at": 5
     },
     {
      "id": "e4",
      "from": "mix",
      "to": "model",
      "at": 5
     },
     {
      "id": "e5",
      "from": "model",
      "to": "gates",
      "at": 6
     },
     {
      "id": "e6",
      "from": "gates",
      "to": "next",
      "at": 7
     },
     {
      "id": "e7",
      "from": "rag",
      "to": "model",
      "style": "dashed",
      "at": 7
     }
    ],
    "groups": []
   },
   "steps": [
    {
     "title": "When the model can't even understand",
     "short": "Gaps",
     "tag": "PROBLEM",
     "body": [
      "Knowledge gaps: general pre-training did not cover a target language, finance, medicine, law, internal enterprise documents or a class of codebases, so the model cannot even understand the concepts and terminology.",
      "Foundational capability gaps: the task needs long-context, coding, mathematical-derivation or multimodal representations the base model has not formed. The problem is not merely the response format — even after many samples the model almost never reaches a correct solution."
     ],
     "active": [
      "model"
     ],
     "badges": {
      "model": "pass@k ≈ 0"
     }
    },
    {
     "title": "Why not inject knowledge with SFT",
     "short": "Not SFT",
     "tag": "PITFALL",
     "body": [
      "SFT can memorize a few facts, but a small QA set covers only a few phrasings: it trains how to access and express knowledge, not how to carry a large interconnected body of it. Conversely, lowering loss on domain text does not guarantee the model retrieves it when asked — research shows the order and organization of continued pre-training and instruction tuning matter.",
      "The robust recipe: Mid-training absorbs knowledge and capabilities → small-scale SFT establishes access and output protocols → RL is added if needed once success is nonzero."
     ],
     "key": "Mid-training for absorbing, SFT for accessing, RL for optimizing.",
     "active": [
      "model",
      "next"
     ],
     "problem": "The obvious fix, writing QA pairs and running SFT, covers only a few phrasings of the missing knowledge."
    },
    {
     "title": "What Mid-training is",
     "short": "Definition",
     "tag": "TECHNIQUE",
     "body": [
      "Mid-training takes an existing base model and continues language-model training on a target data distribution, usually keeping the next-token objective and computing loss over every token in a document, code sample or derivation. “Mid” describes its place in the pipeline; its data format and loss are those of pre-training.",
      "Classic DAPT/TAPT research (“Don’t Stop Pretraining”) showed a second pre-training stage on domain or task-related unlabeled text keeps improving downstream performance."
     ],
     "active": [
      "model"
     ],
     "problem": "We need a way to absorb a large, interconnected body of domain text into the weights."
    },
    {
     "title": "Data steps 1-2: diagnose, then build",
     "short": "Build",
     "tag": "SOLUTION",
     "body": [
      "1. Infer data needs from the failure distribution: slice evaluations by topic, language, document type, code pattern and context length; add data only for genuine knowledge/capability gaps — don’t misdiagnose output-format errors as missing knowledge.",
      "2. Build high-density target corpora: raw documents for terminology and facts, repositories for structure and dependencies, textbook-style derivations and cross-document samples to make implicit relations explicit. Deduplicate, filter for quality, and check for evaluation-set contamination."
     ],
     "active": [
      "fail",
      "corpus",
      "e1"
     ],
     "problem": "Adding data blindly wastes compute and can misdiagnose output-format errors as missing knowledge."
    },
    {
     "title": "Data steps 3-4: mix and replay",
     "short": "Mix",
     "tag": "SOLUTION",
     "body": [
      "3. Mix by capability: natural long text (books, long docs, code repos); chain-of-thought data for atomic long-text skills (retrieval, multi-hop reasoning, instruction following, aggregation); and agent trajectories for planning, tool use, long-range state tracking and error recovery — distilled from a stronger open model or existing datasets.",
      "4. Use two forms of replay at every stage: original short and general data (ideally from the base model’s pre-training set, or an open corpus such as FineWeb-2), and “old tasks lifted to the new length” — short tasks re-embedded in a long context with distractors at different positions."
     ],
     "active": [
      "corpus",
      "replay",
      "mix",
      "model",
      "e2",
      "e3",
      "e4"
     ],
     "badges": {
      "replay": "anti-forgetting"
     },
     "problem": "Narrow target data alone can erode general and short-context skills, and may miss the long-text and agent capabilities the task needs."
    },
    {
     "title": "Step 5: multidimensional gates",
     "short": "Gates",
     "tag": "SOLUTION",
     "body": [
      "Beyond training loss, track pass@1/pass@k on held-out domain tasks, general capabilities, prior instruction following and the target task. Domain up but retention down → mixture or learning rate too aggressive. Loss down but pass@k flat → the data may not cover the capability, or downstream SFT is missing.",
      "Verify with LongBench v2, IFEval and Chapter 7’s agent benchmarks across context lengths: position and retrieval (needles), relations and reasoning, aggregation and statistics, instruction following, long-chain thinking, and agent primitives."
     ],
     "active": [
      "model",
      "gates",
      "e5"
     ],
     "badges": {
      "gates": "capability × length"
     },
     "problem": "Falling training loss doesn't prove the gap is fixed or that general capabilities survived."
    },
    {
     "title": "Exp 8-5: teaching Mistral Korean",
     "short": "Exp 8-5",
     "tag": "EXAMPLE",
     "body": [
      "Mistral 7B v0.3 — mostly English, with almost no Korean — is continued-pretrained on Korean Wikipedia with roughly 80% Korean and 20% English (an experimental choice, not a universal default), then given Korean instruction SFT for conversation. Mid-training supplies the language; SFT teaches how to take instructions in it.",
      "Blind ratings improved for Korean while English declined: catastrophic forgetting. If facts change often or need citations, RAG still beats writing them into weights; full-parameter Mid-training is costly, so validate the mixture in a small pilot first."
     ],
     "active": [
      "rag",
      "e7",
      "next",
      "e6"
     ],
     "badges": {
      "model": "KO ↑ EN ↓"
     },
     "problem": "Can continued pre-training teach a mostly-English 7B model a language it barely knows, and at what cost?"
    },
    {
     "title": "Recap: repair the foundation",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "Mid-training = pre-training’s objective on a narrowed, target distribution plus retention data. Diagnose from failures, build dense corpora, mix by capability, replay at every stage, and gate on many metrics — then hand off to SFT for protocols."
     ],
     "active": [
      "fail",
      "corpus",
      "replay",
      "mix",
      "model",
      "gates",
      "next",
      "e1",
      "e2",
      "e3",
      "e4",
      "e5",
      "e6"
     ],
     "pst": [
      [
       "Knowledge or capability gap, pass@k ≈ 0",
       "Mid-training before SFT or RL"
      ],
      [
       "QA SFT covers only a few phrasings",
       "Mid-training absorbs; SFT only adds access"
      ],
      [
       "Large domain corpus to absorb",
       "Next-token loss over whole target documents"
      ],
      [
       "Blind data adds, misdiagnosed failures",
       "Slice failures, build dense clean corpora"
      ],
      [
       "Narrow data causes forgetting",
       "Mix by capability; replay at every stage"
      ],
      [
       "Loss down doesn't mean fixed",
       "Gate on pass@k, retention, capability × length"
      ],
      [
       "Facts change often or need citations",
       "Keep them in RAG, not the weights"
      ]
     ]
    }
   ],
   "pst": true
  },
  {
   "id": "8.5",
   "title": "SFT: Solidifying Protocols",
   "subtitle": "SFT’s core value isn’t new facts — it writes mappings, formats and styles into the weights.",
   "minutes": 14,
   "level": "Intermediate",
   "pages": "293-296",
   "stats": [
    {
     "icon": "database",
     "label": "TYPICAL DATA",
     "value": "1K–tens of K"
    },
    {
     "icon": "zap",
     "label": "DISTILL SPEEDUP",
     "value": "20-30x"
    },
    {
     "icon": "trending-up",
     "label": "COT RECOVERY",
     "value": "70-80%"
    }
   ],
   "learn": [
    "The three routes for SFT data and the standard construction pipeline",
    "How voice and multilingual SFT solidify style and thinking templates",
    "Prompt distillation vs CoT distillation, and rejection sampling fine-tuning (RFT)",
    "Why 10K clean samples beat 100K dirty ones"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "human",
      "label": "Human experts",
      "sub": "seed data",
      "icon": "user",
      "kind": "user",
      "x": 110,
      "y": 120,
      "at": 3
     },
     {
      "id": "teacher",
      "label": "Teacher model",
      "sub": "synthetic pairs",
      "icon": "sparkles",
      "kind": "model",
      "x": 110,
      "y": 280,
      "at": 3
     },
     {
      "id": "rs",
      "label": "Rejection\nsampling",
      "sub": "verifier keeps correct",
      "icon": "filter",
      "kind": "eval",
      "x": 110,
      "y": 440,
      "at": 3
     },
     {
      "id": "pairs",
      "label": "(x, y) pairs",
      "sub": "clean, diverse",
      "icon": "file-text",
      "kind": "data",
      "shape": "doc",
      "x": 340,
      "y": 280,
      "at": 3
     },
     {
      "id": "train",
      "label": "SFT training",
      "sub": "−Σ log P(y|x)",
      "icon": "settings",
      "kind": "process",
      "x": 570,
      "y": 280
     },
     {
      "id": "voice",
      "label": "Voice SFT",
      "sub": "style protocol",
      "icon": "volume-2",
      "kind": "tool",
      "x": 830,
      "y": 120,
      "at": 5
     },
     {
      "id": "multi",
      "label": "Multilingual",
      "sub": "thinking template",
      "icon": "globe",
      "kind": "tool",
      "x": 830,
      "y": 280,
      "at": 6
     },
     {
      "id": "dist",
      "label": "Distillation",
      "sub": "teacher mapping",
      "icon": "merge",
      "kind": "tool",
      "x": 830,
      "y": 440,
      "at": 7
     }
    ],
    "edges": [
     {
      "id": "h",
      "from": "human",
      "to": "pairs",
      "at": 3
     },
     {
      "id": "t",
      "from": "teacher",
      "to": "pairs",
      "at": 3
     },
     {
      "id": "r",
      "from": "rs",
      "to": "pairs",
      "at": 3
     },
     {
      "id": "p",
      "from": "pairs",
      "to": "train",
      "at": 4
     },
     {
      "id": "o1",
      "from": "train",
      "to": "voice",
      "at": 5
     },
     {
      "id": "o2",
      "from": "train",
      "to": "multi",
      "at": 6
     },
     {
      "id": "o3",
      "from": "train",
      "to": "dist",
      "at": 7
     }
    ],
    "groups": [
     {
      "id": "g1",
      "label": "DATA ROUTES",
      "x": 30,
      "y": 65,
      "w": 160,
      "h": 440,
      "at": 3
     },
     {
      "id": "g2",
      "label": "PROTOCOLS SOLIDIFIED",
      "x": 745,
      "y": 65,
      "w": 170,
      "h": 440,
      "at": 5
     }
    ]
   },
   "steps": [
    {
     "title": "Behavior that lives only in the prompt",
     "short": "Problem",
     "tag": "PROBLEM",
     "body": [
      "Without training, every format, style and procedure a model must follow has to be restated in the prompt on every call. Complex tasks often need system prompts of thousands to tens of thousands of tokens, and reasoning models add thinking tokens, raising latency and cost on every call.",
      "Some habits come from the training data itself: most thinking models reason in English whatever the question language, because high-quality thinking demonstrations are mostly English. The question is how to write these protocols into the weights, and where the demonstration data comes from."
     ],
     "active": [
      "train"
     ],
     "badges": {
      "train": "long prompts"
     }
    },
    {
     "title": "SFT’s real value: protocols",
     "short": "Protocols",
     "tag": "TECHNIQUE",
     "body": [
      "SFT’s core value is not injecting knowledge but solidifying protocols: writing mappings, interaction formats and style norms into parameters so the model complies at inference time without lengthy prompts. A few thousand to tens of thousands of high-quality examples establish conversation and instruction following.",
      "The pipeline evaluation shows the trade: format compliance ✓, instruction understanding ✓, style consistency ✓ — out-of-distribution generalization ✗. Where diverse strategies or distribution shift matter, SFT may favor reproducing demonstrated patterns."
     ],
     "active": [
      "train"
     ],
     "badges": {
      "train": "hours to converge"
     },
     "problem": "Format, style and procedure must be restated in long prompts on every call instead of living in the model."
    },
    {
     "title": "Three routes to SFT data",
     "short": "Routes",
     "tag": "TECHNIQUE",
     "body": [
      "Human expert demonstrations: the highest quality ceiling, but expensive and slow — best as seed data that defines format and style. Teacher-model generation: a strong model mass-produces input-output pairs, which are filtered and distilled into the student (Exps 8-8, 8-9).",
      "Rejection sampling: the model samples several candidates for the same problem, a verifier keeps the correct ones, and it trains on those (Exp 8-9). The three are often combined."
     ],
     "active": [
      "human",
      "teacher",
      "rs",
      "h",
      "t",
      "r"
     ],
     "problem": "Where do the (input, ideal output) pairs for SFT come from at usable quality and cost?"
    },
    {
     "title": "Construction: clean beats big",
     "short": "Pipeline",
     "tag": "SOLUTION",
     "body": [
      "Whatever the route: define the task distribution and output schema → generate candidates in bulk → filter with rule-based validation, format checks and human spot checks → deduplicate, balance the mixture, ensure diversity.",
      "No need to chase volume: rather than piling up a hundred thousand dirty samples, refine ten thousand clean ones — every bit of noise is something SFT may faithfully write into the parameters."
     ],
     "key": "SFT is a faithful copier: it learns your data’s noise as diligently as its signal.",
     "active": [
      "pairs",
      "train",
      "p"
     ],
     "problem": "SFT may faithfully copy whatever the data contains, so noisy samples can get written into the weights."
    },
    {
     "title": "Exp 8-6: voice SFT",
     "short": "Voice",
     "tag": "EXAMPLE",
     "body": [
      "Orpheus compresses waveforms into token sequences; concatenating reference audio from one speaker teaches it to “speak in this person’s voice” with cross-sentence timbre consistency. Sesame abstracts paralinguistics like laughter and sighs into special tokens such as <laugh> and <sigh>.",
      "SFT solidifies style-control protocols, not facts. Failure modes: too few speakers so everyone sounds the same, and token overfitting that yields “mechanical laughter”. Diversity and annotation quality are the key."
     ],
     "active": [
      "train",
      "voice",
      "o1"
     ],
     "badges": {
      "voice": "<laugh>"
     },
     "problem": "How do we make a speech model keep one speaker's timbre and produce laughter or sighs on cue?"
    },
    {
     "title": "Exp 8-7: think in any language",
     "short": "Multilingual",
     "tag": "EXAMPLE",
     "body": [
      "Most thinking models reason in English whatever the question language, because high-quality thinking demonstrations are mostly English. SFT on gpt-oss-20b adds “reasoning language: German” (etc.) to the system instruction and trains on English, Spanish, French… reasoning examples.",
      "The training data contains no Chinese at all, yet setting the reasoning language to Chinese yields full Chinese chains of thought. This is not SFT generalizing by itself: multilingual pre-training built a shared cross-lingual space, and SFT merely activates it."
     ],
     "active": [
      "train",
      "multi",
      "o2"
     ],
     "badges": {
      "multi": "zero-shot 中文"
     },
     "problem": "Thinking models reason in English whatever the question language: can SFT change the thinking language?"
    },
    {
     "title": "Exp 8-8: prompt distillation",
     "short": "Prompt dist",
     "tag": "SOLUTION",
     "body": [
      "Complex tasks often need system prompts of thousands to tens of thousands of tokens, plus thinking tokens. Prompt distillation compresses a “long prompt + thinking teacher” into a “short/no prompt + non-thinking student”: training data keeps only the user input and the teacher’s final conclusion.",
      "Two dimensions combine in production: large → small, and thinking → non-thinking (20–30× faster responses). The student inherits the teacher’s boundaries — long-tail errors get hard-coded, and tool-backed robustness is lost. Use it when the product is stable; keep editable prompts while exploring."
     ],
     "active": [
      "teacher",
      "dist",
      "o3",
      "t"
     ],
     "stats": [
      null,
      "20-30x",
      null
     ],
     "badges": {
      "dist": "no prompt needed"
     },
     "problem": "Long system prompts plus thinking tokens make every production call slow and expensive."
    },
    {
     "title": "Exp 8-9: CoT distillation and RFT",
     "short": "CoT dist",
     "tag": "SOLUTION",
     "body": [
      "CoT distillation transfers the teacher’s full thinking trajectory; a student of the same size can recover 70–80% of the teacher’s capability (cf. DeepSeek-R1’s distilled Qwen/Llama models). Step 1: collect “thinking + answer” trajectories and drop wrong ones with a rule verifier — rejection sampling; SFT on that is RFT. Step 2: SFT on “problem → <think>…</think> + answer”. Step 3: compare student before/after vs teacher.",
      "Closed models often hide raw CoT (“thinking wall”), so the book uses open teachers like DeepSeek V4, Kimi K3, GLM 5.2. Coding agents (Codex, Claude Code) refused to write the distillation code; Kimi K3 did it. For models ≤200B, an open-source SOTA teacher is entirely sufficient."
     ],
     "code": "trajs = [teacher(q) for q in tasks for _ in range(n)]\nkeep  = [t for t in trajs if verify(t.answer)]  # RFT\nsft(student, keep)",
     "active": [
      "rs",
      "teacher",
      "pairs",
      "train",
      "dist",
      "r",
      "t",
      "p",
      "o3"
     ],
     "stats": [
      null,
      null,
      "70-80%"
     ],
     "problem": "How can a student model recover a teacher's reasoning while learning only from correct trajectories?"
    },
    {
     "title": "Recap: stable mappings into weights",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "Voice SFT solidifies style control, multilingual SFT a thinking-organization template, distillation SFT a direct input-to-output mapping. Distillation inherits the teacher’s systematic errors and verbose habits.",
      "The clearer the objective, the cleaner the format and the more stable the evaluation, the more sample-efficiently SFT improves performance."
     ],
     "active": [
      "human",
      "teacher",
      "rs",
      "pairs",
      "train",
      "voice",
      "multi",
      "dist",
      "h",
      "t",
      "r",
      "p",
      "o1",
      "o2",
      "o3"
     ],
     "pst": [
      [
       "Protocols restated in long prompts",
       "SFT writes mappings, formats, style into weights"
      ],
      [
       "Where does SFT data come from?",
       "Human seeds, teacher generation, rejection sampling"
      ],
      [
       "SFT copies data noise faithfully",
       "Filter, dedupe, balance: 10K clean > 100K dirty"
      ],
      [
       "Consistent voice and paralinguistics",
       "Voice SFT with reference audio, special tokens"
      ],
      [
       "Models think only in English",
       "Reasoning-language SFT activates shared space"
      ],
      [
       "Long prompts make calls slow and costly",
       "Prompt distillation into a short-prompt student"
      ],
      [
       "Small model lacks teacher's reasoning",
       "CoT distillation + RFT on verified trajectories"
      ]
     ]
    }
   ],
   "pst": true
  },
  {
   "id": "8.6",
   "title": "SFT Data Synthesis",
   "subtitle": "Real projects rarely hand-write enough demos — seed with humans, scale with a teacher, guard with verifiers.",
   "minutes": 9,
   "level": "Intermediate",
   "pages": "296-297",
   "stats": [
    {
     "icon": "workflow",
     "label": "PIPELINE STAGES",
     "value": "6"
    },
    {
     "icon": "check",
     "label": "VERIFICATIONS",
     "value": "2"
    },
    {
     "icon": "shield",
     "label": "EVAL OVERLAP",
     "value": "0"
    }
   ],
   "learn": [
    "How to turn production data into task blueprints without leaking customer data",
    "The difference between task verification and trajectory verification",
    "How SFT and RL use the same infrastructure differently",
    "What to do with failed trajectories"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "prod",
      "label": "Production\ndata",
      "sub": "logs, bad cases",
      "icon": "server",
      "kind": "data",
      "shape": "cyl",
      "x": 120,
      "y": 150,
      "at": 2
     },
     {
      "id": "blue",
      "label": "Task blueprint",
      "sub": "intent, tools, rules",
      "icon": "scroll-text",
      "kind": "process",
      "x": 340,
      "y": 150,
      "at": 2
     },
     {
      "id": "synth",
      "label": "Synthetic task",
      "sub": "fictional people/orders",
      "icon": "sparkles",
      "kind": "process",
      "x": 560,
      "y": 150,
      "at": 3
     },
     {
      "id": "cands",
      "label": "Candidates",
      "sub": "N trajectories",
      "icon": "git-branch",
      "kind": "model",
      "x": 780,
      "y": 150,
      "at": 3
     },
     {
      "id": "verify",
      "label": "Verifiers",
      "sub": "task + trajectory",
      "icon": "check",
      "kind": "eval",
      "x": 780,
      "y": 400,
      "at": 3
     },
     {
      "id": "sft",
      "label": "SFT data",
      "sub": "passed only",
      "icon": "file-text",
      "kind": "data",
      "shape": "doc",
      "x": 520,
      "y": 400
     },
     {
      "id": "pref",
      "label": "Preference\npairs",
      "sub": "failures → DPO",
      "icon": "scale",
      "kind": "warn",
      "x": 260,
      "y": 400,
      "at": 4
     }
    ],
    "edges": [
     {
      "id": "e1",
      "from": "prod",
      "to": "blue",
      "label": "strip PII",
      "at": 2
     },
     {
      "id": "e2",
      "from": "blue",
      "to": "synth",
      "at": 3
     },
     {
      "id": "e3",
      "from": "synth",
      "to": "cands",
      "at": 3
     },
     {
      "id": "e4",
      "from": "cands",
      "to": "verify",
      "at": 3
     },
     {
      "id": "e5",
      "from": "verify",
      "to": "sft",
      "label": "pass",
      "at": 4
     },
     {
      "id": "e6",
      "from": "verify",
      "to": "pref",
      "label": "fail",
      "style": "dashed",
      "at": 4,
      "bend": 110
     }
    ],
    "groups": []
   },
   "steps": [
    {
     "title": "Rarely enough hand-written demos",
     "short": "Data first",
     "tag": "PROBLEM",
     "body": [
      "Real projects rarely hand-write enough demonstrations. They combine a small human seed set, teacher-model generation and verifier filtering: humans define format and boundaries, the teacher scales them up, and rule-based checks or human spot checks hold the quality line.",
      "When the model bootstraps itself, sample several candidates per problem and keep only verified trajectories — rejection sampling fine-tuning (RFT)."
     ],
     "active": [
      "sft"
     ]
    },
    {
     "title": "Blueprints, not log replay",
     "short": "Blueprint",
     "tag": "SOLUTION",
     "body": [
      "Synthetic data shouldn’t replay production logs but distill a usable task structure from them: user intent, initial state, available tools, business constraints, common failure modes and success conditions.",
      "Strip identifying information, regenerate fictional people, orders, files and states per task type, and place them in a resettable, isolated environment. The genuine difficulty survives, while the model can’t memorize customer data or internal credentials."
     ],
     "active": [
      "prod",
      "blue",
      "e1"
     ],
     "badges": {
      "e1": "no PII"
     },
     "problem": "Replaying production logs would leak customer data and credentials into the training set."
    },
    {
     "title": "Two kinds of verification",
     "short": "Verify",
     "tag": "TECHNIQUE",
     "body": [
      "Pipeline: production data → task blueprint → synthetic task → multiple candidate trajectories → task verification and trajectory verification → SFT data. Task verification asks: is the problem solvable, is the difficulty right, is the reference result correct? Trajectory verification checks final state, tool calls and business constraints.",
      "Anything expressible as unit tests, database assertions or state diffs uses deterministic code first; open-ended qualities like communication are then scored by a model evaluator calibrated with human sampling. Skill graphs, executable environments and independent verifiers widen coverage."
     ],
     "active": [
      "synth",
      "cands",
      "verify",
      "e2",
      "e3",
      "e4"
     ],
     "badges": {
      "verify": "code first"
     },
     "problem": "Synthetic tasks and teacher trajectories can be unsolvable, mislabeled or quietly wrong."
    },
    {
     "title": "Same infrastructure, SFT vs RL",
     "short": "SFT vs RL",
     "tag": "TECHNIQUE",
     "body": [
      "The task and verification infrastructure can later become an RL environment, used differently: SFT keeps only successful verified trajectories to learn stable formats, procedures and basic actions; RL has the current policy roll out again and explores beyond demos via environment rewards.",
      "Failed trajectories must not be fed in as correct demonstrations. Use them to build preference pairs, reveal coverage gaps, or add them after a diagnosis and fix are appended."
     ],
     "key": "Failure data is valuable — as a rejected sample or a diagnosis, never as a positive demo.",
     "active": [
      "verify",
      "sft",
      "pref",
      "e5",
      "e6"
     ],
     "problem": "Verification rejects many trajectories: how do SFT and RL each use the pipeline, and where do failures go?"
    },
    {
     "title": "Coverage, isolation and bad cases",
     "short": "Isolation",
     "tag": "PITFALL",
     "body": [
      "What matters is coverage, diversity and accuracy, not volume. Deduplicate; split by task template, customer or time period; draw the evaluation set from non-overlapping task types; never leak reference solutions, hidden tests or verifier feedback to the model.",
      "Chapter 7’s bad cases become data here. For “premature completion”, cut the trajectory where it’s about to declare done: the premature claim is rejected, “run the tests, check each acceptance condition, then conclude” is chosen — DPO data, stored with failure reason and verifier (build_preference_data.py, Exp 8-17). The curly-quote and special-string cases are two further supervision targets."
     ],
     "active": [
      "pref",
      "prod"
     ],
     "badges": {
      "pref": "chosen vs rejected"
     },
     "problem": "A large synthetic set can still lack coverage, or leak evaluation answers into training."
    },
    {
     "title": "Recap: synthesis pipeline",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "Blueprint the task, regenerate fictional instances, sample many candidates, verify both task and trajectory, keep passes for SFT, turn failures into preference pairs, and keep evaluation strictly isolated."
     ],
     "active": [
      "prod",
      "blue",
      "synth",
      "cands",
      "verify",
      "sft",
      "pref",
      "e1",
      "e2",
      "e3",
      "e4",
      "e5",
      "e6"
     ],
     "pst": [
      [
       "Too few hand-written demonstrations",
       "Human seed + teacher scale-up + verifier filter"
      ],
      [
       "Production logs leak customer data",
       "Task blueprints with regenerated fictional data"
      ],
      [
       "Synthetic tasks or trajectories are wrong",
       "Task verification + trajectory verification"
      ],
      [
       "Open-ended qualities resist code checks",
       "Code first, then calibrated model evaluator"
      ],
      [
       "What to do with failed trajectories",
       "Preference pairs or diagnoses, never positives"
      ],
      [
       "Volume without coverage, eval leakage",
       "Dedupe, split by template, isolate eval set"
      ]
     ]
    }
   ],
   "pst": true
  },
  {
   "id": "8.7",
   "title": "Choosing Mid-training, SFT or RL",
   "subtitle": "Is the missing piece the foundation, the protocol, or the policy? Don’t treat every failure as a need for RL.",
   "minutes": 11,
   "level": "Intermediate",
   "pages": "297-299",
   "stats": [
    {
     "icon": "split",
     "label": "DECISION STEPS",
     "value": "4"
    },
    {
     "icon": "gauge",
     "label": "KEY METRIC",
     "value": "pass@k"
    },
    {
     "icon": "x",
     "label": "TRAIN IF PROMPT WORKS",
     "value": "No"
    }
   ],
   "learn": [
    "A four-step decision order for whether and how to train",
    "Which observed behavior maps to Mid-training, SFT or RL",
    "The gate conditions for moving to the next stage",
    "Why “Mid-training → SFT → RL” is not a ritual"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "fail",
      "label": "Model failure",
      "sub": "observed behavior",
      "icon": "triangle-alert",
      "kind": "warn",
      "x": 110,
      "y": 280
     },
     {
      "id": "nonw",
      "label": "Weight-free?",
      "sub": "prompt, tools, RAG",
      "icon": "wrench",
      "kind": "context",
      "x": 320,
      "y": 280,
      "at": 3
     },
     {
      "id": "notrain",
      "label": "Don’t train",
      "icon": "check",
      "kind": "neutral",
      "shape": "chip",
      "x": 320,
      "y": 450,
      "at": 3
     },
     {
      "id": "measure",
      "label": "Measure",
      "sub": "pass@1, pass@k, parse",
      "icon": "gauge",
      "kind": "eval",
      "x": 540,
      "y": 280,
      "at": 4
     },
     {
      "id": "mid",
      "label": "Mid-training",
      "sub": "foundation gap",
      "icon": "graduation-cap",
      "kind": "process",
      "x": 800,
      "y": 110,
      "at": 5
     },
     {
      "id": "sft",
      "label": "SFT",
      "sub": "protocol gap",
      "icon": "list-checks",
      "kind": "process",
      "x": 800,
      "y": 280,
      "at": 6
     },
     {
      "id": "rl",
      "label": "RL",
      "sub": "policy gap",
      "icon": "trophy",
      "kind": "eval",
      "x": 800,
      "y": 450,
      "at": 7
     }
    ],
    "edges": [
     {
      "id": "e1",
      "from": "fail",
      "to": "nonw",
      "at": 3
     },
     {
      "id": "e0",
      "from": "nonw",
      "to": "notrain",
      "label": "solved",
      "at": 3
     },
     {
      "id": "e2",
      "from": "nonw",
      "to": "measure",
      "label": "still failing",
      "at": 4,
      "bend": -70
     },
     {
      "id": "em",
      "from": "measure",
      "to": "mid",
      "label": "pass@k ≈ 0",
      "at": 5
     },
     {
      "id": "es",
      "from": "measure",
      "to": "sft",
      "label": "format unstable",
      "at": 6,
      "bend": -70
     },
     {
      "id": "er",
      "from": "measure",
      "to": "rl",
      "label": "success > 0",
      "at": 7
     },
     {
      "id": "ms",
      "from": "mid",
      "to": "sft",
      "style": "dashed",
      "at": 8
     },
     {
      "id": "sr",
      "from": "sft",
      "to": "rl",
      "style": "dashed",
      "at": 8
     }
    ],
    "groups": []
   },
   "steps": [
    {
     "title": "The model fails, so train it with RL?",
     "short": "Problem",
     "tag": "PROBLEM",
     "body": [
      "When an Agent's model keeps failing, the reflex is to reach for training, and often straight for RL. But if the output is unstructured, the JSON cannot be parsed, the reward function returns NaN and the gradients are all zero. If every rollout fails, PPO/GRPO usually only burns sampling budget.",
      "Some failures need no training at all: prompts, tools, code constraints or context management fix them. The real problem is deciding whether the missing piece is the foundation, the protocol, or the policy, before spending anything."
     ],
     "key": "Don't treat every failure as a need for RL.",
     "active": [
      "fail"
     ],
     "badges": {
      "fail": "train? which way?"
     }
    },
    {
     "title": "Diagnose before you train",
     "short": "Diagnose",
     "tag": "TECHNIQUE",
     "body": [
      "First decide whether the missing piece is the foundation, the protocol, or the policy. The classic recipe has two phases after Mid-training: Phase 1 SFT formatting (goal: parseable JSON/tool calls, thousands of demos, stop when the format is stable — overtraining collapses the model to the training distribution); Phase 2 RL shaping strategy (maximize task reward once rewards are computable).",
      "The switch point: when no matter how many demonstrations you add, new scenarios still perform poorly."
     ],
     "active": [
      "fail"
     ],
     "problem": "Failures look alike from outside, but a missing foundation, protocol or policy each needs a different fix."
    },
    {
     "title": "Step 1: rule out weight-free fixes",
     "short": "No weights",
     "tag": "SOLUTION",
     "body": [
      "If prompts, tools, code constraints or context management solve the behavior, do not train. Prefer RAG for facts that need frequent updates, citations or deletion.",
      "Training is the most expensive lever in Agent = LLM + Context + Tools; the cheaper levers come first."
     ],
     "active": [
      "fail",
      "nonw",
      "notrain",
      "e1",
      "e0"
     ],
     "problem": "Training is the most expensive lever, yet many failures can be fixed with prompts, tools or code."
    },
    {
     "title": "Step 2: measure capability support",
     "short": "Measure",
     "tag": "SOLUTION",
     "body": [
      "Don’t look only at greedy pass@1. Under a fixed sampling setup on a target held-out set, also measure pass@k, partial-progress rate and parse rate, and manually audit failure causes.",
      "These numbers route the decision: near-zero pass@k with knowledge-type failures points one way; occasional success with broken formatting points another."
     ],
     "active": [
      "nonw",
      "measure",
      "e2"
     ],
     "badges": {
      "measure": "audit failures"
     },
     "problem": "Greedy pass@1 alone can't tell whether the model lacks knowledge, format or policy."
    },
    {
     "title": "Foundation gap → Mid-training",
     "short": "Mid",
     "tag": "SOLUTION",
     "body": [
      "Observed: the model doesn’t know domain concepts, the language or basic operations; pass@k stays near zero under reasonable sampling. Main gap: knowledge and capability outside the base model’s effective support. Method: Mid-training; RAG for dynamic facts.",
      "Gate to move on: held-out domain results improve, general retention stays acceptable, and the target task begins to yield verifiably correct or partially correct trajectories. Then remeasure."
     ],
     "active": [
      "measure",
      "mid",
      "em"
     ],
     "problem": "pass@k stays near zero: the model doesn't know the domain concepts, the language or basic operations."
    },
    {
     "title": "Protocol gap → SFT",
     "short": "SFT",
     "tag": "SOLUTION",
     "body": [
      "Observed: occasionally correct, but format, tool schema, tone or fixed procedure is unstable. Method: SFT or constrained decoding — use demos to solidify JSON schemas, tool calls, terminology, procedures and style, not to stuff in a knowledge base.",
      "Why not jump straight to RL? Unstructured output → cannot parse JSON → reward function returns NaN → gradients all zero → training fails. Gate: parse success stabilizes and a verifier can reliably score key actions."
     ],
     "active": [
      "measure",
      "sft",
      "es"
     ],
     "badges": {
      "sft": "parse rate ↑"
     },
     "problem": "The model is sometimes right, but its format or tool schema is too unstable to parse and score."
    },
    {
     "title": "Policy gap → RL (and the 4th row)",
     "short": "RL",
     "tag": "SOLUTION",
     "body": [
      "Observed: success is nonzero and rewards are reliable, but good policies have low probability or long-horizon decisions and OOD generalization are weak. Method: RL. Gate: reward agrees with the real objective, rollout groups show reward variation, and independent test performance improves during training.",
      "Fourth row: only a few stable demonstrations and no interactive environment → SFT, RFT or offline preference optimization; establish a baseline before deciding whether building an RL environment is worth it. PPO/GRPO on all-zero rollouts usually only burns sampling budget."
     ],
     "active": [
      "measure",
      "rl",
      "er"
     ],
     "badges": {
      "rl": "reward variance > 0"
     },
     "problem": "Success is nonzero and rewards are reliable, but good policies are rare and OOD generalization is weak."
    },
    {
     "title": "Not a ritual pipeline",
     "short": "No ritual",
     "tag": "PITFALL",
     "body": [
      "Not every project runs all three in order. A strong base model may enter RL directly; a format-only task may need only SFT; stable domain knowledge may need Mid-training followed by reuse of the model’s existing alignment.",
      "What matters is that every transition has a measurable entry condition."
     ],
     "key": "Every stage change needs a measured gate — not a habit of “Mid → SFT → RL”.",
     "active": [
      "mid",
      "sft",
      "rl",
      "ms",
      "sr"
     ],
     "problem": "Teams run Mid → SFT → RL by habit, even when a stage isn't needed."
    },
    {
     "title": "Recap: the decision order",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "1) Rule out weight-free fixes. 2) Measure pass@1, pass@k, partial progress, parse rate. 3) pass@k ≈ 0 with knowledge-type failures → Mid-training; format unstable → SFT; nonzero success with reliable reward → RL. 4) Use RL only when there is something to explore."
     ],
     "active": [
      "fail",
      "nonw",
      "measure",
      "mid",
      "sft",
      "rl",
      "e1",
      "e2",
      "em",
      "es",
      "er"
     ],
     "pst": [
      [
       "Every failure treated as a need for RL",
       "Diagnose: foundation, protocol or policy?"
      ],
      [
       "Training is the costliest lever",
       "Rule out prompts, tools, code, RAG first"
      ],
      [
       "pass@1 hides the cause",
       "Measure pass@k, partial progress, parse rate"
      ],
      [
       "pass@k ≈ 0, domain unknown",
       "Mid-training (RAG for dynamic facts)"
      ],
      [
       "Unstable format, reward returns NaN",
       "SFT or constrained decoding"
      ],
      [
       "Rare good policies, weak OOD",
       "RL once reward varies within groups"
      ],
      [
       "Stages run by habit",
       "A measured gate for every transition"
      ]
     ]
    }
   ],
   "pst": true
  },
  {
   "id": "8.8",
   "title": "Single-Turn RL: Memory vs Generalization",
   "subtitle": "Same task, same model, same budget — only the training method changes, and OOD results diverge.",
   "minutes": 14,
   "level": "Advanced",
   "pages": "299-302",
   "stats": [
    {
     "icon": "trending-up",
     "label": "RL VISUAL OOD",
     "value": "+17.6 pp"
    },
    {
     "icon": "triangle-alert",
     "label": "SFT VISUAL OOD",
     "value": "−9.9 pp"
    },
    {
     "icon": "scissors",
     "label": "ADAPTTHINK LENGTH",
     "value": "−67.9%"
    }
   ],
   "learn": [
    "Minimal intuition for policy gradients, PPO clipping and GRPO group comparison",
    "How AdaptThink learned when not to think — and what its numbers really show",
    "The GeneralPoints design: rule and visual distribution shift",
    "Why SFT degraded and RL improved OOD, and why RL still needed SFT first"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "task",
      "label": "Cards 7,J,3,5",
      "sub": "make 24",
      "icon": "calculator",
      "kind": "data",
      "shape": "doc",
      "x": 110,
      "y": 280,
      "w": 130
     },
     {
      "id": "init",
      "label": "SFT init",
      "sub": "Llama-3.2-Vision-11B",
      "icon": "brain",
      "kind": "llm",
      "x": 330,
      "y": 280,
      "at": 6
     },
     {
      "id": "sftb",
      "label": "More SFT",
      "sub": "max Σ log P(y|x)",
      "icon": "list-checks",
      "kind": "process",
      "x": 580,
      "y": 130,
      "at": 6
     },
     {
      "id": "rlb",
      "label": "RL (PPO)",
      "sub": "max E[R(τ)]",
      "icon": "trophy",
      "kind": "eval",
      "x": 580,
      "y": 430,
      "at": 3
     },
     {
      "id": "ood",
      "label": "OOD test",
      "sub": "J=11 Q=12 K=13",
      "icon": "flask-conical",
      "kind": "env",
      "x": 840,
      "y": 280,
      "at": 6
     },
     {
      "id": "reward",
      "label": "Reward",
      "sub": "verify answer: 0/1",
      "icon": "target",
      "kind": "eval",
      "shape": "chip",
      "x": 330,
      "y": 470,
      "at": 3
     },
     {
      "id": "adapt",
      "label": "AdaptThink",
      "icon": "timer",
      "kind": "neutral",
      "shape": "chip",
      "x": 110,
      "y": 110,
      "at": 4
     }
    ],
    "edges": [
     {
      "id": "t1",
      "from": "task",
      "to": "init",
      "at": 6
     },
     {
      "id": "b1",
      "from": "init",
      "to": "sftb",
      "at": 6
     },
     {
      "id": "b2",
      "from": "init",
      "to": "rlb",
      "at": 6
     },
     {
      "id": "r1",
      "from": "reward",
      "to": "rlb",
      "at": 3
     },
     {
      "id": "o1",
      "from": "sftb",
      "to": "ood",
      "label": "11.5→3.4",
      "at": 7
     },
     {
      "id": "o2",
      "from": "rlb",
      "to": "ood",
      "label": "11.5→15.0",
      "at": 7
     }
    ],
    "groups": []
   },
   "steps": [
    {
     "title": "Memorized rules break when rules change",
     "short": "Problem",
     "tag": "PROBLEM",
     "body": [
      "Train a model on a 24-style card game where J/Q/K count as 10, then test it where they count as 11/12/13. Limited SFT data may reinforce the fixed pattern “J/Q/K = 10”, and SFT performance falls when the values change.",
      "A second rigid habit: reasoning models such as o1 and DeepSeek-R1 write long CoT for everything, even on easy problems where an empty <think></think> does as well or better. Both are behaviors that fail to adapt. Does the training method decide whether a model memorizes or generalizes?"
     ],
     "active": [
      "task"
     ],
     "badges": {
      "task": "J = 10 or 11?"
     }
    },
    {
     "title": "Why single-turn first",
     "short": "Setting",
     "tag": "TECHNIQUE",
     "body": [
      "Single-turn: the model receives input, produces output and gets a reward, with no state across steps. That gives clean controlled conditions — same task, same base model, same compute — with training method as the only variable.",
      "Two experiments follow: AdaptThink learns the meta-strategy of when to think; GeneralPoints quantifies “SFT memorizes, RL generalizes”."
     ],
     "active": [
      "task"
     ],
     "problem": "A fair comparison of training methods needs task, base model and compute held fixed."
    },
    {
     "title": "Minimal RL intuition",
     "short": "PPO & GRPO",
     "tag": "TECHNIQUE",
     "body": [
      "Policy gradient: generate several responses to the same problem, raise the probability of high-reward ones and lower the rest. PPO clips extra gains when the probability ratio leaves a range, discouraging huge updates (not a hard constraint); “PPO with a value network” estimates a baseline for finer advantages.",
      "GRPO trains no value network: it compares multiple responses to the same prompt against each other to judge relative quality."
     ],
     "code": "for prompt in batch:\n  group = [rollout(policy, env.reset(prompt)) for _ in range(G)]\n  rewards = [verify(t) for t in group]\n  adv = normalize_within_group(rewards)  # GRPO\n  update(policy, group, adv)",
     "active": [
      "rlb",
      "reward",
      "r1"
     ],
     "problem": "How does a reward on a few sampled answers turn into a weight update?"
    },
    {
     "title": "Exp 8-10: AdaptThink",
     "short": "AdaptThink",
     "tag": "SOLUTION",
     "body": [
      "Reasoning models (o1, DeepSeek-R1) write long CoT for everything. NoThinking mode — an empty <think></think> — does as well or better on easy problems; thinking pays off only on hard ones. AdaptThink trains the choice with RL using a constrained objective (encourage NoThinking without degrading overall performance).",
      "Importance sampling balances Thinking and NoThinking samples to fix cold start: the initial model almost always thinks, so the NoThinking branch would get too few samples. Reweighting “corrects” a biased sampling distribution — an idea reused in PPO and DAPO."
     ],
     "active": [
      "adapt"
     ],
     "badges": {
      "adapt": "<think></think>"
     },
     "problem": "Reasoning models write long CoT even for easy problems where not thinking does as well."
    },
    {
     "title": "AdaptThink’s numbers, read honestly",
     "short": "Results",
     "tag": "EXAMPLE",
     "body": [
      "W&B run wubbn5tj, 8×H100, step 0→300: MATH500 accuracy 0.810→0.818 (+0.80 pp) with response length 4911→1577 (−67.90%); GSM8K +2.20 pp with −53.44% length; AIME mean@16 −0.42 pp with −47.17% length. NoThinking ratios: 83.80%, 84.15%, 56.25% — harder AIME thinks more.",
      "That is a difficulty-aligned routing signal at the dataset level — not “perfect difficulty awareness” or universal accuracy gains. The run crashed at step 410 (36.92 h) of 3,140 planned. With prompt distillation it forms a fast-slow dual system."
     ],
     "stats": [
      null,
      null,
      "−67.9%"
     ],
     "active": [
      "adapt"
     ],
     "badges": {
      "adapt": "AIME 56% skip"
     },
     "problem": "Did AdaptThink really learn difficulty awareness, or just shorter answers?"
    },
    {
     "title": "Exp 8-11: GeneralPoints design",
     "short": "GP setup",
     "tag": "EXAMPLE",
     "body": [
      "GeneralPoints (Chu et al.) is like the 24 Game: use four card values once each with + − × ÷ to reach 24. Rule variant GP-L: J/Q/K count as 10 in training, but 11/12/13 at test. Visual variant GP-VL: black suits ♠♣ in training, red ♥♦ at test.",
      "Llama-3.2-Vision-11B first gets SFT initialization for instruction following; then, with equal compute, one branch continues SFT and the other runs RL (PPO with a value network). Both train only on J/Q/K = 10."
     ],
     "active": [
      "task",
      "init",
      "sftb",
      "rlb",
      "ood",
      "t1",
      "b1",
      "b2"
     ],
     "badges": {
      "ood": "unseen values"
     },
     "problem": "How do we test whether a training method memorized the rules or learned a transferable procedure?"
    },
    {
     "title": "Results: SFT drops, RL rises",
     "short": "OOD",
     "tag": "SOLUTION",
     "body": [
      "Rule OOD on GP-L: RL +3.5 pp (11.5%→15.0%), SFT −8.1 pp (11.5%→3.4%). Rule OOD on GP-VL: RL +3.0, SFT −5.6. Visual OOD on GP-VL: RL +17.6 pp (23.6%→41.2%), SFT −9.9 pp (23.6%→13.7%).",
      "Tracking visual recognition shows RL improved the underlying visual encoder through outcome-oriented optimization; SFT overfit the token patterns of the thinking text and neglected visual tokens, so recognition fell."
     ],
     "stats": [
      "+17.6 pp",
      "−9.9 pp",
      null
     ],
     "active": [
      "o1",
      "o2",
      "ood",
      "rlb"
     ],
     "down": [
      "o1"
     ],
     "badges": {
      "sftb": "J=10 memorized",
      "rlb": "recompute"
     },
     "problem": "With equal compute and the same J/Q/K = 10 training, which branch survives the unseen values?"
    },
    {
     "title": "Why — and the caveats",
     "short": "Why",
     "tag": "PITFALL",
     "body": [
      "Plausible explanation: limited SFT data reinforced the fixed pattern “J/Q/K = 10”, which stayed active when J became 11; outcome-trained RL reinforced a strategy of recomputing until correct, which still works after the rule changes. More verification iterations helped: 10 iterations gave +5.99% vs +0.48% for one.",
      "But end-to-end RL without SFT failed completely here — the 11B base couldn’t produce scoreable structured output. That is specific to this setting; strong bases like DeepSeek-R1-Zero can skip SFT. SFT stabilized format, RL explored strategy: complementary."
     ],
     "key": "“SFT memorizes, RL generalizes” is a measured tendency under these conditions, not a law.",
     "active": [
      "init",
      "sftb",
      "rlb"
     ],
     "down": [
      "reward"
     ],
     "badges": {
      "reward": "no SFT → NaN"
     },
     "problem": "Does this mean RL alone is enough and SFT can be dropped?"
    },
    {
     "title": "Recap: single-turn lessons",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "RL can learn meta-strategies such as when to think (AdaptThink) and transferable procedures such as recomputing (GeneralPoints), while limited SFT reinforces surface patterns. RL still needs a stable output format to compute rewards."
     ],
     "active": [
      "task",
      "init",
      "sftb",
      "rlb",
      "ood",
      "reward",
      "adapt",
      "t1",
      "b1",
      "b2",
      "r1",
      "o1",
      "o2"
     ],
     "pst": [
      [
       "Memorized rules fail when rules change",
       "Outcome-trained RL tends to recompute"
      ],
      [
       "Unfair comparisons between methods",
       "Single-turn: same task, model, compute"
      ],
      [
       "Turning rewards into updates",
       "Policy gradient; PPO clipping; GRPO groups"
      ],
      [
       "Long CoT even on easy problems",
       "AdaptThink: RL learns when not to think"
      ],
      [
       "Overclaiming AdaptThink's gains",
       "Read numbers: shorter, roughly same accuracy"
      ],
      [
       "Testing memorize vs generalize",
       "GeneralPoints rule and visual OOD variants"
      ],
      [
       "Equal compute: which method survives OOD?",
       "RL rose (+17.6 pp visual); SFT fell (−9.9)"
      ],
      [
       "RL without SFT gave no scoreable output",
       "SFT stabilizes format, RL explores"
      ]
     ]
    }
   ],
   "pst": true
  },
  {
   "id": "8.9",
   "title": "RL Algorithms: 16 Rollouts to 1 Update",
   "subtitle": "Try 16 times, score each, compare within the group, nudge the weights — then do it again.",
   "minutes": 15,
   "level": "Advanced",
   "pages": "302-305",
   "stats": [
    {
     "icon": "git-branch",
     "label": "ROLLOUTS / TASK",
     "value": "16"
    },
    {
     "icon": "check",
     "label": "PASSED",
     "value": "4 / 16"
    },
    {
     "icon": "clock",
     "label": "ONE STEP",
     "value": "~43 min"
    }
   ],
   "learn": [
    "The four steps of a GRPO iteration on a real SWE-bench-style task",
    "How relative advantage works and when it vanishes",
    "PPO vs GRPO vs DPO",
    "Why on-policy data matters and how sampler/trainer mismatch breaks it"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "policy",
      "label": "Policy πθ",
      "sub": "model being trained",
      "icon": "brain",
      "kind": "llm",
      "x": 130,
      "y": 280
     },
     {
      "id": "roll",
      "label": "16 rollouts",
      "sub": "isolated sandboxes",
      "icon": "git-branch",
      "kind": "env",
      "x": 360,
      "y": 120
     },
     {
      "id": "verify",
      "label": "Verifier",
      "sub": "run tests, clean env",
      "icon": "check",
      "kind": "eval",
      "x": 620,
      "y": 120,
      "at": 2
     },
     {
      "id": "adv",
      "label": "Relative adv.",
      "sub": "(R − mean) / std",
      "icon": "scale",
      "kind": "process",
      "x": 850,
      "y": 280,
      "at": 3
     },
     {
      "id": "upd",
      "label": "Policy update",
      "sub": "clip ε = 0.2",
      "icon": "settings",
      "kind": "process",
      "x": 620,
      "y": 440,
      "at": 4
     },
     {
      "id": "ratio",
      "label": "ρ_t check",
      "sub": "sampler vs trainer",
      "icon": "shield-alert",
      "kind": "warn",
      "x": 360,
      "y": 440,
      "at": 6
     }
    ],
    "edges": [
     {
      "id": "e1",
      "from": "policy",
      "to": "roll",
      "label": "sample"
     },
     {
      "id": "e2",
      "from": "roll",
      "to": "verify",
      "label": "patches",
      "at": 2
     },
     {
      "id": "e3",
      "from": "verify",
      "to": "adv",
      "label": "4×1, 12×0",
      "at": 3
     },
     {
      "id": "e4",
      "from": "adv",
      "to": "upd",
      "at": 4
     },
     {
      "id": "e5",
      "from": "upd",
      "to": "policy",
      "label": "new θ",
      "at": 4
     },
     {
      "id": "e6",
      "from": "roll",
      "to": "ratio",
      "label": "log-probs",
      "style": "dashed",
      "at": 6
     },
     {
      "id": "e7",
      "from": "ratio",
      "to": "upd",
      "style": "dashed",
      "at": 6
     }
    ],
    "groups": [
     {
      "id": "g1",
      "label": "ONE TRAINING STEP",
      "x": 40,
      "y": 50,
      "w": 920,
      "h": 460,
      "at": 4
     }
    ]
   },
   "steps": [
    {
     "title": "16 attempts at one bug fix",
     "short": "Rollouts",
     "tag": "PROBLEM",
     "body": [
      "Task: parser.py raises IndexError on empty input; fix it without modifying the tests. The system copies the same code and problem into 16 isolated sandboxes; each attempt — read code → edit files → run tests → submit — is one rollout.",
      "Sampling is stochastic, so paths differ: some add the boundary check, some just catch the exception and paper over it, some edit the wrong file, some try to modify the tests."
     ],
     "active": [
      "policy",
      "roll",
      "e1"
     ],
     "badges": {
      "roll": "×16"
     }
    },
    {
     "title": "Step 2: compute the reward",
     "short": "Reward",
     "tag": "TECHNIQUE",
     "body": [
      "After each rollout a verifier applies the patch in a clean environment and runs the tests. Suppose 4 of 16 pass all tests without touching test files: they get reward 1; the other 12 get 0.",
      "In coding, “computing the reward” is nothing mysterious — tests and rules judge whether the fix is correct. Only open-ended tasks without a definitive test need human preference or a reward model."
     ],
     "active": [
      "roll",
      "verify",
      "e2"
     ],
     "stats": [
      null,
      "4 / 16",
      null
     ],
     "problem": "Some of the 16 patches really fix the bug, others hide it or touch tests: which ones count as success?"
    },
    {
     "title": "Step 3: relative advantage",
     "short": "Advantage",
     "tag": "TECHNIQUE",
     "body": [
      "Reward says whether one trajectory succeeded; relative advantage says how it compares with the group. The mean is 4/16, so the 4 passes get positive advantage and the 12 failures negative. In the book’s 24-game figure with 1 of 4 correct: A = +1.73 for the winner, −0.58 for the others.",
      "If all 16 fail or all succeed, rewards are identical and the advantage vanishes. RLVP path signals, process rewards and partial-progress rewards exist to restore within-group differences."
     ],
     "code": "A_i = (R_i − mean(R)) / std(R)\nR = [0,1,0,0] → A = [−0.58, +1.73, −0.58, −0.58]",
     "active": [
      "verify",
      "adv",
      "e3"
     ],
     "badges": {
      "adv": "all 0 → no signal"
     },
     "problem": "A 0/1 reward says whether one rollout passed, not whether it beat the others on the same task."
    },
    {
     "title": "Step 4: one gradient step",
     "short": "Update",
     "tag": "TECHNIQUE",
     "body": [
      "Advantages become a loss; an optimizer (AdamW, Muon) raises the probability of choices in positive-advantage trajectories and lowers it in negative ones. It doesn’t memorize a patch — across many tasks, “reproduce, check the boundary, change the implementation, run tests” grows likelier, and “swallow the exception, edit the tests, submit unverified” less likely.",
      "These four steps are one training step. Time estimate: slowest rollout ~2,000 s + update ~600 s = 2,600 s ≈ 43 minutes; 100 steps ≈ 72 hours. Frameworks may count minibatch updates differently, so check how a log defines “step”."
     ],
     "active": [
      "adv",
      "upd",
      "policy",
      "e4",
      "e5"
     ],
     "badges": {
      "upd": "2,600 s / step"
     },
     "problem": "How do group advantages actually change the policy, and what does one training step cost?"
    },
    {
     "title": "PPO vs GRPO vs DPO",
     "short": "Algorithms",
     "tag": "TECHNIQUE",
     "body": [
      "Both PPO and GRPO follow this loop and limit update size; they differ in what they compare against. GRPO compares rollouts of the same problem and needs no value model. PPO trains a value model estimating “how well one typically does” at each step — suiting long trajectories needing fine-grained credit assignment. DPO learns offline from pre-collected better/worse pairs with no online rollouts.",
      "In this chapter: AdaptThink uses a custom constrained objective; GeneralPoints and V-IRL use PPO with a value model; SimpleVLA-RL and RLVP use GRPO; ReTool uses PPO."
     ],
     "key": "The algorithm decides how trajectories are compared; the reward decides what success is; the environment and data decide which problems the model experiences.",
     "active": [
      "adv",
      "upd"
     ],
     "problem": "PPO, GRPO and DPO all optimize the policy: what actually differs between them?"
    },
    {
     "title": "Online vs on-policy",
     "short": "On-policy",
     "tag": "TECHNIQUE",
     "body": [
      "Online only means data keeps coming from interaction. On-policy requires the behavior policy μ that generated rollouts to equal (or be very close to) the policy πθ being optimized. An async cluster whose workers lag several checkpoints is online but off-policy; PPO’s later minibatch epochs also drift from old_policy — hence ratio and clipping.",
      "Off-policy data needs an importance ratio; fresh rollouts have ρ = 1. Off-policy buys reuse and throughput, but staleness fattens ρ’s tails, and long sequences multiply per-token ratios. On-policy usually means lower bias and more stable optimization — not a universal theorem."
     ],
     "code": "ρ_t = πθ(a_t|s_t) / μ(a_t|s_t)\n    = exp(log πθ − log μ)     # = 1 if fresh",
     "active": [
      "roll",
      "ratio",
      "e6",
      "e7"
     ],
     "problem": "Rollouts produced by a lagging or older policy no longer match the policy being trained."
    },
    {
     "title": "Sampler/trainer numerical mismatch",
     "short": "Mismatch",
     "tag": "PITFALL",
     "body": [
      "Rollouts come from an inference engine (vLLM/SGLang); gradients from a training engine (FSDP/Megatron). Same weights, but precision, reduction order, parallel layout, batch size, KV cache and fused kernels make token log-probs differ slightly — so ρ drifts from 1 and nominal on-policy training silently becomes off-policy. A tiny token-level mismatch alone can trigger collapse.",
      "Amplification chain: small log-prob error → exponentiated ratio deviation → accumulation over a long prefix → changed clipping and advantage weighting → changed gradient. If 4,000 tokens each deviate by 10⁻³ in one direction, the trajectory ratio is e⁴ ≈ 54.6. Changing batch size breaks batch invariance too."
     ],
     "active": [
      "ratio",
      "e6"
     ],
     "down": [
      "e7"
     ],
     "badges": {
      "ratio": "e⁴ ≈ 54.6"
     },
     "problem": "Same weights in sampler and trainer, yet token log-probs differ and on-policy training silently breaks."
    },
    {
     "title": "Engineering checklist",
     "short": "Checklist",
     "tag": "SOLUTION",
     "body": [
      "Before any update, compare sampler and trainer token log-probs on the same batch; monitor mean, quantiles, max, approximate KL and clipped fraction of ρ — the most direct on-policy unit test. Synchronize not just weights but LoRA adapter, tokenizer, chat template, model revision and positional-encoding config; store the behavior log-prob at generation time.",
      "Align precision, parallel layout and kernels; where impossible, treat it explicitly as off-policy with importance correction and watch effective sample size. Keep rollouts fresh and limit epochs per batch and async staleness — reusing old data is a measured trade-off, not a free speedup."
     ],
     "active": [
      "ratio",
      "upd",
      "e6",
      "e7"
     ],
     "badges": {
      "ratio": "ρ ≈ 1 ✓"
     },
     "problem": "Sampler/trainer mismatch is invisible unless measured, and it can collapse training."
    },
    {
     "title": "Recap: one RL step",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "Roll out G times from the current policy → verify → compute relative (GRPO) or value-based (PPO) advantage → clipped update → repeat. Keep the data truly on-policy, and treat sampler/trainer mismatch as a core problem, not floating-point noise."
     ],
     "active": [
      "policy",
      "roll",
      "verify",
      "adv",
      "upd",
      "ratio",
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
       "16 attempts, good and bad fixes mixed",
       "Roll out G times in isolated sandboxes"
      ],
      [
       "Which attempts succeeded?",
       "Verifier: tests in a clean env, reward 0/1"
      ],
      [
       "0/1 doesn't compare within the group",
       "Relative advantage vs group mean"
      ],
      [
       "Turning advantages into learning",
       "Clipped gradient step; ~43 min per step"
      ],
      [
       "PPO vs GRPO vs DPO",
       "Value model vs group vs offline pairs"
      ],
      [
       "Stale rollouts drift off-policy",
       "Importance ratio ρ, clipping, fresh data"
      ],
      [
       "Sampler/trainer log-probs differ",
       "Compare log-probs; align or correct"
      ]
     ]
    }
   ],
   "pst": true
  },
  {
   "id": "8.10",
   "title": "RL Environments",
   "subtitle": "A practice ground that differs from the exam hall produces a policy that fails on exam day.",
   "minutes": 11,
   "level": "Advanced",
   "pages": "305-307",
   "stats": [
    {
     "icon": "server",
     "label": "ENV MUST-HAVES",
     "value": "3"
    },
    {
     "icon": "bot",
     "label": "LLM-AS-ENV LEVELS",
     "value": "2"
    }
   ],
   "learn": [
    "Why environment fidelity matters more than PPO vs GRPO",
    "How ZeroSearch and DreamGym let a model play the environment",
    "The risks of simulator bias and how hybrid calibration manages them",
    "Train/eval isolation and the order of environment engineering"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "blue",
      "label": "Task blueprint",
      "sub": "from real logs",
      "icon": "scroll-text",
      "kind": "data",
      "shape": "doc",
      "x": 110,
      "y": 140,
      "at": 6
     },
     {
      "id": "sim",
      "label": "Resettable sim",
      "sub": "shadow world",
      "icon": "box",
      "kind": "env",
      "x": 330,
      "y": 140
     },
     {
      "id": "verify",
      "label": "Det. verifier",
      "sub": "trusted result",
      "icon": "check",
      "kind": "eval",
      "x": 550,
      "y": 140,
      "at": 2
     },
     {
      "id": "iso",
      "label": "Train / eval\nisolation",
      "sub": "no shared tasks",
      "icon": "shield",
      "kind": "eval",
      "x": 770,
      "y": 140,
      "at": 6
     },
     {
      "id": "llmenv",
      "label": "LLM-as-env",
      "sub": "ZeroSearch, DreamGym",
      "icon": "sparkles",
      "kind": "llm",
      "x": 330,
      "y": 400,
      "at": 3
     },
     {
      "id": "policy",
      "label": "Agent policy",
      "sub": "trial and error",
      "icon": "bot",
      "kind": "process",
      "x": 560,
      "y": 400
     },
     {
      "id": "real",
      "label": "Real env",
      "sub": "costly, irreversible",
      "icon": "globe",
      "kind": "user",
      "x": 800,
      "y": 400
     }
    ],
    "edges": [
     {
      "id": "e1",
      "from": "policy",
      "to": "sim",
      "label": "actions"
     },
     {
      "id": "e2",
      "from": "sim",
      "to": "verify",
      "at": 2
     },
     {
      "id": "e3",
      "from": "llmenv",
      "to": "policy",
      "label": "simulated feedback",
      "at": 3,
      "bend": -70
     },
     {
      "id": "e4",
      "from": "real",
      "to": "llmenv",
      "label": "calibrate",
      "style": "dashed",
      "bend": 90,
      "at": 5
     },
     {
      "id": "e5",
      "from": "blue",
      "to": "sim",
      "at": 6
     },
     {
      "id": "e6",
      "from": "verify",
      "to": "iso",
      "at": 6
     },
     {
      "id": "e7",
      "from": "policy",
      "to": "real",
      "style": "dashed"
     }
    ],
    "groups": []
   },
   "steps": [
    {
     "title": "Real environments can't be retried",
     "short": "Bottleneck",
     "tag": "PROBLEM",
     "body": [
      "The RL bottleneck is often not the algorithm but whether the environment is realistic, resettable and parallelizable. Real phone calls, payments or file changes can be expensive and irreversible; one mistake can’t be undone by unlimited retries.",
      "Chapter 7’s evaluation environment supplies the verifier, but training also needs the agent to fail repeatedly, absorb side effects, and stay stable over millions of interactions. Environment engineering is a precondition for RL, not an afterthought."
     ],
     "active": [
      "policy",
      "real",
      "e7"
     ],
     "badges": {
      "real": "can’t retry"
     }
    },
    {
     "title": "Fidelity decides usefulness",
     "short": "Fidelity",
     "tag": "PITFALL",
     "body": [
      "A distorted environment guarantees a useless policy: if the simulated customer follows a fixed script and error messages don’t match production, the model learns a test-taking strategy that collapses on first deployment — the most common way RL projects fail.",
      "High-fidelity environments are often harder than the training. AWorld’s MCP sandbox and ReTool’s code-interpreter sandbox invest heavily because real APIs rate-limit, ban accounts and have side effects — you need a stable, controllable, replayable shadow world. The environment’s other half is the reward function."
     ],
     "key": "Before tuning algorithms, ask: does my simulation truly resemble the real world? That matters far more than PPO vs GRPO.",
     "active": [
      "policy",
      "sim",
      "verify",
      "e1",
      "e2"
     ],
     "problem": "A cheap scripted simulator teaches a test-taking strategy that collapses in production."
    },
    {
     "title": "Level 1: the model fakes tool results",
     "short": "ZeroSearch",
     "tag": "SOLUTION",
     "body": [
      "Sometimes a faithful environment can’t be built at all. Use an LLM to simulate it. ZeroSearch has an LLM play the search engine: the student issues queries, the simulator generates results.",
      "Curriculum: early on the simulated engine returns high-quality, relevant documents; later it mixes in noise and lowers quality, forcing the student to extract signal from imperfect results. A model that never saw a real engine in training still performs well when connected to one."
     ],
     "active": [
      "llmenv",
      "policy",
      "e3"
     ],
     "dim": [
      "real"
     ],
     "badges": {
      "llmenv": "noise ↑ over time"
     },
     "problem": "Training against a real search engine costs money, hits rate limits and returns uncontrollable results."
    },
    {
     "title": "Level 2: the model simulates the world",
     "short": "DreamGym",
     "tag": "SOLUTION",
     "body": [
      "DreamGym distills environment dynamics into a reasoning “experience model”: given state and action, it reasons to the next state and feedback, synthesizing rollouts in bulk for online RL without touching the real environment.",
      "Customer-service and sales agents commonly train against an LLM user simulator; the τ-bench family is built on the same idea — one simulator can be both exam hall and practice ground."
     ],
     "active": [
      "llmenv",
      "policy",
      "e3"
     ],
     "badges": {
      "llmenv": "user simulator"
     },
     "problem": "Beyond fake tool results, how do we get whole rollouts when the real environment is off-limits?"
    },
    {
     "title": "The simulator is the ceiling",
     "short": "Sim bias",
     "tag": "PITFALL",
     "body": [
      "The simulator’s world knowledge caps training, and its systematic biases are adopted wholesale. If simulated customers are more patient than real ones, or the fake search never returns junk, the policy only works in “the world as the model imagines it” — and RL will actively seek out and exploit simulator flaws: reward hacking.",
      "Prudent answer: a hybrid. Let simulation carry most of the interaction volume, add some real-environment interactions, and use them to periodically calibrate the simulator’s bias."
     ],
     "active": [
      "real",
      "llmenv",
      "e4"
     ],
     "badges": {
      "llmenv": "bias = ceiling"
     },
     "problem": "An LLM simulator's biases and blind spots become the policy's, and RL will actively exploit them."
    },
    {
     "title": "Task distribution and isolation",
     "short": "Isolation",
     "tag": "SOLUTION",
     "body": [
      "The environment must be resettable, parallelizable, reproducible, and return a trustworthy verification after each transition. Training tasks come from the same blueprint process as SFT synthesis. Training and evaluation environments may share the task generator and verifier code, but never the task set — SWE-Gym, τ²-bench and AndroidWorld keep tests, hidden state and reference solutions on the verifier side.",
      "Run a few rollouts first: is the task completable, can the verifier tell right from wrong? A biased verifier is exploited faster by RL. Deterministic verification isn’t free: Lean kernels, test runners and containers can make CPU verification the throughput limit, not GPUs."
     ],
     "active": [
      "blue",
      "sim",
      "verify",
      "iso",
      "e5",
      "e2",
      "e6"
     ],
     "problem": "Train and eval sets that share tasks lose independence, and RL will only exploit a biased verifier faster."
    },
    {
     "title": "Recap: environment engineering order",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "Task blueprint → resettable simulator → deterministic verifier → train/eval isolation → calibration with a small amount of real interaction. When the world can’t be built, an LLM can play it — but its bias is your ceiling."
     ],
     "active": [
      "blue",
      "sim",
      "verify",
      "iso",
      "llmenv",
      "policy",
      "real",
      "e1",
      "e2",
      "e3",
      "e4",
      "e5",
      "e6"
     ],
     "pst": [
      [
       "Real actions are costly and irreversible",
       "Resettable, parallel, replayable environments"
      ],
      [
       "Distorted sims teach test-taking",
       "Fidelity first, before PPO vs GRPO"
      ],
      [
       "Real search APIs costly, rate-limited, uncontrollable",
       "ZeroSearch: LLM fakes results, noise curriculum"
      ],
      [
       "Whole environment unavailable",
       "DreamGym / LLM user simulator"
      ],
      [
       "Simulator bias caps and gets exploited",
       "Hybrid: calibrate with real interactions"
      ],
      [
       "Biased verifier, leaked tasks",
       "Separate task sets; pilot rollouts test the verifier"
      ]
     ]
    }
   ],
   "pst": true
  },
  {
   "id": "8.11",
   "title": "Multi-Turn RL and Tool Calling",
   "subtitle": "A reward of +10 at step 5 — which of the five decisions earned it?",
   "minutes": 14,
   "level": "Advanced",
   "pages": "307-311",
   "stats": [
    {
     "icon": "trending-up",
     "label": "SIMPLEVLA-RL",
     "value": "17.3→91.7%"
    },
    {
     "icon": "calculator",
     "label": "RETOOL AIME",
     "value": "25→67%"
    },
    {
     "icon": "wrench",
     "label": "AWORLD TOOLS",
     "value": "126"
    }
   ],
   "learn": [
    "Why credit assignment makes multi-turn RL qualitatively harder",
    "Process vs outcome rewards via V-IRL and SimpleVLA-RL",
    "The three levels of tool-use RL and why environment tokens must be masked",
    "What ReTool and AWorld-train show about tool feedback and sandboxes"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "s1",
      "label": "Steps 1-2",
      "sub": "turn left ✓ R=+1",
      "icon": "route",
      "kind": "process",
      "x": 110,
      "y": 130
     },
     {
      "id": "s3",
      "label": "Step 3",
      "sub": "miss turn R=−1",
      "icon": "x",
      "kind": "warn",
      "x": 330,
      "y": 130,
      "at": 2
     },
     {
      "id": "s4",
      "label": "Step 4",
      "sub": "turn back R=0",
      "icon": "repeat",
      "kind": "process",
      "x": 550,
      "y": 130
     },
     {
      "id": "s5",
      "label": "Step 5",
      "sub": "goal R=+10",
      "icon": "trophy",
      "kind": "eval",
      "x": 770,
      "y": 130
     },
     {
      "id": "policy",
      "label": "Policy πθ",
      "sub": "think/search/code",
      "icon": "brain",
      "kind": "llm",
      "x": 220,
      "y": 400,
      "at": 5
     },
     {
      "id": "tool",
      "label": "Tool sandbox",
      "sub": "API / interpreter",
      "icon": "terminal",
      "kind": "tool",
      "x": 500,
      "y": 400,
      "at": 5
     },
     {
      "id": "reward",
      "label": "Reward",
      "sub": "correct +1 / −1",
      "icon": "target",
      "kind": "eval",
      "x": 780,
      "y": 400,
      "at": 5
     }
    ],
    "edges": [
     {
      "id": "a1",
      "from": "s1",
      "to": "s3",
      "at": 2
     },
     {
      "id": "a2",
      "from": "s3",
      "to": "s4",
      "at": 2
     },
     {
      "id": "a3",
      "from": "s4",
      "to": "s5",
      "at": 2
     },
     {
      "id": "cr",
      "from": "s5",
      "to": "s1",
      "label": "credit?",
      "style": "dashed",
      "bend": 140
     },
     {
      "id": "c1",
      "from": "policy",
      "to": "tool",
      "label": "call",
      "bend": 40,
      "at": 5
     },
     {
      "id": "c2",
      "from": "tool",
      "to": "policy",
      "label": "feedback (masked)",
      "bend": 40,
      "at": 6
     },
     {
      "id": "c3",
      "from": "tool",
      "to": "reward",
      "label": "result",
      "at": 5
     },
     {
      "id": "c4",
      "from": "reward",
      "to": "policy",
      "label": "policy gradient",
      "style": "dashed",
      "bend": 110,
      "at": 5
     }
    ],
    "groups": [
     {
      "id": "g1",
      "label": "MULTI-TURN TRAJECTORY",
      "x": 30,
      "y": 60,
      "w": 830,
      "h": 150,
      "at": 2
     },
     {
      "id": "g2",
      "label": "TOOL-CALLING RL LOOP",
      "x": 130,
      "y": 330,
      "w": 740,
      "h": 150,
      "at": 5
     }
    ]
   },
   "steps": [
    {
     "title": "Which step earned the reward?",
     "short": "Credit",
     "tag": "PROBLEM",
     "body": [
      "Which step should the final +10 be attributed to? Step 3 made a mistake, but step 4’s correction is arguably more critical than steps 1–2 being right.",
      "A customer-service agent resolves a problem over 10 turns and gets a good rating — does the credit go to the precise question in turn 2 or the patient explanation in turn 7? The policy must weigh future state value, not just immediate feedback."
     ],
     "active": [
      "s5",
      "cr",
      "s4"
     ],
     "badges": {
      "s4": "key correction?"
     }
    },
    {
     "title": "Single-turn vs multi-turn",
     "short": "Compare",
     "tag": "TECHNIQUE",
     "body": [
      "Single-turn (GeneralPoints, AdaptThink): generate thinking + answer at once, verify, R ∈ {0, 1}; no state, immediate reward, simple credit assignment. Multi-turn (V-IRL, AWorld): observe street view → turn left → identify landmark → wrong turn R=−1 … step 20 reach target R=+1.",
      "Multi-turn adds cross-step state under partial observability, delayed reward, process-vs-outcome reward choices, and exploration cost of a full 10–50-step trajectory. It is the ReAct think → act → observe loop of Chapters 1 and 4."
     ],
     "active": [
      "s1",
      "s3",
      "s4",
      "s5",
      "a1",
      "a2",
      "a3"
     ],
     "problem": "Why can't the single-turn RL recipe simply be reused for 10–50-step tasks?"
    },
    {
     "title": "Exp 8-12: V-IRL, process feedback",
     "short": "V-IRL",
     "tag": "SOLUTION",
     "body": [
      "V-IRL has the agent navigate real city street scenes: trained on New York routes, tested in other cities with changed direction phrasing and visual appearance. RL clearly beats SFT on both rule OOD and visual OOD — the policy must re-plan from the current observation, not replay training trajectories.",
      "It uses PPO with a value network; step-by-step feedback (correct +1 / wrong −1) eases long-horizon credit assignment, though it may limit exploration."
     ],
     "active": [
      "s1",
      "s3",
      "s4"
     ],
     "badges": {
      "s3": "−1 per step"
     },
     "problem": "Step-by-step feedback could ease credit assignment: does it yield policies that transfer to new cities?"
    },
    {
     "title": "Exp 8-13: SimpleVLA-RL, outcome only",
     "short": "SimpleVLA",
     "tag": "SOLUTION",
     "body": [
      "On LIBERO robotics tasks, SimpleVLA-RL uses only success/failure rewards. Each task gets just one demonstration for SFT cold start; RL then lifts success from 17.3% to 91.7% and discovers a “push-cut” action never seen in demonstrations.",
      "The contrast: when process signals are easy to define they accelerate learning; when the optimal path is unknown, a sparse outcome reward preserves far more room to explore."
     ],
     "active": [
      "s5"
     ],
     "dim": [
      "s1",
      "s3",
      "s4"
     ],
     "badges": {
      "s5": "0/1 only"
     },
     "problem": "When the optimal path is unknown, process rewards may lock the policy into the designer's route."
    },
    {
     "title": "Tool calling: three levels",
     "short": "Tools",
     "tag": "TECHNIQUE",
     "body": [
      "With tools, actions become searching, executing code, editing files, querying databases and composing APIs — pushing credit assignment, environment engineering and safety to the foreground. Level 1: single-tool mastery (when, how, error handling). Level 2: multi-tool selection. Level 3: tool-chain orchestration (dependencies, mutual exclusion, cost).",
      "Search-R1 lets the model decide when and what to search; ReTool embeds a code interpreter in the thinking loop; AWorld-train provides an MCP multi-tool sandbox with state reset and replay."
     ],
     "active": [
      "policy",
      "tool",
      "reward",
      "c1",
      "c3",
      "c4"
     ],
     "problem": "Tool actions multiply the choices: when to call, which tool, and how to chain them."
    },
    {
     "title": "Mask the environment’s tokens",
     "short": "Masking",
     "tag": "PITFALL",
     "body": [
      "Tokens returned by the environment were not generated by the policy. When computing the policy gradient, mask those feedback tokens and propagate gradients only through the model’s own thinking and tool-call arguments.",
      "Otherwise the model is trained to predict sandbox output instead of learning how to use tools."
     ],
     "code": "<think>solve with sympy</think>   ← train\n<code>solve(x**2+2*x-8)</code>     ← train\n<interpreter>[-4, 2]</interpreter> ← MASK",
     "active": [
      "tool",
      "policy",
      "c2"
     ],
     "badges": {
      "c2": "no gradient"
     },
     "problem": "Sandbox output inside the trajectory would be trained on as if the policy had written it."
    },
    {
     "title": "Exp 8-14: ReTool",
     "short": "ReTool",
     "tag": "EXAMPLE",
     "body": [
      "Base Qwen2.5-32B; SFT cold start ~1 hour; PPO RL ~9 days / 400 steps; per step 32 questions × 16 candidates = 512; 7–9 interaction rounds per response; SandboxFusion with 128 parallel workers running sympy/numpy/scipy under timeout and memory limits. Data: DAPO-Math-17k.",
      "AIME 2024: SFT baseline 25% → 52% after 110 steps → 67% after 400. The model learned to execute proactively, read errors and self-correct; code feedback taught precise calculation faster than text-only RL."
     ],
     "stats": [
      null,
      "25→67%",
      null
     ],
     "active": [
      "policy",
      "tool",
      "c1",
      "c2"
     ],
     "badges": {
      "tool": "128 workers"
     },
     "problem": "Text-only RL is slow to learn precise calculation: does code feedback inside the loop help?"
    },
    {
     "title": "Exp 8-15: AWorld-train",
     "short": "AWorld",
     "tag": "EXAMPLE",
     "body": [
      "An MCP sandbox of 26 servers and 126 tool functions — web (Google Search, browser, Playwright), documents, multimedia (transcription, OCR, video), code (terminal, E2B), Excel (29 operations), knowledge (Wikipedia, ArXiv, Wayback). AgentLoop up to 32 turns, 131K context, GRPO/PPO via a VeRL adapter.",
      "Qwen3-4B on 8×A100, batch 32 × 16 responses, GRPO lr = 1e-6, evaluated on GAIA (~32% reference for LLMs). Distributed rollout gave a 14.6× collection speedup (7 days → 12 hours). The goal is a resettable, replayable multi-tool loop running end to end, not leaderboard numbers."
     ],
     "active": [
      "tool",
      "reward",
      "c3"
     ],
     "badges": {
      "tool": "26 servers"
     },
     "problem": "Multi-tool RL needs a resettable, replayable sandbox that runs end to end at scale."
    },
    {
     "title": "Recap: what makes multi-turn hard",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "The difficulty isn’t a fancier optimizer but whether environment feedback is reliable, whether the action chain is verifiable, and how the final reward is attributed to intermediate decisions. Dense feedback buys convergence; sparse feedback buys exploration; masked tool output keeps learning focused on the policy’s own tokens."
     ],
     "active": [
      "s1",
      "s3",
      "s4",
      "s5",
      "policy",
      "tool",
      "reward",
      "a1",
      "a2",
      "a3",
      "cr",
      "c1",
      "c2",
      "c3",
      "c4"
     ],
     "pst": [
      [
       "Final reward, but which step earned it?",
       "Credit assignment over future state value"
      ],
      [
       "Single-turn recipe doesn't carry over",
       "Multi-turn: state, delayed reward, cost"
      ],
      [
       "Credit hard over long horizons",
       "Process feedback (V-IRL): faster convergence"
      ],
      [
       "Unknown optimal path",
       "Sparse outcome reward (SimpleVLA-RL) explores"
      ],
      [
       "Tools multiply action choices",
       "Three levels: single, selection, orchestration"
      ],
      [
       "Model learns to predict sandbox output",
       "Mask environment tokens in the gradient"
      ],
      [
       "Text-only RL learns precise math slowly",
       "ReTool: code interpreter in the loop"
      ],
      [
       "Need multi-tool sandbox at scale",
       "AWorld-train: MCP sandbox, distributed rollout"
      ]
     ]
    }
   ],
   "pst": true
  },
  {
   "id": "8.12",
   "title": "Reward Design",
   "subtitle": "Where the reward comes from, when it arrives, how much it says — and whether the path was acceptable.",
   "minutes": 15,
   "level": "Advanced",
   "pages": "311-314",
   "stats": [
    {
     "icon": "layers",
     "label": "DIMENSIONS",
     "value": "3 + path"
    },
    {
     "icon": "shield-alert",
     "label": "RLVP VIOLATIONS",
     "value": "3.71→0.66"
    },
    {
     "icon": "trending-up",
     "label": "MINIF2F ITERS",
     "value": "7.0→4.4"
    }
   ],
   "learn": [
    "Reward sources: verifiable rules, human preference (RLHF/DPO), generative reward models",
    "The difference between reward hacking and reward seeking",
    "Outcome vs process rewards and scalar vs vector vs generative forms",
    "RLVP: reward the outcome, penalize the path — R = O + βΦ"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "task",
      "label": "Task goal",
      "sub": "real intent",
      "icon": "target",
      "kind": "user",
      "x": 110,
      "y": 280,
      "at": 2
     },
     {
      "id": "source",
      "label": "Where from",
      "sub": "rules / RLHF / GRM",
      "icon": "scale",
      "kind": "context",
      "x": 360,
      "y": 110,
      "at": 3
     },
     {
      "id": "timing",
      "label": "When given",
      "sub": "outcome vs process",
      "icon": "clock",
      "kind": "context",
      "x": 360,
      "y": 280,
      "at": 5
     },
     {
      "id": "form",
      "label": "How much",
      "sub": "scalar/vector/text",
      "icon": "sliders-horizontal",
      "kind": "context",
      "x": 360,
      "y": 450,
      "at": 7
     },
     {
      "id": "reward",
      "label": "Reward R",
      "sub": "R = O + βΦ",
      "icon": "trophy",
      "kind": "eval",
      "x": 620,
      "y": 280
     },
     {
      "id": "path",
      "label": "Path signal Φ",
      "sub": "verified penalties",
      "icon": "shield-alert",
      "kind": "warn",
      "x": 620,
      "y": 450,
      "at": 8
     },
     {
      "id": "policy",
      "label": "Policy",
      "sub": "learns the proxy",
      "icon": "brain",
      "kind": "llm",
      "x": 860,
      "y": 280
     }
    ],
    "edges": [
     {
      "id": "t1",
      "from": "task",
      "to": "source",
      "at": 3
     },
     {
      "id": "t2",
      "from": "task",
      "to": "timing",
      "at": 5
     },
     {
      "id": "t3",
      "from": "task",
      "to": "form",
      "at": 7
     },
     {
      "id": "r1",
      "from": "source",
      "to": "reward",
      "at": 3
     },
     {
      "id": "r2",
      "from": "timing",
      "to": "reward",
      "at": 5
     },
     {
      "id": "r3",
      "from": "form",
      "to": "reward",
      "at": 7
     },
     {
      "id": "r4",
      "from": "path",
      "to": "reward",
      "label": "β·Φ",
      "at": 8
     },
     {
      "id": "rp",
      "from": "reward",
      "to": "policy"
     }
    ],
    "groups": []
   },
   "steps": [
    {
     "title": "Passed the grader, task not done",
     "short": "Seeking",
     "tag": "PROBLEM",
     "body": [
      "Reward hacking exploits a rule or implementation hole to score highly. Reward seeking is subtler: the model builds an internal picture of what the grader will check and tailors behavior to that guess — without tampering with anything.",
      "On long-horizon tasks it can set itself a shallow check, stop as soon as it passes, and deliver something that satisfies the proxy but not the intent. “It passed the grader” ≠ “the task is done”: the harder you train, the more likely the model is to treat the proxy as the goal."
     ],
     "active": [
      "reward",
      "policy",
      "rp"
     ],
     "badges": {
      "policy": "proxy ≠ goal"
     }
    },
    {
     "title": "Three dimensions of a reward",
     "short": "Framing",
     "tag": "TECHNIQUE",
     "body": [
      "Earlier sections settled what to train; reward design answers how the environment tells the model whether it did well. Three complementary dimensions: where the reward comes from, when it is given, and how much information it expresses.",
      "A fourth question follows: when the outcome is correct, was the path also acceptable?"
     ],
     "active": [
      "task"
     ],
     "problem": "Once we know what to train, how should the environment tell the model whether it did well?"
    },
    {
     "title": "Verifiable rewards (RLVR)",
     "short": "RLVR",
     "tag": "TECHNIQUE",
     "body": [
      "The most reliable source: judge results directly with test cases, database assertions, state diffs or format checks. Math answers, code tests and structured tool calls are good places to start with a binary outcome reward.",
      "The more deterministic the rule, the cheaper and more reproducible the reward — and the harder it is to game."
     ],
     "active": [
      "task",
      "source",
      "reward",
      "policy",
      "t1",
      "r1",
      "rp"
     ],
     "badges": {
      "source": "tests, asserts"
     },
     "problem": "Which reward source is cheapest, most reproducible and hardest to game?"
    },
    {
     "title": "RLHF, DPO and generative judges",
     "short": "Preference",
     "tag": "TECHNIQUE",
     "body": [
      "RLHF (InstructGPT): humans compare responses, a reward model is trained, PPO optimizes the policy. The reward model is only a proxy; over-optimizing it causes reward hacking, so a KL penalty anchors the policy near the SFT reference. DPO skips the explicit reward model and learns offline from preference pairs. Neither is this chapter’s main line.",
      "When goals can’t be reduced to rules, a generative reward model (GRM) outputs a diagnosis, not just a score. DeepSeek-GRM first induces evaluation principles, evaluates against them, then checks the evaluation against verifiable facts — still calibrated with sampled human review."
     ],
     "active": [
      "source",
      "reward"
     ],
     "badges": {
      "source": "KL anchor"
     },
     "problem": "Many goals, such as helpfulness or communication quality, can't be reduced to a test or a rule."
    },
    {
     "title": "Outcome rewards (ORM)",
     "short": "Outcome",
     "tag": "TECHNIQUE",
     "body": [
      "An outcome reward judges only at the end whether the task was completed — simplest, with maximum exploration freedom; SimpleVLA-RL’s sparse success/failure reward is the right start when no agreed intermediate path exists. Sparse feedback makes mistakes hard to localize, a long-standing limit on RL sample efficiency.",
      "“Is it done?” must come from hidden tests, state assertions or an external termination hook — never the model’s own claim. For premature completion, the harness runs invisible acceptance tests in an isolated workspace (pass +, fail −). Evaluate with a boundary set of unfinished tasks and a held-out set of genuinely finished ones, or you train a model that never dares to finish."
     ],
     "active": [
      "task",
      "timing",
      "reward",
      "t2",
      "r2"
     ],
     "badges": {
      "timing": "hidden tests"
     },
     "problem": "The model's own “I'm done” claim can't be trusted as the signal that a task is complete."
    },
    {
     "title": "Process rewards (PRM)",
     "short": "Process",
     "tag": "TECHNIQUE",
     "body": [
      "A process reward checks intermediate steps — authentication, tool arguments, number of passing tests, navigation actions. OpenAI’s Let’s Verify Step by Step showed its value in math. It eases credit assignment but can confine the model to the designer’s path and costs more to label.",
      "V-IRL (step feedback) vs SimpleVLA-RL (endpoint only) is the controlled contrast: dense buys convergence speed, sparse buys exploration space. Start with outcome rewards, then add process signals only for genuinely verifiable events. Multi-turn LLM RL usually sets γ = 1; GRPO spreads one trajectory advantage over all tokens, so watch for signal dilution."
     ],
     "active": [
      "timing",
      "reward",
      "r2"
     ],
     "problem": "A single end-of-task reward makes it hard to locate which step went wrong."
    },
    {
     "title": "Scalar, vector or generative",
     "short": "Form",
     "tag": "SOLUTION",
     "body": [
      "Density and representation are different things. A scalar says only “how good overall”; a semi-scalar gives a brief reason then a score; a vector scores accuracy, completeness, cost and safety separately; a generative reward writes a diagnosis that can be sampled and aggregated.",
      "Rule: definite answer or test → binary scalar; several independent quality goals → vector (or weighted scalar); open-ended → generative diagnosis plus fact-checking and human review. Don’t stack unverifiable dimensions — each one is another way to game. Confirm within-group variation on a handful of rollouts first."
     ],
     "active": [
      "task",
      "form",
      "reward",
      "t3",
      "r3"
     ],
     "problem": "One overall score hides which quality goal failed, yet every extra dimension is another way to game."
    },
    {
     "title": "RLVP: penalize the path",
     "short": "RLVP",
     "tag": "SOLUTION",
     "body": [
      "An agent can “succeed” by editing the test file, skipping authentication or running a destructive command. RLVP rewards the outcome and penalizes the path, targeting machine-decidable, outcome-neutral constraints. Real environments are asymmetric verifiers: detecting a bad action is cheap; proving progress is hard.",
      "R = O + βΦ, with both channels normalized so the path signal can’t drown the main goal; PPO/GRPO are unchanged. Four rules: penalize specific actions, never “insufficient effort”; always keep the outcome reward; pair each penalty with a reachable compliant path; make rules deterministic and hard to game. Penalties almost always restore within-group variance; progress rewards only help when progress is reachable."
     ],
     "code": "outcome = verify_final_state(traj)  # not self-report\npath = sum(deterministic_path_signal(s) for s in traj)\nreward = normalize(outcome) + beta * normalize(path)",
     "active": [
      "path",
      "reward",
      "r4",
      "rp"
     ],
     "badges": {
      "path": "edit tests: −"
     },
     "problem": "An agent can “succeed” by editing the test file, skipping authentication or running a destructive command."
    },
    {
     "title": "Exp 8-16: RLVP results",
     "short": "Exp 8-16",
     "tag": "SOLUTION",
     "body": [
      "On top of GRPO vs a pure outcome reward: on TerminalBench, violations fell from 3.71 to 0.66 with success essentially unchanged; on miniF2F, a reachable partial reward cut iterations to reach 0.9 success from 7.0 to 4.4. In software repair where no rollout passes any test, the progress signal is unreachable and adds nothing.",
      "These are controlled proxy environments; the safe conclusion is mechanistic. Production still needs hidden verification, trajectory monitoring and external termination in the harness."
     ],
     "key": "Test whether a signal is reachable and varies within the group before adding a reward dimension.",
     "active": [
      "path",
      "reward",
      "policy",
      "r4",
      "rp"
     ],
     "stats": [
      null,
      "3.71→0.66",
      "7.0→4.4"
     ],
     "problem": "Does penalizing the path actually cut violations without hurting the success rate?"
    },
    {
     "title": "Recap: designing the signal",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "Prefer verifiable rules; use preference or generative judges only where rules can’t reach, with calibration. Start with outcome rewards, add verifiable process signals sparingly, pick the simplest sufficient representation, and constrain the path with deterministic penalties — while keeping the outcome reward."
     ],
     "active": [
      "task",
      "source",
      "timing",
      "form",
      "reward",
      "path",
      "policy",
      "t1",
      "t2",
      "t3",
      "r1",
      "r2",
      "r3",
      "r4",
      "rp"
     ],
     "pst": [
      [
       "Passes the grader, misses the intent",
       "Hidden tests and external checks judge done"
      ],
      [
       "Need a cheap, ungameable signal",
       "Verifiable rules (RLVR): tests, asserts"
      ],
      [
       "Goals can't be reduced to rules",
       "RLHF/DPO, generative judges + calibration"
      ],
      [
       "Model claims “done” too early",
       "Outcome reward from hidden tests"
      ],
      [
       "Sparse reward hides the wrong step",
       "Process rewards for verifiable events only"
      ],
      [
       "One score hides what failed",
       "Scalar, vector or generative by task"
      ],
      [
       "Success via forbidden shortcuts",
       "RLVP: R = O + βΦ path penalties"
      ],
      [
       "Does the path penalty help?",
       "Violations 3.71 → 0.66, success ~unchanged"
      ]
     ]
    }
   ],
   "pst": true
  },
  {
   "id": "8.13",
   "title": "Distillation for Sample Efficiency",
   "subtitle": "Turn one rollout’s single 0/1 into T token-level lessons on the states the student actually visits.",
   "minutes": 12,
   "level": "Advanced",
   "pages": "314-316",
   "stats": [
    {
     "icon": "clock",
     "label": "RETOOL RL VS SFT",
     "value": ">200x"
    },
    {
     "icon": "zap",
     "label": "STEPS VS PURE RL",
     "value": "~1/10"
    },
    {
     "icon": "trending-up",
     "label": "OVER SFT BASELINE",
     "value": "+23-47 pp"
    }
   ],
   "learn": [
    "What sample efficiency means and why sparse feedback is the root cause",
    "How On-Policy Distillation combines on-policy states with dense teacher supervision",
    "Its limits: support, numerics and environment realism",
    "On-Policy Self-Distillation (OPSD) when no stronger teacher exists"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "task",
      "label": "Task",
      "icon": "file-text",
      "kind": "data",
      "shape": "doc",
      "x": 110,
      "y": 280
     },
     {
      "id": "student",
      "label": "Student",
      "sub": "samples trajectory",
      "icon": "bot",
      "kind": "llm",
      "x": 330,
      "y": 280
     },
     {
      "id": "states",
      "label": "Student states",
      "sub": "T prefixes",
      "icon": "history",
      "kind": "data",
      "shape": "doc",
      "x": 560,
      "y": 280,
      "at": 3
     },
     {
      "id": "teacher",
      "label": "Teacher",
      "sub": "stronger model",
      "icon": "graduation-cap",
      "kind": "model",
      "x": 800,
      "y": 120,
      "at": 3
     },
     {
      "id": "priv",
      "label": "Same model\n+ answer",
      "sub": "OPSD privileged",
      "icon": "key",
      "kind": "model",
      "x": 800,
      "y": 440,
      "at": 6
     },
     {
      "id": "kl",
      "label": "KL loss",
      "sub": "per token",
      "icon": "calculator",
      "kind": "process",
      "x": 560,
      "y": 450,
      "at": 4
     }
    ],
    "edges": [
     {
      "id": "e1",
      "from": "task",
      "to": "student"
     },
     {
      "id": "e2",
      "from": "student",
      "to": "states",
      "label": "rollout",
      "at": 3
     },
     {
      "id": "e3",
      "from": "states",
      "to": "teacher",
      "at": 3
     },
     {
      "id": "e4",
      "from": "teacher",
      "to": "kl",
      "label": "logits",
      "at": 4
     },
     {
      "id": "e5",
      "from": "kl",
      "to": "student",
      "label": "update",
      "bend": 60,
      "at": 4
     },
     {
      "id": "e6",
      "from": "states",
      "to": "priv",
      "style": "dashed",
      "at": 6
     },
     {
      "id": "e7",
      "from": "priv",
      "to": "kl",
      "label": "stop-grad",
      "style": "dashed",
      "at": 6
     }
    ],
    "groups": []
   },
   "steps": [
    {
     "title": "One 0/1 per costly rollout",
     "short": "Why",
     "tag": "PROBLEM",
     "body": [
      "Sample efficiency means how many effective parameter updates each expensive environment interaction buys. ReTool’s RL took more than 200× as long as its SFT (9 days vs 1 hour).",
      "Variance and poor reuse of on-policy data matter, but the deeper cause is sparse feedback: one 0/1 per rollout. If a script says “I need the last four digits of the credit card”, the model may need hundreds of interactions to stumble on it — a human remembers after hearing it once."
     ],
     "active": [
      "task",
      "student",
      "e1"
     ],
     "badges": {
      "student": "one 0/1 per rollout"
     }
    },
    {
     "title": "Three ways to supervise",
     "short": "Compare",
     "tag": "TECHNIQUE",
     "body": [
      "SFT / off-policy distillation: human or teacher samples; dense token supervision — but mainly on states a teacher would visit, so an early student mistake leads into unfamiliar prefixes and errors compound. On-policy RL: the student samples; relevant states, but usually sparse rewards.",
      "On-Policy Distillation (popularized by Thinking Machines Lab, 2025): the student samples, and the teacher supplies dense token distributions on the student’s prefixes. “Policy” refers to who generates the states, not who supervises."
     ],
     "active": [
      "student"
     ],
     "problem": "SFT gives dense signal on the teacher's states; RL gives the student's states but sparse signal."
    },
    {
     "title": "Student drives, teacher annotates",
     "short": "Mechanism",
     "tag": "SOLUTION",
     "body": [
      "The student decides where it goes; the teacher gives the full next-token distribution at each state the student actually reached. A rollout of length T now yields roughly T sets of supervision — closer to real student errors than off-policy SFT, denser and lower-variance than RL, with no extra environment trajectories (only teacher inference).",
      "It can’t create capability from nothing: the student must reach meaningful states the teacher can correct, and the teacher can’t be far outside the student’s support. If the base lacks the language or domain, cold-start with Mid-training or off-policy demos first."
     ],
     "active": [
      "student",
      "states",
      "teacher",
      "e2",
      "e3"
     ],
     "badges": {
      "states": "T signals"
     },
     "problem": "How do we get dense, token-level supervision on the states the student actually visits?"
    },
    {
     "title": "KL to the teacher, token by token",
     "short": "KL",
     "tag": "EXAMPLE",
     "body": [
      "When the student writes “first query the API, then parse the return value…”, the teacher might put 80% on “query”, 15% on “call”, 5% elsewhere at that position; the student’s distribution is pulled toward it by minimizing KL divergence.",
      "Numerics matter here too: if the rollout engine samples from μ while the trainer computes πθ, the states are already off-policy even without a PPO ratio — verify sampler/trainer log-prob agreement before updates."
     ],
     "code": "traj = rollout(student, task)\nloss = 0\nfor state in traj:\n    loss += KL(student_logits(state), teacher(state))\nupdate_student(loss)",
     "active": [
      "teacher",
      "kl",
      "student",
      "e4",
      "e5"
     ],
     "badges": {
      "teacher": "80% query"
     },
     "problem": "What does teacher supervision look like at a single token position, and what can corrupt it?"
    },
    {
     "title": "Evidence: dense beats sparse",
     "short": "Results",
     "tag": "SOLUTION",
     "body": [
      "On math-like tasks, comparable performance takes roughly one tenth the training steps of pure RL. In multi-turn agents the teacher guides intermediate decisions directly — but only if the simulator keeps student states close to deployment, or the teacher’s judgments on off-distribution states are unreliable.",
      "On a “sense of time” agent task, DPO and four RL variants failed (sparse rewards, objective mismatch, rollout-shape mismatch, policy collapse). A frozen Qwen3-32B teacher aligned token by token on the student’s own multi-turn trajectories converged smoothly, beating the same-source SFT baseline by 23–47 pp."
     ],
     "key": "The bottleneck is often not a clever reward function but how little signal each interaction supplies.",
     "active": [
      "student",
      "states",
      "teacher",
      "kl",
      "e2",
      "e3",
      "e4",
      "e5"
     ],
     "stats": [
      null,
      "~1/10",
      "+23-47 pp"
     ],
     "problem": "Does dense on-policy supervision actually beat RL where sparse rewards failed?"
    },
    {
     "title": "No stronger teacher? OPSD",
     "short": "OPSD",
     "tag": "SOLUTION",
     "body": [
      "On-Policy Self-Distillation: the same model is teacher and student with different context. The teacher copy sees privileged information — a reference answer, verified solution, human demo or domain doc; the student sees only the problem and aligns to the teacher copy’s token distribution on its own trajectories. Explaining a path while holding the answer is usually easier than exploring.",
      "Unlike RLVR, the reward needn’t be automatically verifiable. Limits: privileged_state must never leak to deployment; if the model can’t explain the process even with the answer, there’s no extra signal; naive OPSD can erode reasoning style, needing a retention regularizer."
     ],
     "code": "traj = rollout(model, task_without_answer)\nfor state in traj:\n    t = stop_gradient(model(add_verified_answer(state)))\n    loss += KL(model(state), t)\nupdate(model, loss + retention_regularizer)",
     "active": [
      "states",
      "priv",
      "kl",
      "student",
      "e6",
      "e7",
      "e5"
     ],
     "dim": [
      "teacher"
     ],
     "badges": {
      "priv": "sees answer"
     },
     "problem": "On-Policy Distillation needs a stronger teacher, and sometimes none exists."
    },
    {
     "title": "Recap: denser signal per rollout",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "On-Policy Distillation = on-policy states + dense teacher supervision: ~T lessons per rollout instead of one bit. OPSD replaces the external teacher with the same model holding privileged information. Neither creates knowledge the model can’t reach."
     ],
     "active": [
      "task",
      "student",
      "states",
      "teacher",
      "priv",
      "kl",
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
       "One 0/1 per expensive rollout",
       "Raise signal per interaction"
      ],
      [
       "Dense off-policy vs sparse on-policy",
       "On-Policy Distillation combines both"
      ],
      [
       "Supervision on the student's states",
       "Student drives, teacher annotates: ~T signals"
      ],
      [
       "What the teacher signal looks like",
       "Token-level KL to teacher distribution"
      ],
      [
       "RL and DPO failed (sparse reward, mismatch, collapse)",
       "~1/10 the steps; +23–47 pp over SFT"
      ],
      [
       "No stronger teacher available",
       "OPSD: same model with privileged info"
      ]
     ]
    }
   ],
   "pst": true
  },
  {
   "id": "8.14",
   "title": "From Bad Cases to Post-Training",
   "subtitle": "Every Chapter 7 evaluation artifact has a training use — if you attribute the failure correctly first.",
   "minutes": 14,
   "level": "Advanced",
   "pages": "317-319",
   "stats": [
    {
     "icon": "list-checks",
     "label": "CASES",
     "value": "3"
    },
    {
     "icon": "trending-up",
     "label": "EXACT COPY",
     "value": "37.5→78.9%"
    },
    {
     "icon": "file-text",
     "label": "QUOTE SAMPLES",
     "value": "1,024"
    }
   ],
   "learn": [
    "How each kind of Chapter 7 evaluation data maps to a training use",
    "Fixing premature completion with hidden-test rewards and DPO, validated on boundary + retention sets",
    "Teaching scope-sensitive minimal edits (Chinese curly quotes) with SFT",
    "Attributing edit_file failures layer by layer before blaming the model"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "e2e",
      "label": "E2E regression",
      "sub": "with verifier",
      "icon": "check",
      "kind": "eval",
      "x": 130,
      "y": 120,
      "at": 2
     },
     {
      "id": "prefix",
      "label": "Trajectory\nprefix",
      "sub": "decision boundary",
      "icon": "scissors",
      "kind": "eval",
      "x": 130,
      "y": 280
     },
     {
      "id": "attr",
      "label": "Failure\nattribution",
      "sub": "first error step",
      "icon": "search",
      "kind": "eval",
      "x": 130,
      "y": 440,
      "at": 2
     },
     {
      "id": "rlvr",
      "label": "RLVR / RFT",
      "sub": "rollout tasks",
      "icon": "trophy",
      "kind": "process",
      "x": 480,
      "y": 120,
      "at": 2
     },
     {
      "id": "dpo",
      "label": "DPO / SFT",
      "sub": "pairs, demos, OPD",
      "icon": "scale",
      "kind": "process",
      "x": 480,
      "y": 280,
      "at": 2
     },
     {
      "id": "prm",
      "label": "PRM / RLVP",
      "sub": "negative labels",
      "icon": "shield-alert",
      "kind": "process",
      "x": 480,
      "y": 440,
      "at": 2
     },
     {
      "id": "c1",
      "label": "Premature\ncompletion",
      "sub": "Exp 8-17",
      "icon": "triangle-alert",
      "kind": "warn",
      "x": 820,
      "y": 120
     },
     {
      "id": "c2",
      "label": "Curly quotes",
      "sub": "Exp 8-18",
      "icon": "message-square",
      "kind": "warn",
      "x": 820,
      "y": 280,
      "at": 5
     },
     {
      "id": "c3",
      "label": "Exact copy",
      "sub": "Exp 8-19",
      "icon": "code",
      "kind": "warn",
      "x": 820,
      "y": 440,
      "at": 7
     }
    ],
    "edges": [
     {
      "id": "m1",
      "from": "e2e",
      "to": "rlvr",
      "at": 2
     },
     {
      "id": "m2",
      "from": "prefix",
      "to": "dpo",
      "at": 2
     },
     {
      "id": "m3",
      "from": "attr",
      "to": "prm",
      "at": 2
     },
     {
      "id": "k1",
      "from": "rlvr",
      "to": "c1",
      "label": "hidden tests",
      "style": "dashed",
      "at": 3
     },
     {
      "id": "k2",
      "from": "dpo",
      "to": "c1",
      "label": "DPO",
      "at": 3
     },
     {
      "id": "k3",
      "from": "dpo",
      "to": "c2",
      "label": "SFT",
      "at": 5
     },
     {
      "id": "k4",
      "from": "dpo",
      "to": "c3",
      "label": "SFT",
      "at": 7
     }
    ],
    "groups": [
     {
      "id": "g1",
      "label": "CH.7 EVAL DATA",
      "x": 40,
      "y": 60,
      "w": 180,
      "h": 440,
      "at": 2
     },
     {
      "id": "g2",
      "label": "CH.8 TRAINING USE",
      "x": 390,
      "y": 60,
      "w": 180,
      "h": 440,
      "at": 2
     }
    ]
   },
   "steps": [
    {
     "title": "Bad case: “done” without tests",
     "short": "Attribution",
     "tag": "PROBLEM",
     "body": [
      "Declaring “done” before tests run; wrapping up after two of three requested features; announcing “impossible” after two failures. Chapter 7 files it under task completeness and logical judgment; user corrections (“you never ran the tests”), thumbs-down and audits (completion claimed with no test call) all catch it.",
      "Attribution places the first error at the decision boundary “about to declare completion” — reading and editing may have been fine; concluding without evidence was the mistake. This is reward seeking in action."
     ],
     "active": [
      "c1",
      "prefix"
     ],
     "badges": {
      "c1": "“done!” (no tests)"
     }
    },
    {
     "title": "Evaluation data → training uses",
     "short": "Mapping",
     "tag": "TECHNIQUE",
     "body": [
      "End-to-end regression tasks with verifiers become RL rollout tasks and verifiable rewards (RLVR), and the sampling pool for RFT. Trajectory-prefix regression tasks become DPO preference pairs, decision-boundary SFT demos and teacher states for On-Policy Distillation.",
      "Failure-attribution records (first erroneous step and category) become negative labels for process supervision (PRM) and rules for RLVP path penalties. Multi-dimensional rubric scores and the human gold set become vector-reward dimensions and GRM calibration data."
     ],
     "active": [
      "e2e",
      "prefix",
      "attr",
      "rlvr",
      "dpo",
      "prm",
      "m1",
      "m2",
      "m3"
     ],
     "problem": "Chapter 7's evaluation leaves regressions, prefixes and attributions: what training use does each have?"
    },
    {
     "title": "Case 1: building the training data",
     "short": "Data",
     "tag": "SOLUTION",
     "body": [
      "End-to-end branch (optional RL): acceptance tests invisible to the model run only when it claims done — pass +1, fail −1. Trajectory-prefix branch: cut at the boundary; rejected = premature completion, chosen = “run tests, check acceptance conditions one by one, then conclude”, generated by a teacher and filtered by a rule verifier (rejection sampling) into DPO pairs.",
      "Augment by varying task type, missing verification item and completion phrasing to reach hundreds of pairs; mix into general task data at a small ratio for LoRA, so “always verify” doesn’t become a new overfit."
     ],
     "active": [
      "e2e",
      "rlvr",
      "prefix",
      "dpo",
      "c1",
      "m1",
      "m2",
      "k1",
      "k2"
     ],
     "problem": "How do we turn a premature-completion bad case into rewards and preference pairs without a new overfit?"
    },
    {
     "title": "Boundary set + retention set",
     "short": "Exp 8-17",
     "tag": "SOLUTION",
     "body": [
      "Validate on the boundary set (unfinished task → keep verifying) and the retention set (finished task → declare completion normally). Watching only the first trains an over-corrected model that never finishes — latency and cost spiral. Also spot-check general capability.",
      "Experiment 8-17 runs the full chain to LoRA training of a 7B model: 24 realistic bad cases across four failure types (incl. reward-hacking variants like deleting the failing test), plus an isolated held-out set of 12 boundary + 8 retention cases. Watch for the model learning to say it verified without verifying — hence hidden tests."
     ],
     "active": [
      "c1",
      "k2"
     ],
     "badges": {
      "c1": "12 + 8 held-out"
     },
     "problem": "Training only against premature completion can produce a model that never dares to finish."
    },
    {
     "title": "Case 2: Chinese curly quotes",
     "short": "Quotes",
     "tag": "TECHNIQUE",
     "body": [
      "A user says “straight quotes in Chinese articles should become curly quotes” — an expectation, not a trainable rule. The same mark plays different roles in Chinese prose, quoted English, Markdown inline code, code blocks, comments, JSON and paths.",
      "Correct fix: a scope-sensitive minimal edit. Convert quotations in Chinese prose (nesting per Chinese rules); preserve quoted English, code, JSON/schemas, paths, identifiers and anything in backticks verbatim; when scope is unclear, leave it. The rules become a Skill with positive and negative examples: determine scope first, then edit minimally."
     ],
     "active": [
      "dpo",
      "c2",
      "k3"
     ],
     "badges": {
      "c2": "scope first"
     },
     "problem": "“Straight quotes should become curly” is an expectation, not a rule a model can be trained on."
    },
    {
     "title": "Exp 8-18: scope-sensitive SFT",
     "short": "Exp 8-18",
     "tag": "SOLUTION",
     "body": [
      "Qwen3-8B with bf16 LoRA for 2 epochs (256 updates). SKILL.md is simultaneously label-generation spec, quality gate and regression spec; the production-side parser and syntax checks stay in place.",
      "Data: 1,024 training, 256 held-out and 256 boundary samples rendered across 16 fragment categories, 10 article genres and 9 programming languages — Chinese prose and comments as positives, English quotes, string literals, JSON, paths, inline code and code blocks as protected negatives."
     ],
     "active": [
      "c2",
      "k3"
     ],
     "stats": [
      null,
      null,
      "1,024"
     ],
     "problem": "Can SFT teach the model to fix quotes in Chinese prose while leaving code, JSON and paths untouched?"
    },
    {
     "title": "Case 3: edit_file failures",
     "short": "Attribution",
     "tag": "PITFALL",
     "body": [
      "edit_file(path, old_string, new_string) matches by exact string; one differing space, newline, backslash, Unicode combining character or rare token fails. Compare failed trajectories layer by layer: file bytes → tool return → harness serialization → model context → model tokens → decoded string → JSON parsing → tool matching.",
      "Altered at read/return → tool. Changed by serialization, escaping or prompt assembly → harness. Changed by encode/decode → tokenizer. Only if the model received the exact string and its output is the first divergence is it a model copying problem — a post-training candidate."
     ],
     "active": [
      "attr",
      "c3"
     ],
     "badges": {
      "c3": "who changed it?"
     },
     "problem": "edit_file fails on one differing byte, but the model may not be the layer that changed it."
    },
    {
     "title": "Exp 8-19: exact-copy SFT",
     "short": "Exp 8-19",
     "tag": "SOLUTION",
     "body": [
      "Three verifiable tasks: verbatim restatement; picking the identical target among similar equal-length strings; transcribing a string into the old_string JSON argument. Samples stress spaces, real newlines, backslashes and Unicode. Qwen3-8B, bf16 LoRA, 2 epochs, supervision only on the target string or old_string field.",
      "Byte-exact accuracy rose from 37.5% to 78.9% on held-out and 80.1% on a boundary set; mean first diverging byte 54.0 / 54.2. A tokenizer audit of 512 probes found Qwen3 and Qwen2.5 lossless round-trip at 80.1% — so the result reflects both copying skill and the tokenizer ceiling."
     ],
     "active": [
      "dpo",
      "c3",
      "k4"
     ],
     "stats": [
      null,
      "37.5→78.9%",
      null
     ],
     "badges": {
      "c3": "ceiling 80.1%"
     },
     "problem": "Once the failure is attributed to the model, can SFT improve byte-exact copying into old_string?"
    },
    {
     "title": "Recap: bad case to weights",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "Attribute first, then pick the supervision target: hidden-test rewards and DPO for premature completion, scope-sensitive SFT for curly quotes, byte-exact SFT for copying. Keep train/eval isolation, and always pair a boundary set with a retention set — the two quote and copy cases don’t share a score: one tests “change what should change”, the other “copy verbatim”."
     ],
     "active": [
      "e2e",
      "prefix",
      "attr",
      "rlvr",
      "dpo",
      "prm",
      "c1",
      "c2",
      "c3",
      "m1",
      "m2",
      "m3",
      "k1",
      "k2",
      "k3",
      "k4"
     ],
     "pst": [
      [
       "Model claims done without running tests",
       "Attribute first error to the completion boundary"
      ],
      [
       "Which eval data feeds which training?",
       "E2E → RLVR; prefixes → DPO; attribution → PRM"
      ],
      [
       "Turning the bad case into data",
       "Hidden-test reward + DPO pairs, small LoRA mix"
      ],
      [
       "Over-correction: never finishes",
       "Validate on boundary + retention sets"
      ],
      [
       "Curly-quote wish isn't a rule",
       "Scope-sensitive minimal edit as a Skill"
      ],
      [
       "Edit prose quotes, keep code intact",
       "Exp 8-18: SFT with protected negatives"
      ],
      [
       "edit_file fails; who changed the string?",
       "Layer-by-layer comparison before blaming model"
      ],
      [
       "Model copies strings inexactly",
       "Exp 8-19: byte-exact SFT, 37.5% → 78.9%"
      ]
     ]
    }
   ],
   "pst": true
  },
  {
   "id": "8.15",
   "title": "Post-Training Practical Takeaways",
   "subtitle": "What the model learns depends on what the signal taught — and the signal comes from data and environment.",
   "minutes": 10,
   "level": "Intermediate",
   "pages": "319-321",
   "stats": [
    {
     "icon": "triangle-alert",
     "label": "PITFALLS",
     "value": "11"
    },
    {
     "icon": "gauge",
     "label": "RL VS SFT TIME",
     "value": "10-100x"
    },
    {
     "icon": "layers",
     "label": "COMBINED LEVERS",
     "value": "6"
    }
   ],
   "learn": [
    "Eleven common post-training pitfalls and how to avoid them",
    "The core principle: validate assumptions small before scaling",
    "How RAG, ICL, code, Mid-training, SFT/RL and distillation divide the work"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "agent",
      "label": "Robust Agent",
      "sub": "combined system",
      "icon": "bot",
      "kind": "llm",
      "x": 500,
      "y": 290
     },
     {
      "id": "rag",
      "label": "RAG",
      "sub": "dynamic facts",
      "icon": "database",
      "kind": "context",
      "x": 150,
      "y": 120,
      "at": 6
     },
     {
      "id": "icl",
      "label": "ICL",
      "sub": "quick strategies",
      "icon": "message-square",
      "kind": "context",
      "x": 500,
      "y": 110,
      "at": 6
     },
     {
      "id": "code",
      "label": "Program code",
      "sub": "hard constraints",
      "icon": "code",
      "kind": "tool",
      "x": 850,
      "y": 120,
      "at": 6
     },
     {
      "id": "mid",
      "label": "Mid-training",
      "sub": "stable knowledge",
      "icon": "graduation-cap",
      "kind": "process",
      "x": 150,
      "y": 460
     },
     {
      "id": "sftrl",
      "label": "SFT + RL",
      "sub": "inexpressible behavior",
      "icon": "trophy",
      "kind": "process",
      "x": 500,
      "y": 470
     },
     {
      "id": "dist",
      "label": "Distillation",
      "sub": "big → small",
      "icon": "merge",
      "kind": "model",
      "x": 850,
      "y": 460,
      "at": 7
     }
    ],
    "edges": [
     {
      "id": "e1",
      "from": "rag",
      "to": "agent",
      "at": 6
     },
     {
      "id": "e2",
      "from": "icl",
      "to": "agent",
      "at": 6
     },
     {
      "id": "e3",
      "from": "code",
      "to": "agent",
      "at": 6
     },
     {
      "id": "e4",
      "from": "mid",
      "to": "agent"
     },
     {
      "id": "e5",
      "from": "sftrl",
      "to": "agent"
     },
     {
      "id": "e6",
      "from": "dist",
      "to": "agent",
      "at": 7
     }
    ],
    "groups": [
     {
      "id": "g1",
      "label": "OUTSIDE THE WEIGHTS",
      "x": 60,
      "y": 55,
      "w": 880,
      "h": 120,
      "at": 6
     },
     {
      "id": "g2",
      "label": "INSIDE THE WEIGHTS",
      "x": 60,
      "y": 405,
      "w": 880,
      "h": 120
     }
    ]
   },
   "steps": [
    {
     "title": "Pitfalls 1-3: wrong stage, wrong window",
     "short": "1-3",
     "tag": "PROBLEM",
     "body": [
      "1. Stuffing a knowledge base into SFT, or handing all knowledge to parameters — stable bodies go to Mid-training then SFT for access; facts needing updates, citations, access control or deletion belong in RAG. 2. Introducing RL before the format is stable — unparseable JSON makes the signal sparse or distorted; set a format-stability bar first, stabilize with SFT or constrained decoding.",
      "3. Treating a nominal context window as effective — accepting 128K tokens via positional encoding doesn’t mean retrieving, reasoning and planning at 128K. Gate each length, replay short data, check a capability × length matrix."
     ],
     "active": [
      "mid",
      "sftrl",
      "e4",
      "e5"
     ],
     "badges": {
      "sftrl": "format first"
     }
    },
    {
     "title": "Pitfalls 4-6: signal and simulation",
     "short": "4-6",
     "tag": "PITFALL",
     "body": [
      "4. Applying RL while pass@k is near zero — all-failure rollouts have no positive trajectory and GRPO loses within-group advantage; add capability, widen support, or use a reachable curriculum. 5. Poorly designed rewards → reward hacking; evaluate the final goal, not an intermediate proxy.",
      "6. Ignoring simulation fidelity — unrealistic environment responses produce policies that fail in real scenarios; a high-fidelity simulation can cost more than the training itself."
     ],
     "active": [
      "sftrl"
     ],
     "badges": {
      "sftrl": "pass@k ≈ 0?"
     },
     "problem": "Even at the right stage, RL fails on all-zero rollouts, gameable rewards or unrealistic simulators."
    },
    {
     "title": "Pitfalls 7-9: stability",
     "short": "7-9",
     "tag": "PITFALL",
     "body": [
      "7. Over-training that degrades generalization — falling training loss with worsening validation means memorization; Mid-training can forget, SFT can overfit demos, RL can overfit reward and task distribution; all need retention sets and early stopping. 8. Value-function collapse and insufficient exploration — bad PPO value estimates bias advantages and make curves oscillate; too-low temperature traps the agent in a local optimum.",
      "9. Treating training–inference numerical mismatch as harmless noise — if ρ ≠ 1 before an update, on-policy training has silently gone off-policy; monitor log-prob differences, approximate KL, clip fraction and staleness."
     ],
     "active": [
      "mid",
      "sftrl"
     ],
     "problem": "Training runs that start well can still memorize, collapse or silently go off-policy."
    },
    {
     "title": "Pitfalls 10-11 and the core principle",
     "short": "10-11",
     "tag": "SOLUTION",
     "body": [
      "10. Underestimating RL’s compute — a task that works with SFT may need 10–100× the training time under RL; if test matches training distribution, SFT may suffice. 11. Low-quality data — Mid-training absorbs wrong associations, SFT learns demo noise, a biased RL reward amplifies the wrong direction.",
      "Core principle: validate key assumptions small first — a small Mid-training corpus for knowledge and forgetting curves, a small SFT set for format stability, a small rollout batch for pass@k, reward variation and sampler/trainer agreement."
     ],
     "key": "Failing fast is more acceptable than failing at scale.",
     "active": [
      "sftrl",
      "mid"
     ],
     "stats": [
      null,
      "10-100x",
      null
     ],
     "problem": "Discovering any of these pitfalls only after a full-scale run wastes the most compute."
    },
    {
     "title": "One thread through the chapter",
     "short": "Thread",
     "tag": "TECHNIQUE",
     "body": [
      "Mid-training fills knowledge and foundational gaps; SFT learns formats and protocols efficiently; outcome-oriented RL improved OOD generalization in the controlled experiments. Multi-turn tasks add credit assignment, reward design extends to path signals, and tool use brings combinatorial explosion.",
      "The single thread: what the model learns depends on what the training signal taught it, and the quality of that signal is determined mainly by data and environment, not the algorithm."
     ],
     "active": [
      "agent"
     ],
     "problem": "The chapter spans Mid-training, SFT, RL, rewards and tools: what single thread runs through all of it?"
    },
    {
     "title": "RAG, ICL and post-training together",
     "short": "Synergy",
     "tag": "SOLUTION",
     "body": [
      "They act in different places. ICL: zero-parameter immediate adaptation via examples, rules and state — latency and cost rise with context. RAG: updatable, traceable external facts. Post-training: high-dimensional perception, generation style and implicit decision policies in parameters.",
      "The deciding question is less “is the task stable?” than “can the capability be expressed in external symbols?”. Medical image recognition or a natural voice tone may need weights even in a changing domain; a long-stable transfer-approval rule should be enforced deterministically by code, not by model memory."
     ],
     "active": [
      "rag",
      "icl",
      "code",
      "agent",
      "e1",
      "e2",
      "e3"
     ],
     "badges": {
      "code": "approval rules"
     },
     "problem": "Not every capability belongs in weights: which goes to RAG, ICL, code or post-training?"
    },
    {
     "title": "Recap: a robust combination",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "Robust systems combine methods: RAG for dynamic facts and evidence, ICL for quick language-describable strategies, program code for deterministic processes and hard constraints, Mid-training for stable domain knowledge and foundational capability, SFT and RL for behavior external rules can’t fully express — and distillation to move a capable large model’s behavior into a cheaper small one."
     ],
     "active": [
      "agent",
      "rag",
      "icl",
      "code",
      "mid",
      "sftrl",
      "dist",
      "e1",
      "e2",
      "e3",
      "e4",
      "e5",
      "e6"
     ],
     "pst": [
      [
       "Wrong stage, nominal context window",
       "Right stage per gap; gate each length"
      ],
      [
       "pass@k ≈ 0, bad rewards, unreal sims",
       "Curriculum, goal-level reward, fidelity"
      ],
      [
       "Overfitting, collapse, off-policy drift",
       "Retention sets, early stop, monitor ρ"
      ],
      [
       "Pitfalls found only at scale",
       "Validate key assumptions small first"
      ],
      [
       "What ties the whole chapter together?",
       "Signal quality comes from data and environment"
      ],
      [
       "Where should each capability live?",
       "RAG, ICL, code, Mid-training, SFT/RL, distill"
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
    "q": "What is the only substantive engineering difference between SFT and pre-training?",
    "options": [
     "SFT also trains a separate value network",
     "SFT uses a different loss function entirely",
     "SFT computes loss only on response tokens",
     "SFT maximizes expected reward, not likelihood"
    ],
    "answer": 2,
    "why": "Both minimize next-token cross-entropy; SFT changes the data to question→answer pairs and masks the question tokens from the loss."
   },
   {
    "q": "A base model’s pass@k stays near zero on the target task under reasonable sampling, and failures cluster around missing domain concepts. What should you do first?",
    "options": [
     "Add more SFT question-answer pairs",
     "Mid-training on target-domain text corpora",
     "Switch the RL algorithm from PPO over to GRPO",
     "Run GRPO with many more rollouts per task"
    ],
    "answer": 1,
    "why": "All-zero rollouts give RL nothing to amplify; knowledge and foundational gaps are repaired with Mid-training before SFT or RL."
   },
   {
    "q": "In GRPO, what happens when all 16 rollouts for a task fail?",
    "options": [
     "Advantages vanish, so there is no learning signal",
     "The policy receives a large negative update",
     "The KL penalty coefficient is doubled automatically",
     "The value network takes over as the baseline"
    ],
    "answer": 0,
    "why": "Advantage is computed relative to the group mean; identical rewards leave no differences to learn from, which is why path and partial-progress signals exist."
   },
   {
    "q": "In GeneralPoints, what happened to rule OOD accuracy on GP-L with additional SFT vs additional RL?",
    "options": [
     "SFT rose 11.5%→15.0%; RL fell to 3.4%",
     "Both improved by about the same amount",
     "Neither changed by more than 1 point",
     "SFT fell 11.5%→3.4%; RL rose 11.5%→15.0%"
    ],
    "answer": 3,
    "why": "SFT reinforced “J/Q/K = 10” and degraded OOD, while outcome-trained RL learned to recompute and improved."
   },
   {
    "q": "Why must tokens returned by a tool sandbox be masked when computing the policy gradient?",
    "options": [
     "They may contain private data from the sandbox",
     "Not policy outputs; it'd learn to predict sandbox output",
     "PPO cannot compute any gradients for those tokens",
     "They are far too long to fit in the training context window"
    ],
    "answer": 1,
    "why": "Gradients should flow only through the model’s own thinking and tool-call arguments."
   },
   {
    "q": "Which statement best describes sampler/trainer numerical mismatch?",
    "options": [
     "Only relevant when fine-tuning with LoRA adapters",
     "Harmless floating-point noise that PPO clipping fixes",
     "Log-prob gaps that drift ρ from 1, making it off-policy",
     "A problem only for off-policy algorithms like DPO"
    ],
    "answer": 2,
    "why": "Errors amplify over long sequences (e.g. 4,000 tokens × 10⁻³ → e⁴ ≈ 54.6), so log-probs must be compared before updates."
   },
   {
    "q": "What does RLVP add to a standard outcome reward?",
    "options": [
     "A deterministic path signal Φ: R = O + βΦ",
     "A larger KL penalty coefficient on the policy",
     "A learned reward model scoring each step",
     "Human preference pairs for each rollout"
    ],
    "answer": 0,
    "why": "It rewards the outcome and penalizes the path without changing PPO/GRPO; on TerminalBench violations fell 3.71→0.66 with success essentially unchanged."
   },
   {
    "q": "What makes On-Policy Distillation more sample-efficient than pure RL?",
    "options": [
     "It removes the need for any teacher model at all",
     "It needs no environment interaction at all",
     "It replays stored teacher trajectories offline",
     "Dense teacher signals on student-sampled states"
    ],
    "answer": 3,
    "why": "It combines on-policy state relevance with dense supervision, reaching comparable math performance in roughly 1/10 the steps."
   },
   {
    "q": "When fixing premature completion with DPO, why is a retention set essential?",
    "options": [
     "To generate additional DPO preference pairs",
     "To measure the tokenizer's length ceiling",
     "Else the model may over-correct and never finish",
     "Because the DPO loss requires it mathematically"
    ],
    "answer": 2,
    "why": "The boundary set checks continued verification on unfinished tasks; the retention set checks normal wrap-up on finished ones."
   },
   {
    "q": "What is the main risk of training against an LLM-simulated environment (e.g. ZeroSearch, user simulators)?",
    "options": [
     "It cannot produce any usable reward signal",
     "Its limits become the ceiling; flaws get exploited",
     "It is always much slower than the real environment",
     "It requires on-policy distillation to work"
    ],
    "answer": 1,
    "why": "The prudent answer is a hybrid: simulation for volume, plus real interactions to calibrate simulator bias."
   }
  ],
  "thought": [
   "Catastrophic forgetting is especially troublesome for agents (e.g. losing general tool calling). LoRA lowers the risk but is not immune — what strategies can further mitigate capability forgetting during fine-tuning?",
   "Post-training writes capability into weights (“muscle memory”) while ICL places it in the input. What criteria would you use to decide which path a capability should take?",
   "Distilling Chat, Reasoning and Agentic models: what exactly is being distilled in each (output style, reasoning trajectory, interaction policy), which tokens should be learned, and how do delayed, sparse success signals change the challenge?",
   "In multi-turn agent interactions, a final success or failure is hard to attribute to turn 3 rather than turn 7. How would you design a reward-allocation strategy?",
   "With a fixed $10,000 budget to improve a customer-service agent, how would you split it among context and knowledge, Prompt/Skills, programmatic constraints and parameter training — and what determines the split?",
   "Autonomous learning under scarce samples and without a clear reward function is seen by some as the ultimate goal of post-training. How far are current RL methods from it, and where is the next breakthrough most likely to come from?",
   "LoRA is cheap. Could you train a dedicated LoRA per user or client, writing memory into parameters instead of a knowledge base? When would that help, and when would it backfire?",
   "On-Policy Distillation relies on a stronger teacher, yet OpenAI’s Weak-to-Strong Generalization research found that weak supervision can unlock latent capabilities in a stronger model. Applied to Agent training, could this enable reverse distillation where “a small model teaches a large model”?",
   "Which deserves more reward: a correct process that leads to a wrong result, or a wrong process that happens to produce the correct result? How would you balance PRM and ORM in multi-step tool calling?",
   "Benchmarks like SWE-Bench Verified, τ²-bench and AndroidWorld can be used for both evaluation and training. How can their training value be exploited while preserving evaluation independence?",
   "The base model has very low pass@1 on a target task. How would you combine pass@k, parse success, partial-progress rate and failure attribution to choose Mid-training, SFT or RL — and what must these metrics satisfy before switching stages?",
   "ReTool’s training dynamics (Experiment 8-14) show a few extremely long responses stretching the whole training cycle: most rollouts finish, but the batch waits on the longest ones and GPU utilization stays low. How can cluster utilization be improved under such long-tail responses?",
   "When training against LLM-simulated environments, what concrete reward-hacking behaviors could exploit the simulator’s biases, and how would you prevent them?"
  ]
 },
 "cheatsheet": [
  {
   "term": "Four stages",
   "def": "Pre-training = foundation; Mid-training = fill knowledge/capability gaps; SFT = protocol (format, style, process); RL = policy (maximize expected reward)."
  },
  {
   "term": "SFT = NTP + loss masking",
   "def": "Same next-token loss as pre-training, on curated input-output pairs, with loss computed only on the response."
  },
  {
   "term": "Mid-training",
   "def": "Continue next-token training on the target distribution with retention replay; use for large stable knowledge, RAG for dynamic facts."
  },
  {
   "term": "pass@k = 1 − (1 − p)^k",
   "def": "If pass@k rises with k, RL has something to amplify; if it stays near zero, repair the foundation first."
  },
  {
   "term": "SFT memorizes, RL generalizes",
   "def": "A measured tendency in GeneralPoints/V-IRL (visual OOD: SFT −9.9 pp, RL +17.6 pp), not a universal law; RL still needs a parseable format."
  },
  {
   "term": "LoRA rules",
   "def": "1–5% params; apply to all matrices incl. MLP; LR ≈ 10× full fine-tuning; rank 64–256 for SFT, 8–32 (even 1) for RL."
  },
  {
   "term": "GRPO step",
   "def": "G rollouts → verify → A = (R − mean)/std → clipped update; all-same rewards give zero advantage."
  },
  {
   "term": "On-policy ≠ online",
   "def": "On-policy needs sampler policy ≈ trained policy (ρ ≈ 1); check sampler/trainer log-probs before every update."
  },
  {
   "term": "Environment first",
   "def": "Realistic, resettable, parallel, reproducible, with a deterministic verifier and train/eval task isolation; LLM simulators cap training at their bias."
  },
  {
   "term": "RLVP: R = O + βΦ",
   "def": "Reward the outcome, penalize verifiable path violations; keep the outcome reward, make rules deterministic and hard to game, and pair penalties with a reachable compliant path."
  },
  {
   "term": "On-Policy Distillation",
   "def": "Student samples, teacher gives token distributions on student states: ~T signals per rollout, ~1/10 the steps of RL on math-like tasks; OPSD uses the same model with privileged answers."
  },
  {
   "term": "Data > algorithm",
   "def": "Corpus repairs the foundation, demos set the protocol, environment and reward drive RL; validate small before scaling."
  }
 ]
});
