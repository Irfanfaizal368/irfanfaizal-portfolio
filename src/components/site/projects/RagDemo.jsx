import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import ProcessFlow from "./ProcessFlow";

const STAGES = ["Document upload", "Text extraction", "Chunking", "Embedding", "Retrieval", "LLM response"];

const DOCS = [
  {
    id: "handbook",
    name: "handbook.pdf",
    kind: "PDF",
    chunk:
      "Key points: every document is parsed, split at heading boundaries, and embedded before it becomes searchable. A question retrieves the passages closest to it and hands only those to the model.",
  },
  {
    id: "api",
    name: "api-reference.md",
    kind: "MD",
    chunk:
      "Retrieval runs a keyword search and an embedding search, then merges both result sets before ranking the passages that come back to the caller.",
  },
  {
    id: "notes",
    name: "meeting-notes.txt",
    kind: "TXT",
    chunk:
      "The database layer was optimised with targeted indexes and smaller payloads, so the slowest query paths stopped dominating the response time.",
  },
];

const QUESTIONS = [
  {
    id: "q1",
    text: "What are the key points in this document?",
    doc: "handbook",
    answer:
      "The document covers ingestion, chunking and retrieval. Each file is parsed, split at heading boundaries, embedded and stored — so a question pulls only the passages that answer it, not the whole file.",
  },
  {
    id: "q2",
    text: "How does retrieval pick a passage?",
    doc: "api",
    answer:
      "Two searches run together: keyword matching and embedding similarity. Their results are merged and ranked, and the top passages become the context the model is allowed to use.",
  },
  {
    id: "q3",
    text: "What was optimised in the database layer?",
    doc: "notes",
    answer:
      "Indexes were added where queries actually filtered, and payloads were trimmed, so the retrieval step stopped waiting on the database and the loop stayed quick enough to feel conversational.",
  },
];

const docById = (id) => DOCS.find((d) => d.id === id);

export default function RagDemo() {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });
  const timers = useRef([]);
  const [stage, setStage] = useState(-1);
  const [answer, setAnswer] = useState("");
  const [activeQ, setActiveQ] = useState(null);

  const clearTimers = () => {
    timers.current.forEach((t) => clearTimeout(t));
    timers.current = [];
  };

  const ask = (question) => {
    clearTimers();
    setActiveQ(question);
    setAnswer("");
    if (reduce) {
      setStage(5);
      setAnswer(question.answer);
      return;
    }
    setStage(0);
    for (let i = 1; i <= 5; i += 1) {
      timers.current.push(setTimeout(() => setStage(i), i * 380));
    }
    const start = 5 * 380 + 240;
    question.answer.split("").forEach((char, i) => {
      timers.current.push(setTimeout(() => setAnswer((prev) => prev + char), start + i * 11));
    });
  };

  useEffect(() => {
    if (inView && !activeQ) ask(QUESTIONS[0]);
  }, [inView]);

  useEffect(() => clearTimers, []);

  const streaming = !!activeQ && answer.length < activeQ.answer.length;
  const retrieved = activeQ && stage >= 4;
  const source = activeQ ? docById(activeQ.doc) : null;

  return (
    <div ref={ref} className="ink-frame ink-shadow overflow-hidden rounded-3xl bg-card">
      <div className="flex items-center justify-between gap-3 border-b border-dashed border-foreground/25 px-4 py-2.5">
        <span className="text-[10px] uppercase tracking-[0.22em] text-foreground/50">knowledge workspace</span>
        <span className="hand text-[13px] text-foreground/40">simulated · no backend</span>
      </div>

      <div className="border-b border-dashed border-foreground/25 px-4 py-3">
        <ProcessFlow steps={STAGES} active={stage} compact />
      </div>

      <div className="grid gap-4 p-4 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="space-y-3">
          <div className="rounded-2xl border border-foreground/25 p-3">
            <div className="flex items-center justify-between">
              <span className="text-[9px] uppercase tracking-[0.22em] text-foreground/45">documents</span>
              <span className="text-[9px] text-foreground/35">{DOCS.length} files</span>
            </div>
            <div className="mt-2 space-y-1.5">
              {DOCS.map((doc, i) => {
                const isSource = retrieved && activeQ.doc === doc.id;
                return (
                  <motion.div
                    key={doc.id}
                    initial={reduce ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: reduce ? 0 : 0.12 * i, duration: 0.45 }}
                    className={[
                      "flex items-center gap-2 rounded-xl border px-2.5 py-1.5 transition-colors duration-500",
                      isSource ? "border-foreground bg-[var(--wash-mint)]" : "border-foreground/15",
                    ].join(" ")}
                  >
                    <span className="rounded-md border border-foreground/25 px-1 py-0.5 font-mono text-[8px] text-foreground/50">
                      {doc.kind}
                    </span>
                    <span className="truncate text-[12px] text-foreground/75">{doc.name}</span>
                    {isSource && (
                      <span className="ml-auto shrink-0 rounded-full bg-foreground px-1.5 py-0.5 text-[8px] uppercase tracking-[0.1em] text-background">
                        retrieved
                      </span>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-foreground/25 p-3">
            <div className="flex items-center justify-between">
              <span className="text-[9px] uppercase tracking-[0.22em] text-foreground/45">passage</span>
              <span className="hand text-[12px] text-foreground/40">
                {retrieved ? source.name : "waiting for a question"}
              </span>
            </div>
            <p className="mt-2 text-[11.5px] leading-relaxed text-foreground/60">
              {retrieved ? (
                <motion.span
                  initial={reduce ? false : { backgroundColor: "rgba(0,0,0,0)" }}
                  animate={{ backgroundColor: "rgba(255,240,184,0.9)" }}
                  transition={{ duration: 0.6 }}
                  className="box-decoration-clone rounded px-0.5"
                >
                  {source.chunk}
                </motion.span>
              ) : (
                "Chunks stay indexed until a question needs them."
              )}
            </p>
          </div>
        </div>

        <div className="flex flex-col rounded-2xl border border-foreground/25 p-3">
          <span className="text-[9px] uppercase tracking-[0.22em] text-foreground/45">assistant</span>

          <div className="mt-2 flex-1 space-y-2">
            <div className="max-w-[92%] rounded-2xl rounded-tl-md bg-[var(--paper-bright)] px-3 py-2 text-[11.5px] leading-relaxed text-foreground/60">
              Ask something about the documents on the left.
            </div>

            {activeQ && (
              <motion.div
                initial={reduce ? false : { opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35 }}
                className="ml-auto max-w-[92%] rounded-2xl rounded-tr-md bg-foreground px-3 py-2 text-[11.5px] leading-relaxed text-background"
              >
                {activeQ.text}
              </motion.div>
            )}

            {answer && (
              <div className="max-w-[92%] rounded-2xl rounded-tl-md bg-[var(--paper-bright)] px-3 py-2 text-[11.5px] leading-relaxed text-foreground/80">
                {answer}
                {streaming && <span className="ml-0.5 inline-block h-3 w-[2px] animate-pulse bg-foreground/60 align-middle" />}
                {!streaming && source && (
                  <span className="mt-1.5 flex items-center gap-1 text-[9px] uppercase tracking-[0.12em] text-foreground/40">
                    <span className="h-1.5 w-1.5 rounded-full bg-foreground/40" />
                    source · {source.name}
                  </span>
                )}
              </div>
            )}
          </div>

          <div className="mt-3 space-y-1.5 border-t border-dashed border-foreground/25 pt-2.5">
            {QUESTIONS.map((q) => (
              <button
                key={q.id}
                type="button"
                onClick={() => ask(q)}
                className={[
                  "block w-full truncate rounded-full border px-2.5 py-1 text-left text-[11px] transition-colors",
                  activeQ?.id === q.id
                    ? "border-foreground bg-foreground text-background"
                    : "border-foreground/25 text-foreground/60 hover:border-foreground/60 hover:text-foreground",
                ].join(" ")}
              >
                {q.text}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}