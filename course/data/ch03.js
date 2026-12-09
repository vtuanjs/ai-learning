COURSE.register({
 "num": 3,
 "title": "Memory & Knowledge",
 "fullTitle": "User Memory and Knowledge Base",
 "lessons": [
  {
   "id": "3.1",
   "title": "User Memory System",
   "subtitle": "An Agent that remembers you doesn't store every word. It extracts, compresses and vets the facts worth keeping.",
   "minutes": 16,
   "level": "Intermediate",
   "pages": "96-105",
   "stats": [
    {
     "icon": "target",
     "label": "EVAL LEVELS",
     "value": "3"
    },
    {
     "icon": "layers",
     "label": "STORAGE FORMATS",
     "value": "4"
    },
    {
     "icon": "brain",
     "label": "COGNITIVE TYPES",
     "value": "3"
    },
    {
     "icon": "trending-up",
     "label": "MEM0 V3 LOCOMO",
     "value": "92.5"
    }
   ],
   "learn": [
    "How a post-session LLM call extracts lasting memories (selectivity, abstraction, structure)",
    "The three-level evaluation framework: basic recall, multi-session retrieval, proactive service",
    "Where, how and what to store: memory hierarchy, four storage formats, cognitive memory types",
    "How Mem0 and Memobase make different trade-offs, and how memories are compressed",
    "Why PII sanitization of logs should run on a local model"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "user",
      "label": "User",
      "sub": "chats across sessions",
      "icon": "users",
      "kind": "user",
      "shape": "people",
      "x": 105,
      "y": 280
     },
     {
      "id": "traj",
      "label": "Trajectory",
      "sub": "append-only log",
      "icon": "scroll-text",
      "kind": "context",
      "shape": "doc",
      "x": 300,
      "y": 280
     },
     {
      "id": "extract",
      "label": "Extractor\nLLM",
      "sub": "post-session call",
      "icon": "sparkles",
      "kind": "llm",
      "x": 500,
      "y": 110,
      "at": 2
     },
     {
      "id": "ltm",
      "label": "Long-Term\nMemory",
      "sub": "keyed by user ID",
      "icon": "database",
      "kind": "memory",
      "shape": "cyl",
      "x": 700,
      "y": 280,
      "at": 2
     },
     {
      "id": "eval",
      "label": "3-Level Eval",
      "sub": "recall→multi→proactive",
      "icon": "target",
      "kind": "eval",
      "x": 105,
      "y": 110,
      "at": 3
     },
     {
      "id": "state",
      "label": "Business State",
      "icon": "workflow",
      "kind": "neutral",
      "shape": "chip",
      "x": 300,
      "y": 450,
      "at": 5
     },
     {
      "id": "formats",
      "label": "Storage\nFormats",
      "sub": "notes → JSON → code",
      "icon": "layers",
      "kind": "data",
      "x": 890,
      "y": 110,
      "at": 6
     },
     {
      "id": "consol",
      "label": "Compress &\nConsolidate",
      "sub": "score·cluster·abstract",
      "icon": "archive",
      "kind": "process",
      "x": 890,
      "y": 450,
      "at": 11
     },
     {
      "id": "sanitize",
      "label": "PII Sanitizer",
      "sub": "local Qwen3 0.6B",
      "icon": "shield",
      "kind": "warn",
      "x": 500,
      "y": 450,
      "at": 12
     }
    ],
    "edges": [
     {
      "id": "e_conv",
      "from": "user",
      "to": "traj",
      "label": "conversation",
      "bend": 140
     },
     {
      "id": "e_ext",
      "from": "traj",
      "to": "extract",
      "label": "session ends",
      "at": 2
     },
     {
      "id": "e_facts",
      "from": "extract",
      "to": "ltm",
      "label": "facts",
      "at": 2
     },
     {
      "id": "e_eval",
      "from": "eval",
      "to": "traj",
      "label": "test sessions",
      "style": "dashed",
      "at": 3
     },
     {
      "id": "e_load",
      "from": "ltm",
      "to": "traj",
      "label": "activate",
      "style": "dashed",
      "at": 5
     },
     {
      "id": "e_state",
      "from": "traj",
      "to": "state",
      "label": "task stage",
      "style": "dashed",
      "at": 5
     },
     {
      "id": "e_fmt",
      "from": "ltm",
      "to": "formats",
      "label": "how stored",
      "at": 6
     },
     {
      "id": "e_consol",
      "from": "ltm",
      "to": "consol",
      "label": "compress",
      "at": 11
     },
     {
      "id": "e_logs",
      "from": "traj",
      "to": "sanitize",
      "label": "logs",
      "at": 12
     },
     {
      "id": "e_clean",
      "from": "sanitize",
      "to": "ltm",
      "label": "redacted",
      "at": 12
     }
    ],
    "groups": [
     {
      "id": "g_ltm",
      "label": "CROSS-SESSION LAYER",
      "x": 625,
      "y": 50,
      "w": 345,
      "h": 470,
      "at": 6
     }
    ]
   },
   "steps": [
    {
     "title": "The Agent forgets you when the chat ends",
     "short": "Problem",
     "tag": "PROBLEM",
     "body": [
      "Chapter 2 managed context inside one interaction, and in-context learning only works inside the current window. A user books a Tokyo flight, prefers window seats, is vegetarian and gives a United MileagePlus number. When the session ends, none of that carries over to the next one.",
      "Storing every utterance is no answer: unbounded accumulation wastes storage and drags down retrieval accuracy, and the logs hold personal data that must not leak. Yet a real assistant should do more than recall: when an international flight is booked, it should notice that the passport stored months ago is about to expire."
     ],
     "active": [
      "user",
      "traj",
      "e_conv"
     ]
    },
    {
     "title": "Remembering the user after the chat ends",
     "short": "Extraction",
     "tag": "TECHNIQUE",
     "body": [
      "Chapter 2 managed context inside one interaction. Persistent memory works at two scales: User Memory (personal, the Agent learns each user's preferences and needs) and a Knowledge Base (collective knowledge shared by all users). The first makes a “personal assistant who knows you”; the second makes a “domain expert”.",
      "User memory does not store every utterance. After a conversation ends, the framework makes one dedicated LLM call to extract what is worth keeping. In the book's example a user books a Tokyo flight, prefers window seats, is vegetarian, and gives a United MileagePlus number. Unlike in-context learning, which only works inside the current window, these facts outlive the session."
     ],
     "code": "Extracted memories:\n- User prefers window seats (preference)\n- User is vegetarian, needs special meals (dietary)\n- United MileagePlus number: 12345678 (loyalty)\n- User has travel plans to Tokyo (recent activity)",
     "key": "Extraction follows three rules at once. Selectivity drops short-lived detail like “the search returned 3 options”. Abstraction turns one window-seat choice into a lasting preference. Structure stores facts in fields that can be retrieved.",
     "active": [
      "user",
      "traj",
      "extract",
      "ltm",
      "e_conv",
      "e_ext",
      "e_facts"
     ],
     "badges": {
      "extract": "1 extra LLM call"
     },
     "problem": "When the session ends, which facts are worth keeping, and in what form?"
    },
    {
     "title": "What makes memory good? Three levels",
     "short": "Eval levels",
     "tag": "TECHNIQUE",
     "body": [
      "Set the yardstick first. LoCoMo (Long-term Conversational Memory) builds dialogues averaging about 300 turns across up to 35 sessions. It tests QA (single-hop, multi-hop, temporal, open-domain, adversarial), event summarization and multimodal dialogue. Drawing on LoCoMo, comparable benchmarks and commercial products, the author synthesizes eight capability categories: personal info retention, preference tracking, context switching, memory update, multi-session continuity, complex reasoning, temporal awareness and conflict resolution.",
      "The book's Agent-oriented three-level framework: Level 1, Basic Recall (“My membership number is 12345” comes back exactly). Level 2, Multi-Session Retrieval (a user with two cars says “schedule maintenance for my car”, so ask which one; canceling a “Los Angeles trip” must link the flights and hotels). Level 3, Proactive Service (when an international flight is booked, notice that the passport stored months ago is about to expire)."
     ],
     "key": "Level 3 is the real test of an assistant. It finds deep connections between memories that look unrelated and acts before anyone asks.",
     "active": [
      "eval",
      "e_eval",
      "traj"
     ],
     "badges": {
      "eval": "L1 · L2 · L3"
     },
     "problem": "Without a yardstick we can't tell whether a memory system actually helps the user."
    },
    {
     "title": "Experiment 3-1: scoring memory systems",
     "short": "Exp 3-1",
     "tag": "EXAMPLE",
     "body": [
      "The evaluation set has 20 test cases per level. Level 1 cases are usually a single session. Level 2 and 3 cases span multiple sessions across different times and entities, about 50 turns per case.",
      "The Agent under test builds memories from the first session, then revises them after each later session. From then on it sees only its memory, never the original history. Finally it answers a new user question from memory. An LLM-as-a-judge compares that answer with a reference answer to produce a reward score. Experiments 3-9 and 3-11 later reuse this set (the user-memory project)."
     ],
     "key": "The test is end to end. It scores whether the answers that come out of memory are correct, not whether the memory file looks good.",
     "active": [
      "eval",
      "traj",
      "extract",
      "ltm",
      "e_eval",
      "e_ext",
      "e_facts"
     ],
     "badges": {
      "ltm": "memory only",
      "traj": "~50 turns"
     },
     "problem": "To compare memory designs we need concrete multi-session test cases and a way to score the answers they produce."
    },
    {
     "title": "Where: trajectory vs long-term memory",
     "short": "Hierarchy",
     "tag": "TECHNIQUE",
     "body": [
      "Memory design has three independent dimensions: where to store it, how to store it, and what to store. Where: the Trajectory is the complete record of one Agent run (user messages, model replies, tool results). It is append-only, so events are added and never modified. The runtime context sent to the model may still be a compressed view of it.",
      "User Long-Term Memory is persistent across sessions and instances, typically bound to a user ID as key-value pairs. It holds preferences, interaction summaries and extracted facts, and the Agent reads and updates it through explicit tool calls. Some Agents also keep Business State, developer-defined task stages such as “needs clarification” or “awaiting payment”, which matters in event-driven designs (Chapter 6)."
     ],
     "key": "The trajectory is a log: raw, chronological, never rewritten. Long-term memory is an archive: distilled across sessions and repeatedly rewritten, merged and pruned.",
     "active": [
      "traj",
      "ltm",
      "state",
      "e_load",
      "e_state"
     ],
     "badges": {
      "traj": "log",
      "ltm": "archive"
     },
     "problem": "Where should memory live: in the raw record of one run, or in a store that outlives sessions?"
    },
    {
     "title": "How to store: four formats",
     "short": "4 formats",
     "tag": "TECHNIQUE",
     "body": [
      "Simple Notes: atomic facts like “User email: john@example.com”. O(1) and very cheap, but associations are lost. “Senior Engineer at TechCorp building a recommender” becomes three unrelated facts. Enhanced Notes: a full paragraph with context. Semantically rich, but redundant, hard to update, and long text is hard to retrieve.",
      "JSON Cards: a three-level Category → Subcategory → Key-Value structure (personal.contact.email, work.position.title). It supports partial updates, but the categories are rigid: “Python side projects on weekends” is at once a time, a technical and an activity preference. Advanced JSON Cards add backstory, person, relationship and a timestamp, shifting from information storage to knowledge management."
     ],
     "key": "Moving from Simple Notes to Advanced JSON Cards trades simplicity for expressiveness at every step.",
     "changes": [
      {
       "t": "+",
       "text": "Simple Notes: O(1), loses relations"
      },
      {
       "t": "+",
       "text": "Enhanced Notes: rich but redundant"
      },
      {
       "t": "+",
       "text": "JSON Cards: partial updates, rigid"
      },
      {
       "t": "+",
       "text": "Advanced Cards: backstory/person/relationship"
      }
     ],
     "active": [
      "ltm",
      "formats",
      "e_fmt"
     ],
     "badges": {
      "formats": "simple → advanced"
     },
     "problem": "Atomic facts lose their associations, while rich paragraphs are redundant and hard to update."
    },
    {
     "title": "Advanced JSON Cards: which Dr. Zhang?",
     "short": "Disambiguate",
     "tag": "EXAMPLE",
     "body": [
      "The same information can mean different things in different contexts. “Dr. Zhang” might be the user's own dentist or the user's father's cardiologist. Simple key-value storage cannot tell them apart. Backstory records why the fact was stored, and person plus relationship record who it is for. Then “arrange annual checkups for my family” can find every family member and their health history.",
      "Rule of thumb: use Advanced JSON Cards for critical, low-volume data (preferences, key relationships) and Simple Notes for large volumes of non-critical facts. In Experiment 3-2, Simple Notes passes most Level 1 cases at the lowest cost but frequently loses points on Level 2/3. Advanced Cards wins on disambiguation and cross-session association, but each post-session maintenance call is much slower and costlier."
     ],
     "code": "// illustrative memory card\n{ \"fact\": \"<doctor name>, <specialty>, <hospital>\",\n  \"person\": \"father\",\n  \"relationship\": \"father's doctor\",\n  \"backstory\": \"<why this fact was recorded>\",\n  \"timestamp\": \"...\" }",
     "key": "Most production systems are hybrids. Different kinds of information in the same Agent go to different formats.",
     "active": [
      "formats",
      "ltm"
     ],
     "badges": {
      "formats": "person · relationship"
     },
     "problem": "Simple key-value storage can't tell the user's dentist Dr. Zhang from the father's cardiologist."
    },
    {
     "title": "User as Code: executable memory",
     "short": "As code",
     "tag": "SOLUTION",
     "body": [
      "All four formats are text. They recall single facts well but leave aggregation, contradiction detection and constraint enforcement to the LLM's “mental arithmetic”. User as Code turns user state into typed, executable objects (PassportInfo, Trip) and writes rules as ordinary functions.",
      "It borrows the write-ahead log plus checkpoint idea. After each session, facts are appended to an append-only log, and the typed state is periodically rebuilt from the full log. Deterministic code can then count international trips in 2025 (=> 2), cross-check medications against allergy drug classes, and raise an alert whenever an international trip departs fewer than 180 days before passport expiry."
     ],
     "code": "def check():\n  for trip in state.trips:\n    if trip.is_international:\n      days = date_difference(state.passport.expiry_date,\n                             trip.departure_date)\n      if days < 180:\n        alert(\"passport expires too soon\", trip, days)",
     "key": "Representation and reasoning share one verifiable medium. The raw log stays as evidence, and the derived state can be queried and executed.",
     "active": [
      "ltm",
      "formats",
      "e_fmt"
     ],
     "badges": {
      "formats": "code: days<180 → alert"
     },
     "problem": "Text memories leave counting, contradiction checks and constraint rules to the LLM's mental arithmetic."
    },
    {
     "title": "What: episodic, semantic, procedural",
     "short": "Cognitive",
     "tag": "TECHNIQUE",
     "body": [
      "Cognitive science splits memory into Working Memory (the Agent's context window: the trajectory plus memories activated from long-term storage) and Long-Term Memory. Long-term memory has three types. Episodic: specific events (“booked an ANA flight to Tokyo next Friday”). Semantic: stable features abstracted over many interactions (“is vegetarian”, “prefers window seats”). Procedural: learned procedures (“search direct flights → confirm seat → use frequent-flyer number → order meal”).",
      "Three classification systems organize memory: the memory hierarchy answers where, storage format answers how, cognitive type answers what. They are orthogonal. A semantic preference can live in Simple Notes, and a procedure can live in an Advanced JSON Card."
     ],
     "key": "Working memory is a filtered, dynamic subset trimmed by relevance. The trajectory is the immutable full sequence. Both feed the current decision, but they are not the same thing.",
     "active": [
      "ltm",
      "traj",
      "e_load"
     ],
     "badges": {
      "ltm": "episodic · semantic · procedural",
      "traj": "working memory"
     },
     "problem": "What kinds of things must the Agent remember, and how do they relate to its context window?"
    },
    {
     "title": "Frameworks: Mem0 v2 → v3, Memobase",
     "short": "Mem0",
     "tag": "EXAMPLE",
     "body": [
      "Mem0 v2 (2025 paper) resolved conflicts at write time. An LLM extracted candidate facts, a vector search found nearby memories, and a second LLM picked ADD / UPDATE / DELETE / NOOP. “Lives in Beijing” was overwritten to “lives in Shanghai”. The store stayed concise, but a bad update could erase history for good, and each candidate cost a retrieval plus a second LLM call.",
      "Mem0 v3 (April 2026) does one extraction call, writes ADD only, and keeps both dated facts. At query time it resolves conflicts with hybrid retrieval: semantic + BM25 + entity matching + temporal ranking. Reported gains: LoCoMo 71.4 → 92.5 (+21.1), LongMemEval 67.8 → 94.4 (+26.6). Memobase takes another approach: configurable User Profile slots (topic → subtopic) plus a timeline Event Memory, with buffered batch extraction to amortize LLM cost."
     ],
     "changes": [
      {
       "t": "-",
       "text": "v2: UPDATE/DELETE at write time"
      },
      {
       "t": "+",
       "text": "v3: ADD-only, history preserved"
      },
      {
       "t": "~",
       "text": "Conflicts resolved at retrieval time"
      }
     ],
     "stats": [
      null,
      null,
      null,
      "92.5"
     ],
     "key": "Moving conflict resolution from write time to retrieval time keeps the evidence intact and lets several retrieval signals surface the current fact.",
     "active": [
      "extract",
      "ltm",
      "e_facts"
     ],
     "badges": {
      "ltm": "ADD-only",
      "extract": "1× extract"
     },
     "problem": "Resolving conflicts by overwriting at write time can erase history for good when an update is wrong."
    },
    {
     "title": "Compressing memory in three tiers",
     "short": "Compress",
     "tag": "SOLUTION",
     "body": [
      "Unbounded accumulation wastes storage and drags down retrieval accuracy. Tier 1 filters by importance score, built from access frequency, time decay, emotional intensity and uniqueness. A memory accessed 5 times, 3 days old, with a strong emotional marker and no duplicates scores high. One accessed once, 90 days old, with no emotion and three near-duplicates may drop below the threshold.",
      "Tier 2 clusters similar memories into a representative summary (“frequently asks about the weather, especially rain”) and archives the originals to secondary storage. Tier 3 abstracts episodes into semantic or procedural memory, for example learning from many shopping chats that the user “prefers cost-effective products and values user reviews”."
     ],
     "key": "Compression follows the cognitive types. Specific episodes are gradually distilled into general semantic and procedural knowledge.",
     "active": [
      "ltm",
      "consol",
      "e_consol"
     ],
     "badges": {
      "consol": "score → cluster → abstract"
     },
     "problem": "Unbounded accumulation wastes storage and drags down retrieval accuracy."
    },
    {
     "title": "Privacy: sanitize logs with a local model",
     "short": "Privacy",
     "tag": "PITFALL",
     "body": [
      "Personal data must power personalization without leaking into the LLM context or system logs. Experiment 3-3 runs Qwen3 0.6B locally through Ollama (switchable to qwen3:1.7b or 4b) for PII detection. Sending logs to a cloud API for sanitization would defeat the purpose, because the logs themselves are sensitive.",
      "It catches structured data (ID and bank card numbers), semi-structured data (addresses) and natural-language secrets (“My password is abc123”). It returns type, location and confidence as JSON Schema output. Compared with regex, it reaches over 95% recall with far fewer false positives. For very high throughput, regex filters the obvious patterns first and the LLM analyzes the rest."
     ],
     "key": "Sanitize before anything leaves your trust boundary. Let regex handle the cheap cases and a small local LLM handle the subtle ones.",
     "active": [
      "traj",
      "sanitize",
      "ltm",
      "e_logs",
      "e_clean"
     ],
     "badges": {
      "sanitize": ">95% recall"
     },
     "problem": "Logs may contain personal data, so sending them to a cloud API for sanitization would defeat the purpose."
    },
    {
     "title": "Recap: the user memory system",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "A post-session LLM call extracts selective, abstracted, structured facts. They are judged by a three-level framework (recall → multi-session → proactive), stored in a hierarchy (trajectory log vs long-term archive), in one of four formats or as executable code, and classified as episodic, semantic or procedural.",
      "Frameworks like Mem0 (ADD-only plus hybrid retrieval) and Memobase (profiles plus events) cover parts of this design space. Tiered compression keeps memory bounded, and local sanitization keeps it private. The open problem is retrieval: with thousands of memories, how do you find the right few? That is what RAG answers next."
     ],
     "key": "Where, how and what to store are independent choices. Retrieval is the next bottleneck.",
     "active": [
      "user",
      "traj",
      "extract",
      "ltm",
      "formats",
      "consol",
      "sanitize",
      "eval"
     ],
     "pst": [
      [
       "Facts vanish when the session ends",
       "Post-session extraction LLM call"
      ],
      [
       "Is the memory any good?",
       "3 levels: recall, multi-session, proactive"
      ],
      [
       "Need a concrete test to compare designs",
       "End-to-end eval from memory only"
      ],
      [
       "Where to keep it",
       "Trajectory log vs long-term archive"
      ],
      [
       "Facts lose relations or bloat",
       "Four formats, hybrid by data type"
      ],
      [
       "Which Dr. Zhang?",
       "Advanced JSON Cards: person, relationship"
      ],
      [
       "LLM mental arithmetic on memory",
       "User as Code: typed state + rules"
      ],
      [
       "Overwrites erase history",
       "ADD-only, resolve at retrieval (Mem0 v3)"
      ],
      [
       "Memory grows without bound",
       "Score → cluster → abstract"
      ],
      [
       "PII leaks via logs",
       "Small local LLM sanitizer, regex prefilter at scale"
      ]
     ]
    }
   ],
   "pst": true
  },
  {
   "id": "3.2",
   "title": "RAG Basics: Knowledge Pipeline",
   "subtitle": "Retrieve the right fragments, inject them into context, and let the LLM answer from evidence instead of stale weights.",
   "minutes": 18,
   "level": "Intermediate",
   "pages": "106-115",
   "stats": [
    {
     "icon": "scissors",
     "label": "CHUNK TOKENS",
     "value": "256-1024"
    },
    {
     "icon": "git-branch",
     "label": "RETRIEVERS",
     "value": "2"
    },
    {
     "icon": "merge",
     "label": "RRF k",
     "value": "60"
    },
    {
     "icon": "filter",
     "label": "RERANK TOP-N",
     "value": "50"
    }
   ],
   "learn": [
    "The RAG flow: retrieve → augment → generate, with a retriever and a generator",
    "Chunking strategies and the chunk size and overlap trade-off",
    "Dense embeddings, cosine similarity and ANN indexes (ANNOY vs HNSW)",
    "Sparse retrieval from TF-IDF to BM25, with a worked example",
    "Hybrid retrieval with RRF fusion, cross-encoder reranking, and recall@k / MRR / nDCG"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "query",
      "label": "User Query",
      "sub": "\"Refund process\"",
      "icon": "message-square",
      "kind": "user",
      "x": 105,
      "y": 420
     },
     {
      "id": "dense",
      "label": "Dense\nIndex",
      "sub": "vectors · cosine",
      "icon": "binary",
      "kind": "model",
      "shape": "cyl",
      "x": 490,
      "y": 110,
      "at": 2
     },
     {
      "id": "sparse",
      "label": "Sparse\nIndex",
      "sub": "BM25 · inverted",
      "icon": "search",
      "kind": "data",
      "shape": "cyl",
      "x": 490,
      "y": 300,
      "at": 2
     },
     {
      "id": "fusion",
      "label": "RRF Fusion",
      "sub": "rank-based merge",
      "icon": "merge",
      "kind": "process",
      "x": 680,
      "y": 205,
      "w": 120,
      "at": 2
     },
     {
      "id": "rerank",
      "label": "Reranker",
      "sub": "cross-encoder",
      "icon": "filter",
      "kind": "eval",
      "x": 875,
      "y": 205,
      "w": 120,
      "at": 2
     },
     {
      "id": "llm",
      "label": "LLM",
      "sub": "augment + generate",
      "icon": "brain",
      "kind": "llm",
      "x": 875,
      "y": 420
     },
     {
      "id": "docs",
      "label": "Documents",
      "sub": "policies, statutes",
      "icon": "file-text",
      "kind": "context",
      "shape": "doc",
      "x": 105,
      "y": 140,
      "at": 4
     },
     {
      "id": "chunk",
      "label": "Chunker",
      "sub": "split + overlap",
      "icon": "scissors",
      "kind": "process",
      "x": 290,
      "y": 140,
      "at": 4
     },
     {
      "id": "metrics",
      "label": "Metrics",
      "sub": "recall@k · MRR · nDCG",
      "icon": "bar-chart-3",
      "kind": "eval",
      "x": 680,
      "y": 420,
      "w": 120,
      "at": 12
     }
    ],
    "edges": [
     {
      "id": "e_qd",
      "from": "query",
      "to": "dense",
      "label": "embed query",
      "at": 2
     },
     {
      "id": "e_qs",
      "from": "query",
      "to": "sparse",
      "label": "keywords",
      "at": 2
     },
     {
      "id": "e_df",
      "from": "dense",
      "to": "fusion",
      "at": 2
     },
     {
      "id": "e_sf",
      "from": "sparse",
      "to": "fusion",
      "at": 2
     },
     {
      "id": "e_fr",
      "from": "fusion",
      "to": "rerank",
      "label": "pool",
      "at": 2
     },
     {
      "id": "e_rl",
      "from": "rerank",
      "to": "llm",
      "label": "top-k",
      "at": 2
     },
     {
      "id": "e_dc",
      "from": "docs",
      "to": "chunk",
      "at": 4
     },
     {
      "id": "e_cd",
      "from": "chunk",
      "to": "dense",
      "label": "embed",
      "at": 4
     },
     {
      "id": "e_cs",
      "from": "chunk",
      "to": "sparse",
      "label": "index",
      "at": 4
     },
     {
      "id": "e_mf",
      "from": "metrics",
      "to": "fusion",
      "label": "evaluate",
      "style": "dashed",
      "at": 12
     }
    ],
    "groups": [
     {
      "id": "g_off",
      "label": "OFFLINE INDEXING",
      "x": 30,
      "y": 60,
      "w": 340,
      "h": 150,
      "at": 4
     },
     {
      "id": "g_ret",
      "label": "FUSE + RERANK",
      "x": 605,
      "y": 140,
      "w": 360,
      "h": 130,
      "at": 10
     }
    ]
   },
   "steps": [
    {
     "title": "Answers from stale weights, not evidence",
     "short": "Problem",
     "tag": "PROBLEM",
     "body": [
      "Training data has a cutoff, and a general model never saw your company's documents. Asked “I bought something and want a refund. What's the process?”, it can only answer from what it memorized, not from the actual policy (full refund within 7 days, order number required, processed in 3-5 business days).",
      "A legal question like “What sentence applies to intentional homicide?” needs the exact provision, not whatever the model happens to recall. The right fragment has to be found among many documents and put in front of the model."
     ],
     "active": [
      "query",
      "llm"
     ]
    },
    {
     "title": "RAG = retriever + generator",
     "short": "RAG idea",
     "tag": "TECHNIQUE",
     "body": [
      "Retrieval-Augmented Generation combines an LLM's reasoning with the breadth and freshness of an external knowledge base. Training data has a cutoff, but the knowledge base can be updated at any time. A RAG system has two parts: a retriever that finds relevant fragments, and a generator (usually an LLM) that answers using them as context.",
      "Company example: “I bought something and want a refund. What's the process?” The retriever returns the refund policy (full refund within 7 days, order number required, processed in 3-5 business days) and the refund steps. The LLM composes the answer from them."
     ],
     "code": "results = retriever.search(\"Refund process\", top_k=2)\nanswer = llm.generate(\n  system=\"You are a customer service assistant.\",\n  context=results,\n  question=\"Refund process\")",
     "key": "Core flow: retrieve relevant fragments → inject them into context → the LLM answers from that context.",
     "active": [
      "query",
      "dense",
      "llm",
      "e_qd"
     ],
     "dim": [
      "sparse",
      "fusion",
      "rerank"
     ],
     "badges": {
      "llm": "generator",
      "dense": "retriever"
     },
     "problem": "The model's knowledge stops at its training cutoff and lacks the company's own policies."
    },
    {
     "title": "Retrieve, augment, generate",
     "short": "Query flow",
     "tag": "EXAMPLE",
     "body": [
      "Follow a legal question through the pipeline. (1) User query: “What sentence applies to intentional homicide?” (2) Retrieval: dense retrieval + BM25 returns the top-K text chunks. (3) Augment: query plus retrieved results form one prompt. (4) Generate: the LLM synthesizes an answer.",
      "The retrieved chunk is Article 232 of the Criminal Law: death, life imprisonment, or not less than 10 years. If circumstances are minor, 3 to 10 years. The answer cites the provision directly rather than relying on whatever the model memorized."
     ],
     "key": "The answer is only as good as what retrieval brings into the context. The rest of this lesson is about getting that step right.",
     "active": [
      "query",
      "dense",
      "sparse",
      "fusion",
      "rerank",
      "llm",
      "e_qd",
      "e_qs",
      "e_df",
      "e_sf",
      "e_fr",
      "e_rl"
     ],
     "badges": {
      "llm": "cites Art. 232"
     },
     "problem": "How does one question travel through retrieval, augmentation and generation?"
    },
    {
     "title": "Chunking: three strategies",
     "short": "Chunking",
     "tag": "TECHNIQUE",
     "body": [
      "Before anything can be retrieved, an offline step cuts documents into chunks. Two reasons: embedding models limit input length, and one vector for a whole document mixes topics so it represents none of them well. Also, retrieval should inject only the relevant part. Oversized fragments waste the window and dilute attention.",
      "Fixed-size: cut every N tokens (e.g. 512) with 50-100 tokens of overlap. Simple and predictable, but it ignores structure and can split a paragraph, code block or table in half. Recursive / structure-aware: cut on headings, then paragraphs, then sentences, falling back to smaller boundaries. This is the most common production default and suits Markdown and HTML. Semantic: split where embedding similarity between adjacent sentences drops sharply. Better chunks, at the cost of extra embedding compute."
     ],
     "key": "Recursive, structure-aware chunking is the usual default. Use semantic chunking when chunk quality is worth the extra embedding cost.",
     "active": [
      "docs",
      "chunk",
      "e_dc",
      "e_cd",
      "e_cs"
     ],
     "badges": {
      "chunk": "fixed · recursive · semantic"
     },
     "problem": "Whole documents exceed embedding limits, blur several topics into one vector and waste the window."
    },
    {
     "title": "Chunk size trade-off, and the flaw it leaves",
     "short": "Chunk size",
     "tag": "PITFALL",
     "body": [
      "Too small, and a chunk lacks information. “The company's revenue grew by 3%”: which company, which quarter? Too large, and a chunk mixes topics, its vector gets diluted, accuracy falls, and hits drag in irrelevant text.",
      "A common starting point is 256-1024 tokens per chunk with 10-20% overlap, then tune on measured retrieval quality. Whatever the strategy, chunking cuts a fragment off from its original context: who “the company” is, which report the passage came from. That inherent flaw is what Contextual Retrieval addresses later in the chapter."
     ],
     "key": "Start at 256-1024 tokens with 10-20% overlap, then tune by measurement. Remember that every chunk loses its surrounding context.",
     "active": [
      "chunk"
     ],
     "badges": {
      "chunk": "256-1024 tok, 10-20%"
     },
     "problem": "Too small a chunk lacks information, too large dilutes its vector, and every chunk loses its surroundings."
    },
    {
     "title": "Dense embeddings and cosine similarity",
     "short": "Dense",
     "tag": "TECHNIQUE",
     "body": [
      "An embedding turns text into a vector so that similar meanings land close together in vector space, like cities on a map. The classic example is king − man + woman ≈ queen. “Dense” means every dimension has a value. Real models use 768 or more dimensions.",
      "Closeness is measured by cosine similarity, the angle between vectors. It compares direction (meaning), not magnitude (length or frequency), so two documents with the same content but different lengths still match. Worked example in 3D: “How to raise a cat” A=(0.9,0.5,0.1), “Cat care guide” B=(0.8,0.6,0.1), “Stock investment strategy” C=(0.1,0.1,0.9). cos(A,B) ≈ 0.99 and cos(A,C) ≈ 0.25."
     ],
     "code": "cos(θ) = (A·B) / (|A| × |B|)\nA·B = 0.9×0.8 + 0.5×0.6 + 0.1×0.1 = 1.03\ncos(A,B) ≈ 0.99   # very similar\ncos(A,C) ≈ 0.25   # very different",
     "key": "Dense retrieval finds content with the same meaning even when it uses different words.",
     "active": [
      "dense",
      "e_qd",
      "e_cd"
     ],
     "badges": {
      "dense": "cos ≈ 0.99"
     },
     "problem": "How do we find passages with the same meaning when they use different words?"
    },
    {
     "title": "Context-aware vectors and ANN indexes",
     "short": "ANN",
     "tag": "TECHNIQUE",
     "body": [
      "Word2Vec (2013, 300-dim) gives each word one static vector, so “bank” is the same in “river bank” and “investment bank”. Context-aware models (BERT 2018, 768-dim; Sentence-BERT 2019; BGE-M3 2024, 1024-dim, multilingual, long text) use self-attention, so “apple” gets different vectors in “Apple releases a new product” and “two pounds of apples”. BERT is limited to 512 input tokens.",
      "With millions of vectors, comparing every one to the query is too slow. Approximate Nearest Neighbor indexes solve this (Experiment 3-4). ANNOY (tree-based) builds fast with low memory but needs a full rebuild on change, so it suits static data. HNSW (graph-based, layered from sparse long-range links down to a dense full layer, O(log N) queries) has very high accuracy and supports incremental inserts, at the cost of more memory and slower builds."
     ],
     "key": "Choosing the index matters as much as choosing the embedding model. ANNOY suits static corpora, HNSW suits dynamic ones.",
     "active": [
      "dense"
     ],
     "badges": {
      "dense": "HNSW / ANNOY"
     },
     "problem": "Static word vectors confuse the senses of 'bank', and comparing millions of vectors one by one is too slow."
    },
    {
     "title": "Sparse retrieval: TF-IDF → BM25",
     "short": "BM25",
     "tag": "TECHNIQUE",
     "body": [
      "Sparse vectors are huge and mostly zero. Only the words a document contains are non-zero. They grow out of the Bag of Words model, which ignores word order (“cat chases dog” = “dog chases cat”). TF-IDF rewards terms that are frequent in a document but rare in the corpus. If 60 of 100 articles contain “model” but only 3 contain “distillation”, the rarer word is more telling.",
      "BM25 fixes TF-IDF's two weaknesses. k1 saturates term frequency, so 10 occurrences give less than twice the score of 5. b normalizes for document length, so long documents don't win just by being long. Its IDF variant ln((N−df+0.5)/(df+0.5)) goes negative for terms in more than half the documents, so implementations clamp it to a floor. Lookups use an inverted index (word → documents), like the term index at the back of a book."
     ],
     "code": "Score(Q,D) = Σ IDF(qi) · TF·(k1+1)\n            / (TF + k1·(1 − b + b·|D|/avgdl))",
     "key": "BM25 is exact keyword matching, weighted by how rare a term is, with saturation and length normalization.",
     "active": [
      "sparse",
      "e_qs",
      "e_cs"
     ],
     "badges": {
      "sparse": "k1 · b · IDF"
     },
     "problem": "Identifiers and rare terms need exact keyword matching that isn't fooled by term frequency or document length."
    },
    {
     "title": "BM25 by hand: “model distillation”",
     "short": "BM25 calc",
     "tag": "EXAMPLE",
     "body": [
      "Experiment 3-5 builds BM25 from scratch with full logging (N=10, k1=1.5, b=0.75, avgdl=250). “model” appears in 3 docs (IDF 0.76) and “distillation” in 2 (IDF 1.22). In doc_1, “distillation” has lower TF (3) than “model” (5) but contributes more (2.15 vs 1.52) because it is rarer.",
      "doc_1 matches both terms and leads by a wide margin. The strength: exact matches on identifiers and proper names. The weakness: no synonyms. A query term only matches documents that contain that exact word."
     ],
     "code": "\"model\"        df=3 IDF=0.76  doc_1 1.52 doc_3 0.82 doc_7 1.68\n\"distillation\" df=2 IDF=1.22  doc_1 2.15 doc_5 1.22\nRanking: doc_1 (3.67) > doc_7 (1.68)\n         > doc_5 (1.22) > doc_3 (0.82)",
     "key": "Rare terms dominate, and hits on several query terms add up. That is the core logic of BM25.",
     "active": [
      "sparse"
     ],
     "badges": {
      "sparse": "doc_1 = 3.67"
     },
     "problem": "How do rare terms and hits on several query terms actually add up in a BM25 score?"
    },
    {
     "title": "Hybrid retrieval and RRF fusion",
     "short": "Hybrid",
     "tag": "SOLUTION",
     "body": [
      "Each method has blind spots. Dense retrieval may miss exact keywords: “HTTP-403” returns generic “server error” discussions. Sparse retrieval misses synonyms: “kitty” won't find documents that only say “cat”. Hybrid retrieval runs both in parallel and merges the results.",
      "The difficulty is that the scores aren't comparable: cosine is roughly 0-1, BM25 can run from 0 to tens. Reciprocal Rank Fusion ignores raw scores and uses only ranks: score = Σ 1/(k + rank), with k often 60 to soften the gaps between top positions. It is simple and robust, but it throws away the relevance signal in the original scores."
     ],
     "code": "RRF(d) = Σ_over_lists 1 / (60 + rank_list(d))",
     "key": "Fusion turns two result lists that can't be compared directly into one candidate pool, using ranks instead of scores.",
     "active": [
      "query",
      "dense",
      "sparse",
      "fusion",
      "e_qd",
      "e_qs",
      "e_df",
      "e_sf"
     ],
     "badges": {
      "dense": "kitty ≈ cat",
      "sparse": "exact \"kitty\""
     },
     "problem": "Dense retrieval misses exact keywords like “HTTP-403”; sparse retrieval misses synonyms like “kitty” for “cat”."
    },
    {
     "title": "Neural reranking: the cross-encoder",
     "short": "Rerank",
     "tag": "SOLUTION",
     "body": [
      "Retrieval uses a bi-encoder: query and document are embedded separately and compared with vector arithmetic. That is fast enough for screening huge collections but shallow. A cross-encoder concatenates the query and a candidate into one input and compares them word by word, so it is much slower and much more accurate. It scores the top N (say 50) of the fused pool. Example: BAAI/bge-reranker-v2-m3.",
      "Analogy: the bi-encoder is a recruiter skimming resumes, and the cross-encoder is an interviewer talking with each candidate. Reranking does not replace fusion. Fusion builds the candidate pool, and reranking re-orders it. In Experiment 3-6, rank-change stats show the reranker promoting relevant documents that either single method had ranked too low."
     ],
     "key": "No single retrieval strategy is reliable everywhere. Dense + sparse + rerank is the production recipe.",
     "active": [
      "fusion",
      "rerank",
      "llm",
      "e_fr",
      "e_rl"
     ],
     "badges": {
      "rerank": "top-50 → top-k"
     },
     "problem": "Bi-encoder retrieval is fast but shallow, so relevant documents can sit too low in the fused pool."
    },
    {
     "title": "Measuring retrieval quality",
     "short": "Metrics",
     "tag": "TECHNIQUE",
     "body": [
      "Tuning a multi-stage pipeline needs a test query set with annotated answers. recall@k: the share of queries whose correct document appears in the top k. This matches RAG's core need, because if the document reaches the context the LLM has a chance to use it. (The book's definition is really the hit rate / success@k, in line with Anthropic's reporting.) MRR: the mean of 1/rank of the first hit, so rank 1 scores 1 and rank 10 scores 0.1. nDCG: rank-discounted quality of the whole list.",
      "Industry reports also cite retrieval failure rate: the share of queries where the correct information is missing from the top-20 results."
     ],
     "key": "Measure first with recall@k (were the right documents found?). Use MRR and nDCG to check the ordering.",
     "active": [
      "metrics",
      "fusion",
      "rerank",
      "e_mf"
     ],
     "badges": {
      "metrics": "recall@k"
     },
     "problem": "A multi-stage pipeline can't be tuned without knowing whether the right documents were found."
    },
    {
     "title": "Recap: the RAG pipeline",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "Offline: chunk documents (recursive by default, 256-1024 tokens, 10-20% overlap) and index them twice, once as dense vectors (context-aware embeddings, HNSW/ANNOY) and once as sparse BM25 terms (inverted index).",
      "Online: query both indexes in parallel, fuse with RRF (k≈60), rerank the top ~50 with a cross-encoder, then inject the top-k into the LLM prompt. Evaluate with recall@k, MRR and nDCG. Chunking's loss of context remains, and the next lesson fixes it."
     ],
     "key": "chunk → dense + sparse → fuse → rerank → generate, measured by recall@k.",
     "active": [
      "docs",
      "chunk",
      "dense",
      "sparse",
      "fusion",
      "rerank",
      "llm",
      "query",
      "metrics"
     ],
     "pst": [
      [
       "Stale weights, no company knowledge",
       "RAG: retriever + generator"
      ],
      [
       "Documents too big to embed or inject",
       "Recursive, structure-aware chunking"
      ],
      [
       "Chunks too small or too large",
       "256-1024 tokens, 10-20% overlap, tune"
      ],
      [
       "Same meaning, different words",
       "Dense embeddings + cosine similarity"
      ],
      [
       "Millions of vectors too slow",
       "ANN index: ANNOY static, HNSW dynamic"
      ],
      [
       "Exact terms and rare words",
       "Sparse BM25 with inverted index"
      ],
      [
       "Each method has blind spots",
       "Hybrid retrieval fused with RRF"
      ],
      [
       "Shallow first-stage ranking",
       "Cross-encoder reranking of top ~50"
      ],
      [
       "Can't tune what you can't measure",
       "recall@k, MRR, nDCG"
      ]
     ]
    }
   ],
   "pst": true
  },
  {
   "id": "3.3",
   "title": "Beyond Flat Text: Knowledge Org.",
   "subtitle": "Retrieval over raw fragments is like reading a novel through random dictionary entries. Spend compute at index time to build structure.",
   "minutes": 24,
   "level": "Advanced",
   "pages": "115-130",
   "stats": [
    {
     "icon": "trending-up",
     "label": "CR + BM25 FAILS",
     "value": "-49%"
    },
    {
     "icon": "filter",
     "label": "CR + RERANK FAILS",
     "value": "-67%"
    },
    {
     "icon": "layers",
     "label": "L1 OVERVIEW",
     "value": "~2k tok"
    },
    {
     "icon": "calculator",
     "label": "CR INDEX COST",
     "value": "$1/M tok"
    }
   ],
   "learn": [
    "Why naive RAG fails on counting and boundary questions, and why the fix is at index time",
    "RAPTOR trees vs GraphRAG entity graphs vs OpenViking's filesystem paradigm",
    "How to update knowledge: Proposer/Reviewer PRs and periodic full reorganization",
    "Agentic RAG with ReAct, and Contextual Retrieval prefixes",
    "The two-tier memory architecture for proactive service, plus knowledge discovery and multimodal memory"
   ],
   "diagram": {
    "nodes": [
     {
      "id": "raw",
      "label": "Raw Evidence",
      "sub": "docs · chats · tickets",
      "icon": "archive",
      "kind": "data",
      "shape": "cyl",
      "x": 105,
      "y": 100
     },
     {
      "id": "idx",
      "label": "Serving\nIndex",
      "sub": "derived, rebuildable",
      "icon": "database",
      "kind": "memory",
      "shape": "cyl",
      "x": 360,
      "y": 290
     },
     {
      "id": "agent",
      "label": "Agent",
      "sub": "LLM / ReAct loop",
      "icon": "bot",
      "kind": "llm",
      "x": 640,
      "y": 290
     },
     {
      "id": "raptor",
      "label": "RAPTOR Tree",
      "sub": "recursive summaries",
      "icon": "git-branch",
      "kind": "process",
      "x": 360,
      "y": 100,
      "at": 2
     },
     {
      "id": "graph",
      "label": "GraphRAG",
      "sub": "entity triples",
      "icon": "network",
      "kind": "process",
      "x": 600,
      "y": 100,
      "at": 3
     },
     {
      "id": "fs",
      "label": "Filesystem\nL0/L1/L2",
      "sub": "viking:// URIs",
      "icon": "folder",
      "kind": "process",
      "x": 840,
      "y": 100,
      "at": 4
     },
     {
      "id": "proposer",
      "label": "Proposer\nAgent",
      "sub": "diff on branch",
      "icon": "git-branch",
      "kind": "tool",
      "x": 105,
      "y": 290,
      "at": 5
     },
     {
      "id": "reviewer",
      "label": "Reviewer\nAgent",
      "sub": "checks raw evidence",
      "icon": "shield",
      "kind": "eval",
      "x": 105,
      "y": 460,
      "at": 5
     },
     {
      "id": "cards",
      "label": "JSON Cards",
      "sub": "resident overview",
      "icon": "notebook-pen",
      "kind": "memory",
      "x": 640,
      "y": 460,
      "at": 10
     }
    ],
    "edges": [
     {
      "id": "e_naive",
      "from": "raw",
      "to": "idx",
      "label": "raw chunks"
     },
     {
      "id": "e_topk",
      "from": "idx",
      "to": "agent",
      "label": "top-k"
     },
     {
      "id": "e_rap",
      "from": "raw",
      "to": "raptor",
      "label": "cluster+summarize",
      "at": 2,
      "bend": -90
     },
     {
      "id": "e_rapi",
      "from": "raptor",
      "to": "idx",
      "at": 2
     },
     {
      "id": "e_gi",
      "from": "graph",
      "to": "idx",
      "label": "triples",
      "at": 3
     },
     {
      "id": "e_fs",
      "from": "fs",
      "to": "agent",
      "label": "L0 → L1 → L2",
      "at": 4
     },
     {
      "id": "e_prop",
      "from": "raw",
      "to": "proposer",
      "label": "new evidence",
      "at": 5
     },
     {
      "id": "e_pr",
      "from": "proposer",
      "to": "reviewer",
      "label": "PR diff",
      "bend": -40,
      "at": 5
     },
     {
      "id": "e_rej",
      "from": "reviewer",
      "to": "proposer",
      "label": "reject",
      "style": "dashed",
      "bend": -40,
      "at": 5
     },
     {
      "id": "e_merge",
      "from": "reviewer",
      "to": "idx",
      "label": "merge → rebuild",
      "at": 5,
      "bend": 25
     },
     {
      "id": "e_search",
      "from": "agent",
      "to": "idx",
      "label": "re-query",
      "style": "dashed",
      "bend": 50,
      "at": 7
     },
     {
      "id": "e_cards",
      "from": "cards",
      "to": "agent",
      "label": "always in context",
      "at": 10
     }
    ],
    "groups": [
     {
      "id": "g_org",
      "label": "KNOWLEDGE ORGANIZATION",
      "x": 275,
      "y": 45,
      "w": 660,
      "h": 115,
      "at": 2
     },
     {
      "id": "g_upd",
      "label": "UPDATE LOOP",
      "x": 25,
      "y": 235,
      "w": 160,
      "h": 290,
      "at": 5
     }
    ]
   },
   "steps": [
    {
     "title": "Why naive RAG is nowhere near enough",
     "short": "Problem",
     "tag": "PROBLEM",
     "body": [
      "Case 1: the knowledge base holds 100 cat documents, 90 black and 10 white. Asked “What is the ratio?”, top-k = 20 retrieves a partial sample (say 15 black, 3 white) and the model answers wrongly. One pre-generated summary, “100 cats: 90 black (90%), 10 white (10%)”, answers it in a single hit.",
      "Case 2: an Xfinity support archive where each ticket records one outcome (Veteran John approved, Doctor Sarah approved, Teacher Mike rejected). A nurse asks “am I eligible?” Three things go wrong. Nearest-neighbor bias: nurse ≈ doctor, so it says yes. Missing boundary semantics: no single ticket says “only X qualify”, and a larger k can't fix that. Missing completeness signals: the model can't tell it hasn't seen everything. The fix is an offline rule card covering service members, veterans and licensed medical professionals including nurses, but not teachers."
     ],
     "key": "Attention is similarity-based soft retrieval, not a summarizing engine. Invest compute at indexing time to extract, abstract and structure knowledge.",
     "active": [
      "raw",
      "idx",
      "agent",
      "e_naive",
      "e_topk"
     ],
     "badges": {
      "agent": "sees 15:3, wrong",
      "idx": "top-20"
     }
    },
    {
     "title": "RAPTOR: a tree of recursive summaries",
     "short": "RAPTOR",
     "tag": "SOLUTION",
     "body": [
      "Structured indexing has an LLM organize knowledge before indexing it. More compute up front buys better retrieval. RAPTOR (Recursive Abstractive Processing for Tree-Organized Retrieval) splits documents into leaf chunks, clusters similar leaves (like sorting library books by topic), writes a parent summary for each cluster, and recurses up to a global root summary.",
      "Example: leaves “SSE2 supports 128-bit integer operations” and “SSE4.1 adds string comparison instructions” cluster under the parent “Evolution of x86 SIMD Instruction Sets”. Retrieval can work at any level of abstraction, giving precise answers to detail questions and a real grasp of macro concepts."
     ],
     "key": "RAPTOR is good at drilling down from a concept to its details: macro summary → micro leaf.",
     "active": [
      "raw",
      "raptor",
      "idx",
      "e_rap",
      "e_rapi"
     ],
     "badges": {
      "raptor": "leaves → root"
     },
     "problem": "Top-k fragments can't answer questions that need a summary of the whole collection."
    },
    {
     "title": "GraphRAG: entities, relations, multi-hop",
     "short": "GraphRAG",
     "tag": "SOLUTION",
     "body": [
      "GraphRAG uses an LLM to extract entities and relationships as subject-predicate-object triples, then runs community detection to find tight clusters and summarize them. It is strong in two ways. Multi-hop reasoning: “address of the hospital where my dentist works” traverses User → Dr. Zhang-A → Renai Stomatology Hospital → Address. Entity disambiguation: Dr. Zhang-A (Dentistry) and Dr. Zhang-B (Cardiology) are distinct nodes, so no extra reasoning is needed. This differs from word-sense disambiguation like “bank”.",
      "Its limit: triples degrade meaning. “If it rains next week, I'll cancel my beach trip and go to the museum” becomes (user, plans, beach trip) and (user, has backup plan, museum trip), and the condition is lost. Recommended practice: keep core information in natural language plus metadata, and use graphs as a specialized index for medical, legal or family-relationship domains."
     ],
     "key": "Use structured indexing for cross-document synthesis or multi-level navigation. For “find the fragment” queries like “what is the refund policy?”, hybrid retrieval is enough and cheaper.",
     "active": [
      "graph",
      "idx",
      "e_gi"
     ],
     "badges": {
      "graph": "Dr. Zhang-A ≠ B"
     },
     "problem": "Questions that hop across entities, or two different Dr. Zhangs, defeat flat fragment retrieval."
    },
    {
     "title": "The filesystem paradigm (OpenViking)",
     "short": "Filesystem",
     "tag": "TECHNIQUE",
     "body": [
      "ByteDance Volcano Engine's OpenViking maps all context into a virtual filesystem: viking://resources/ (external knowledge), viking://user/memories/ (preferences), viking://agent/skills and agent/memories. On write, each resource is distilled into L0 Summary (~100 tokens, for judging relevance), L1 Overview (~2,000 tokens, for planning) and L2 Full Text (loaded only when needed). Each directory gets .abstract and .overview files. If L0 is irrelevant, L1 and L2 are never loaded. This mirrors the progressive disclosure of Skills from Chapter 2.",
      "Markdown plain text plus Git means humans can read and fix the knowledge, with versioning and rollback. The easy-to-miss requirement is horizontal links. Organize it like Wikipedia, with cross-links, entry pages and index pages. Many models don't add links unprompted, so the writing prompt must require retrieving and linking related entries and updating the directory index."
     ],
     "code": "viking://\n├── resources/        # docs, codebases, web pages\n├── user/memories/    # preferences, habits\n└── agent/\n    ├── skills/\n    └── memories/",
     "key": "Summaries stay resident and full text loads on demand. Without cross-links, a pile of files can't be navigated.",
     "active": [
      "fs",
      "agent",
      "e_fs"
     ],
     "badges": {
      "fs": "L0 100 · L1 2k tok"
     },
     "problem": "Loading full documents just to judge relevance wastes context, and a pile of files can't be navigated."
    },
    {
     "title": "Incremental updates as Pull Requests",
     "short": "PR updates",
     "tag": "SOLUTION",
     "body": [
      "Treat the knowledge base like a codebase and every change like a PR, in Git with diffs, history and one-click rollback. No model writes directly to main or to the online index. (1) The Proposer Agent retrieves related knowledge and proposes the smallest complete diff, keeping links, temporal metadata and evidence references. (2) The Reviewer Agent independently checks every claim against the raw evidence and rejects with actionable, line-specific feedback. (3) They iterate under a max-iteration or cost budget, then escalate to a human. (4) After merge, CI runs and the affected chunks and indexes are rebuilt incrementally.",
      "Keep three layers separate: raw evidence (append-only), knowledge (Markdown or code, the source of truth) and serving (indexes derived from a merged version). Both roles must be real Agents with search, diff and test tools, scoped to the authorized tenant. Prefer models of similar strength from different families (Claude + GPT, DeepSeek + Kimi) and enforce permissions: the Proposer writes to a branch only."
     ],
     "key": "The index is a reproducible derivative. The reviewed knowledge in Git is the source of truth.",
     "active": [
      "raw",
      "proposer",
      "reviewer",
      "idx",
      "e_prop",
      "e_pr",
      "e_rej",
      "e_merge"
     ],
     "badges": {
      "reviewer": "different model family"
     },
     "problem": "A model writing straight into the knowledge base or online index can corrupt it with no review or rollback."
    },
    {
     "title": "Periodic reorganization, retirement, tenancy",
     "short": "Reorganize",
     "tag": "SOLUTION",
     "body": [
      "Locally correct updates still add up to global mess: scattered facts, old and new claims side by side, summaries drifting from evidence. Periodic full reorganization (Chapter 9's “sleep learning” applied to knowledge) does three things. (1) Deduplicate, retire and merge, rebuilding links and indexes. (2) Return to the raw data and verify against it, keeping a coverage checklist so batching doesn't turn into sampling. (3) Resolve conflicts by finding when each claim applies (time, subject, region). If evidence is insufficient, keep the conflict and flag it. The output still goes through a Proposer → heterogeneous Reviewer PR, then the system replays retrieval tests.",
      "Retire obsolete content using version numbers and effective/expiry dates on chunks. With multiple users, retrieval must filter on the caller's permissions, and tenants' vector indexes must be isolated. Once sensitive text reaches the LLM context, you can't guarantee it stays out of the answer."
     ],
     "key": "Run reorganization on a schedule (weekly or monthly) or when new-entry count, conflict count or retrieval quality crosses a threshold. Apply permission filtering in the retrieval layer.",
     "active": [
      "proposer",
      "reviewer",
      "idx",
      "raw",
      "e_merge",
      "e_pr"
     ],
     "badges": {
      "idx": "rebuild + replay tests"
     },
     "problem": "Locally correct updates add up to global mess: scattered facts, old and new claims, drifting summaries."
    },
    {
     "title": "Agentic RAG: retrieval becomes a tool",
     "short": "Agentic RAG",
     "tag": "TECHNIQUE",
     "body": [
      "Traditional RAG is a one-way pipeline: one library search, then write the report. Agentic RAG wraps knowledge_base_search as a tool inside a ReAct Think → Act → Observe loop. The Agent picks keywords, searches, judges whether the results are enough, refines the query or calls other tools, and synthesizes only when it has enough.",
      "Experiment 3-8 (Chinese judicial Q&A). On simple questions like “rules on self-defense”, non-agentic RAG is faster with comparable quality. On “negligent serious injury while intoxicated, with a prior theft conviction”, the Agent decomposes the question into parallel searches, notices the missing link, re-queries on recidivism and concurrent punishment, and synthesizes a grounded answer. Security: retrieved text is the classic vector for indirect prompt injection. Mark its source as reference, not command, and never let it trigger side-effecting actions without separate authorization."
     ],
     "key": "Agentic RAG solves problems instead of just answering questions. It gives up some speed for robustness on multi-hop queries.",
     "active": [
      "agent",
      "idx",
      "e_search",
      "e_topk"
     ],
     "badges": {
      "agent": "think → act → observe"
     },
     "problem": "A one-way pipeline searches once and can't notice a missing link on a complex question."
    },
    {
     "title": "Agentic RAG over conversation history",
     "short": "Exp 3-9",
     "tag": "EXAMPLE",
     "body": [
      "Experiment 3-9 treats the user's own conversation history as a knowledge base. It chunks it in fixed windows of about 20 turns and gives the Agent a search_user_memory tool. Level 1 (“What is my checking account number?”) needs one search. On Level 2, multiple_vehicles: “vehicle service appointment” returns only the Honda. In that chat the Agent spots a mention of a Tesla, searches again, and asks: “the Honda Accord scheduled Friday, or the Tesla Model 3 not yet scheduled?”",
      "Its limits: in contradictory_financial_instructions, the wife sets up a transfer, the husband changes the amount and date, and the wife changes it back. The isolated chunks look like three contradictory instructions. Level 3, linking a new flight to a passport mentioned months ago, can't be done by retrieving fragments."
     ],
     "key": "The root cause is chunking. Isolated chunks lose the who, when and why needed to rank conflicting facts.",
     "active": [
      "agent",
      "idx",
      "e_search",
      "e_topk"
     ],
     "badges": {
      "idx": "20-turn chunks",
      "agent": "Honda? Tesla?"
     },
     "problem": "Can an Agent searching the user's own conversation history handle multi-session questions?"
    },
    {
     "title": "Contextual Retrieval: give chunks identity",
     "short": "Contextual",
     "tag": "SOLUTION",
     "body": [
      "Anthropic's Contextual Retrieval: before indexing, an LLM writes a short prefix for each chunk, e.g. “[Excerpted from the Key Performance Indicators section of ACME Corporation's 2025 Q2 Financial Report]”. This helps both modes: BM25 gains matchable keywords (ACME, 2025 Q2), and the dense vector gains the right semantic background. It is additive and happens at index time, unlike Chapter 2's Contextual Compression, which is subtractive and happens at runtime.",
      "Cost: one LLM call per chunk, kept to about $1 per million document tokens with prompt caching (roughly 1/10 price on repeated prefixes). Anthropic reports retrieval failure down 49% with BM25 and 67% with reranking. In Experiment 3-11, the transfer chunks get prefixes like [Wife Patricia Thompson is setting up the initial wire transfer] and [Husband James Thompson is modifying the previous wire transfer], which reveal priority and final validity."
     ],
     "stats": [
      "-49%",
      "-67%",
      null,
      "$1/M tok"
     ],
     "key": "Context-aware preprocessing at indexing time is a small investment with an outsized return.",
     "active": [
      "idx",
      "agent",
      "e_topk",
      "e_naive"
     ],
     "badges": {
      "idx": "+ context prefix"
     },
     "problem": "Isolated chunks lose the who, when and why needed to rank conflicting facts."
    },
    {
     "title": "Two-tier memory: overview + details",
     "short": "Two-tier",
     "tag": "SOLUTION",
     "body": [
      "Here the chapter's two threads meet. Advanced JSON Cards keep a few key facts resident in context, e.g. “User Jessica's passport expires on February 18, 2025”. Contextual Retrieval pulls exact details from the raw conversations on demand.",
      "In travel_coordination (Level 3): (1) Fact review: the cards show “Tokyo trip” and “passport info”. (2) Association: the January flight is close to the February expiry, which is a risk. (3) Detail verification: Contextual Retrieval fetches the original passport and ticket conversations. (4) Proactive service: “Your passport is about to expire; I strongly recommend expedited renewal.”"
     ],
     "key": "Resident context alone loses details to capacity limits. Retrieval alone misses cross-session links for lack of a global view. Combining them makes Proactive Service workable in practice.",
     "active": [
      "cards",
      "agent",
      "idx",
      "e_cards",
      "e_search",
      "e_topk"
     ],
     "badges": {
      "cards": "passport exp. Feb 18",
      "agent": "warn proactively"
     },
     "problem": "Retrieving fragments alone can't link a new flight to a passport mentioned months ago."
    },
    {
     "title": "Knowledge discovery from structured data",
     "short": "Discovery",
     "tag": "EXAMPLE",
     "body": [
      "In fields like law, much of the knowledge is tacit. It lives in how judges weigh motive, harm, surrender and compensation across thousands of precedents, not in the statutes. Experiment 3-12 uses the CAIL2018 criminal-judgment dataset. Phase 1, extraction: an LLM reads hundreds of sample cases and lists factors bottom-up, producing a modular schema (core fields like voluntary_surrender, compensation, prior_convictions plus crime-specific extensions like amount_involved for theft and injury_level for injury). Each case becomes structured JSON.",
      "Phase 2, analysis: rather than black-box prediction of sentences, the system vectorizes cases (one-hot for crime type, so fraud ≠ “bigger” than theft; 0/1 flags; log transforms) and runs KMeans to find case prototypes, e.g. “unarmed brawl over a minor quarrel, minor injury”. The result is a Factor Importance Hierarchy Model. The advisory Agent asks questions in order of factor importance, retrieves the nearest prototype, and explains the typical sentencing range."
     ],
     "key": "This moves from information retrieval to knowledge discovery. The Agent reads the data first and distills decision logic it can explain.",
     "active": [
      "raw",
      "agent"
     ],
     "badges": {
      "raw": "CAIL2018 cases",
      "agent": "asks by importance"
     },
     "problem": "In law much knowledge is tacit: it lives in how judges weigh factors across thousands of precedents."
    },
    {
     "title": "Multimodal frontier and recap",
     "short": "Recap",
     "tag": "RECAP",
     "body": [
      "Faces and voices are hard to put into words. Approach 1: store the cropped image plus a text description and retrieve through the text. Approach 2: keep one embedding per face or voiceprint in a dedicated context region, roughly one token each, so 1,000 tokens hold 1,000 faces. Approach 3: write into parameters. Per-user fact-LoRAs recite facts but fail at indirect reasoning. User as Engram instead writes into unused hash N-gram slots of a pretrained Engram model, which scales further but may be less precise.",
      "Recap: naive RAG fails on counting and boundaries, so structure at index time with RAPTOR (concept → detail), GraphRAG (A ↔ B relations) or the filesystem paradigm (L0/L1/L2 plus links). Update through reviewed PRs and periodic reorganization. Let an Agent drive retrieval, give chunks context, and pair resident JSON Cards with on-demand retrieval for proactive service."
     ],
     "key": "Keep the structured overview resident and fetch raw details on demand. Every write goes through an independent review.",
     "active": [
      "raw",
      "idx",
      "agent",
      "raptor",
      "graph",
      "fs",
      "proposer",
      "reviewer",
      "cards"
     ],
     "pst": [
      [
       "Naive RAG fails on counts, boundaries",
       "Invest compute at index time"
      ],
      [
       "Need concept → detail navigation",
       "RAPTOR recursive summary tree"
      ],
      [
       "Multi-hop and entity ambiguity",
       "GraphRAG entities and relations"
      ],
      [
       "Full text loaded to judge relevance",
       "Filesystem L0/L1/L2 + cross-links"
      ],
      [
       "Unreviewed writes corrupt knowledge",
       "Proposer/Reviewer PRs in Git"
      ],
      [
       "Updates add up to global mess",
       "Periodic reorganization and retirement"
      ],
      [
       "One-shot search misses links",
       "Agentic RAG: retrieval as a tool"
      ],
      [
       "Chunks lose who, when, why",
       "Contextual Retrieval prefixes"
      ],
      [
       "No cross-session links",
       "Two-tier: resident cards + retrieval"
      ],
      [
       "Tacit knowledge in precedents",
       "Knowledge discovery from structured data"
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
    "q": "In the three-level memory framework, which behavior best demonstrates Level 3 (Proactive Service)?",
    "options": [
     "Linking flights and hotels when a trip is canceled",
     "Asking which of the user's two cars needs servicing",
     "Warning that an old passport expires before a flight",
     "Returning a stored membership number exactly when asked"
    ],
    "answer": 2,
    "why": "Level 3 synthesizes old, seemingly unrelated memories to help before being asked. The car and trip examples are Level 2 multi-session retrieval."
   },
   {
    "q": "How does Mem0 v3 (April 2026) differ from v2 in handling “lives in Beijing” followed by “moved to Shanghai”?",
    "options": [
     "It UPDATEs the old fact to Shanghai at write time",
     "It ADDs both as dated facts and resolves at retrieval",
     "It moves both facts into an external graph store via Mem0-g",
     "It DELETEs both facts and asks the user to confirm"
    ],
    "answer": 1,
    "why": "v3 moved conflict resolution from write time to retrieval time. History is preserved, and LoCoMo rose from 71.4 to 92.5."
   },
   {
    "q": "Which storage format solves the “which Dr. Zhang?” disambiguation problem?",
    "options": [
     "JSON Cards",
     "Enhanced Notes",
     "Simple Notes",
     "Advanced JSON Cards"
    ],
    "answer": 3,
    "why": "Advanced JSON Cards add backstory, person and relationship fields, so they record for whom and why each fact was stored."
   },
   {
    "q": "Why does cosine similarity compare angles rather than distances?",
    "options": [
     "It tracks meaning (direction), not text length",
     "Distances are undefined in 768 dimensions",
     "Angles are much cheaper to compute than distances",
     "BM25 fusion only accepts angle-based scores"
    ],
    "answer": 0,
    "why": "Two documents with the same content but different lengths point in the same direction, so cosine correctly treats them as semantically identical."
   },
   {
    "q": "In the BM25 example, why does “distillation” (TF=3) contribute more to doc_1 than “model” (TF=5)?",
    "options": [
     "The query assigned it a manual boost weight",
     "It is rarer in the corpus, so its IDF is higher",
     "Stop-word removal boosted its weight in doc_1",
     "It appears in more documents than “model” does"
    ],
    "answer": 1,
    "why": "IDF rewards rare terms, so each occurrence of the rarer word is worth more (2.15 vs 1.52)."
   },
   {
    "q": "What does Reciprocal Rank Fusion use to merge dense and sparse results?",
    "options": [
     "Normalized raw scores from both lists",
     "The max of the cosine and BM25 scores",
     "Only ranks: Σ 1/(k + rank), k often 60",
     "A cross-encoder score for each pair"
    ],
    "answer": 2,
    "why": "Cosine and BM25 scores live on different scales, so RRF ignores them and sums smoothed reciprocal ranks."
   },
   {
    "q": "Why is a cross-encoder used for reranking instead of for first-stage retrieval?",
    "options": [
     "It needs no GPU, unlike first-stage retrieval",
     "It is faster than a bi-encoder over large corpora",
     "It replaces the fusion step, so it has to run last",
     "It reads query and doc jointly: accurate but slow"
    ],
    "answer": 3,
    "why": "Bi-encoders screen at scale. The slower, more accurate cross-encoder refines the fused candidate pool and does not replace fusion."
   },
   {
    "q": "In the Xfinity discount case, which obstacle cannot be fixed by simply increasing top-k?",
    "options": [
     "No single ticket states the eligibility boundary",
     "Slow approximate nearest-neighbor search over tickets",
     "Too few dimensions in the chosen embedding model",
     "Relevant tickets rank just below the top-k cutoff"
    ],
    "answer": 0,
    "why": "A universal boundary and its negation don't exist in any individual ticket. An index-time rule card has to state them."
   },
   {
    "q": "What does Contextual Retrieval do, and how does it differ from Chapter 2's Contextual Compression?",
    "options": [
     "Like compression, it trims history at runtime",
     "Adds LLM context to chunks at index time (additive)",
     "It compresses chunks into denser embeddings",
     "It is a reranking model applied after first retrieval"
    ],
    "answer": 1,
    "why": "Contextual Retrieval anchors chunks in their source context, cutting retrieval failures by 49% with BM25 and 67% with reranking."
   },
   {
    "q": "In OpenViking's filesystem paradigm, what is the L1 layer?",
    "options": [
     "A vector index of the chunk embeddings",
     "A ~100-token one-sentence summary",
     "A ~2,000-token overview for planning",
     "The complete original document text"
    ],
    "answer": 2,
    "why": "L0 is a ~100-token summary for relevance checks, L1 a ~2k-token overview for planning, and L2 the full text loaded on demand."
   }
  ],
  "thought": [
   "When the same user gives contradictory information in different sessions (e.g. two different home addresses), how should the memory system handle the conflict?",
   "Contextual Retrieval adds document context to each chunk. If the source document is messy or self-contradictory, this may spread or amplify errors. How would you add an “information quality” signal at retrieval time?",
   "Converting charts into text descriptions before retrieval can lose spatial relationships. Give a concrete example of chart information that pure text can't fully convey, and design a scheme to preserve it.",
   "By Sutton's “Bitter Lesson”, is this chapter's knowledge system (chunking, index structures, retrieval pipelines) itself hand-crafted design? Could a strong enough model replace it by simply “inputting everything”?",
   "As models improve, will domain-specific knowledge bases still matter, or could a foundation model absorb all of a domain's information?",
   "What types of queries are RAPTOR's tree index and GraphRAG's entity graph each good at answering?",
   "In what scenarios does the filesystem paradigm have an advantage over traditional vector-database RAG?",
   "Can data-driven extraction of judgment factors and factor importance hierarchies (e.g. from judicial databases) match the quality of rules crafted by human experts?",
   "Design incremental-update and periodic-reorganization workflows for a Markdown user-memory library. If Proposer and Reviewer use the same model and see only fragments chosen by the Proposer, what errors could still be merged? Improve it in terms of model independence, evidence coverage and tool permissions."
  ]
 },
 "cheatsheet": [
  {
   "term": "User Memory vs Knowledge Base",
   "def": "The same problem at two scales: personal memory that knows you vs shared domain expertise. Both rely on retrieval and compression."
  },
  {
   "term": "Extraction rules",
   "def": "A post-session LLM call keeps facts that are selective (drop transient detail), abstracted (lasting preferences) and structured (retrievable fields)."
  },
  {
   "term": "3-level memory eval",
   "def": "L1 Basic Recall → L2 Multi-Session Retrieval → L3 Proactive Service, scored end to end with LLM-as-a-judge."
  },
  {
   "term": "Where / How / What",
   "def": "Hierarchy (trajectory log vs long-term archive vs business state), format (notes → Advanced JSON Cards / code), type (episodic, semantic, procedural). These are orthogonal."
  },
  {
   "term": "Format rule of thumb",
   "def": "Advanced JSON Cards for critical, low-volume facts. Simple Notes for high-volume, non-critical facts. Production uses a hybrid."
  },
  {
   "term": "Mem0 v3 lesson",
   "def": "Write ADD-only and resolve conflicts at retrieval (semantic + BM25 + entity + time). LoCoMo 71.4 → 92.5."
  },
  {
   "term": "RAG pipeline",
   "def": "chunk (256-1024 tok, 10-20% overlap) → dense + sparse retrieval → RRF fusion (k≈60) → cross-encoder rerank → generate."
  },
  {
   "term": "Dense vs sparse",
   "def": "Dense finds meaning (kitty ≈ cat) but misses exact IDs. BM25 matches exact terms (HTTP-403) but no synonyms. Use both."
  },
  {
   "term": "Index-time compute",
   "def": "Naive RAG fails on counting and boundaries. Distill summaries, rule cards, RAPTOR trees or GraphRAG triples before retrieval."
  },
  {
   "term": "Contextual Retrieval",
   "def": "An LLM-written context prefix per chunk at index time. Failures drop 49% (+BM25) and 67% (+rerank), at about $1/M tokens with caching."
  },
  {
   "term": "Knowledge updates = PRs",
   "def": "Proposer diff → heterogeneous Reviewer checks raw evidence → merge → rebuild index. Plus periodic full reorganization."
  },
  {
   "term": "Two-tier memory",
   "def": "Resident Advanced JSON Cards for the overview plus Contextual Retrieval for details on demand. This is what makes proactive service possible."
  }
 ]
});
