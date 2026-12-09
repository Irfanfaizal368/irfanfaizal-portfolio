import { useCallback, useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { solveChallenge } from "altcha-lib";
import { getAltchaChallenge } from "@/lib/server-fns";

const toPayload = (challenge, solution) =>
  btoa(
    JSON.stringify({
      algorithm: challenge.algorithm,
      challenge: challenge.challenge,
      number: solution.number,
      salt: challenge.salt,
      signature: challenge.signature,
    })
  );

const LABELS = {
  loading: "preparing the check…",
  ready: "i'm human — run the check",
  solving: "checking…",
  verified: "human check passed",
  error: "run the check",
};

export default function AltchaWidget({ onChange, resetKey = 0 }) {
  const fetchChallenge = useServerFn(getAltchaChallenge);
  const [status, setStatus] = useState("loading");
  const [challenge, setChallenge] = useState(null);
  const [error, setError] = useState("");
  const abortRef = useRef(null);

  const load = useCallback(async () => {
    setStatus("loading");
    setError("");
    try {
      const next = await fetchChallenge();
      if (!next?.challenge) throw new Error("missing challenge");
      setChallenge(next);
      setStatus("ready");
    } catch {
      setChallenge(null);
      setStatus("error");
      setError("The check couldn't load.");
    }
  }, [fetchChallenge]);

  useEffect(() => {
    load();
    return () => abortRef.current?.abort?.();
  }, [load, resetKey]);

  const start = async () => {
    if (!challenge || status !== "ready") return;
    setStatus("solving");
    setError("");
    try {
      const { promise, controller } = solveChallenge(
        challenge.challenge,
        challenge.salt,
        challenge.algorithm,
        challenge.maxnumber ?? 50000
      );
      abortRef.current = controller;
      const solution = await promise;
      if (!solution) {
        setStatus("error");
        setError("The check didn't finish.");
        return;
      }
      onChange?.(toPayload(challenge, solution));
      setStatus("verified");
    } catch {
      setStatus("error");
      setError("The check couldn't run.");
    }
  };

  return (
    <div className="rounded-[12px] border-[1.5px] border-foreground bg-background px-3 py-2.5">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={start}
          disabled={status !== "ready"}
          aria-pressed={status === "verified"}
          aria-describedby="altcha-help"
          className="flex items-center gap-2.5 text-left text-sm font-medium disabled:cursor-default"
        >
          <span
            aria-hidden="true"
            className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[5px] border-[1.5px] border-foreground bg-card"
          >
            {status === "verified" && (
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <path d="M3 8.5l3.2 3L13 4.5" />
              </svg>
            )}
            {(status === "solving" || status === "loading") && (
              <span className="h-3 w-3 animate-spin rounded-full border border-foreground border-t-transparent motion-reduce:animate-none" />
            )}
          </span>
          <span>{LABELS[status]}</span>
        </button>
        <span className="text-[10px] uppercase tracking-[0.16em] text-foreground/40">ALTCHA</span>
      </div>

      <p id="altcha-help" className="mt-2 text-[11px] leading-snug text-foreground/50">
        Open-source proof-of-work check. No cookies, no tracking, nothing sent to a third party.
      </p>

      <p role="status" aria-live="polite" className="sr-only">
        {status === "verified" ? "Human check passed." : status === "solving" ? "Running the human check." : ""}
      </p>

      {error && (
        <p role="alert" className="mt-2 text-xs text-foreground/70">
          {error}{" "}
          <button type="button" onClick={load} className="squiggle pb-0.5 font-medium hover:text-foreground">
            try again
          </button>
        </p>
      )}
    </div>
  );
}