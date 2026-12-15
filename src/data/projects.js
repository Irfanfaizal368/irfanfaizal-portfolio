export const projects = [
  {
    id: "contract-intelligence-engine",
    name: "Contract Intelligence",
    question: "How much notice do we need to cancel?",
    description:
      "Ask a question and check the highlighted clause. The engine verifies each quoted passage against the source contract.",
    result:
      "The full local system retrieved a matching clause in the top 10 for 79.6% of 1,243 answerable CUAD questions.",
    scope: "The public demo uses BM25 search and sample contracts.",
    tech: ["Python", "Hybrid RAG", "ONNX"],
    alt: "A refund answer shown beside its highlighted contract clause",
    demo: "https://contract-intelligence-engine.onrender.com/",
    action: "Try sample contracts",
    evidence: "eval/results/cuad_retrieval.json",
  },
  {
    id: "llm-evaluation-lab",
    name: "Model Desk",
    question: "Would you ship the cheaper model?",
    description:
      "Two models routed 48 of 50 synthetic tickets correctly. Checking their answers against the refund ledger changed the release decision.",
    result:
      "GPT-OSS 20B reported the right refund state on 21 tickets, versus 49 for 120B. The release stayed on hold.",
    scope: "Replay of recorded Groq responses, not live inference.",
    tech: ["Python", "Groq", "LLM evaluation"],
    alt: "Ticket 37 shows a completed refund that the smaller model missed",
    demo: "https://irfanfaizal368.github.io/llm-evaluation-lab/",
    action: "Explore the replay",
    evidence: "web/challenge.json",
  },
  {
    id: "pipeline-rescue",
    name: "Pipeline Rescue",
    question: "The totals match. Why block the report?",
    description:
      "When a new taxi fee appeared, combining it with the old one kept the total intact. The assistant retrieves field definitions and asks for approval before rerunning the pipeline.",
    result:
      "Row-level checks caught incorrect fee allocations on 870 of 1,000 NYC taxi trips and blocked export.",
    scope: "Recorded incident simulation using real trip data.",
    tech: ["LangChain", "LangGraph", "DuckDB"],
    alt: "Reconciliation blocked despite matching combined charges",
    video: "evidence/demo.mp4",
    action: "Watch 52s demo",
    evidence: "evidence/repairs.json",
  },
  {
    id: "returns-refunds-agent",
    name: "Relay",
    question: "What if a refund confirmation arrives twice?",
    description:
      "A human reviews each proposed refund. The returns desk remembers prior decisions and checks payment status before retrying.",
    result:
      "Replaying a delayed confirmation in Stripe test mode left one refund and one receipt.",
    scope: "Public payments are simulated. The recording uses Stripe’s sandbox.",
    tech: ["FastAPI", "Stripe", "SQLite"],
    alt: "A refund awaiting confirmation in the Stripe test environment",
    demo: "https://returns-refunds-agent.onrender.com/",
    action: "Try the simulation",
    evidence: "docs/a110-stripe-test.mp4",
    evidenceLabel: "Sandbox video",
  },
  {
    id: "business-ai-operator",
    name: "Coolline",
    question: "Who gets the last appointment?",
    description:
      "An AC repair desk qualifies requests, checks availability and sends confirmations. The database reserves the slot before the calendar update.",
    result:
      "When 16 concurrent booking attempts competed for one slot, only one booking and one confirmation went through.",
    scope: "Recorded demo with a test calendar and inbox.",
    tech: ["Groq", "CalDAV", "Mailpit"],
    alt: "The service desk rejects a second request for the same appointment",
    video: "evidence/demo.mp4",
    action: "Watch 41s demo",
    evidence: "evidence/race.json",
  },
];
