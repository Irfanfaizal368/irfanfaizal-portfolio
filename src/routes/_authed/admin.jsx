import { useEffect, useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import ModerationCard from "@/components/admin/ModerationCard";
import { listNotesForModeration, moderationSummary, moderateNote } from "@/lib/server-fns";
import { useAuth } from "@/lib/AuthContext";

export const Route = createFileRoute("/_authed/admin")({
  head: () => ({
    meta: [
      { title: "Moderation — Irfan Faizal" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: ModerationPage,
});

const TABS = [
  { key: "pending", label: "pending" },
  { key: "approved", label: "on the wall" },
  { key: "rejected", label: "rejected" },
];

const EMPTY = {
  pending: "Nothing waiting. The queue is clear.",
  approved: "No notes on the wall yet.",
  rejected: "Nothing rejected yet.",
};

function ModerationPage() {
  const { user } = Route.useRouteContext();
  const { logout } = useAuth();
  const fetchNotes = useServerFn(listNotesForModeration);
  const fetchSummary = useServerFn(moderationSummary);
  const act = useServerFn(moderateNote);

  const [tab, setTab] = useState("pending");
  const [notes, setNotes] = useState([]);
  const [counts, setCounts] = useState({ pending: 0, approved: 0, rejected: 0 });
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  // The fetch lives in the effect and depends only on the tab plus a refresh
  // counter: the server-function handles are not stable identities, so listing
  // them as dependencies would re-fetch on every render.
  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    Promise.all([fetchNotes({ data: { status: tab } }), fetchSummary()])
      .then(([items, summary]) => {
        if (!active) return;
        setNotes(items);
        setCounts(summary);
      })
      .catch(() => {
        if (active) setError("The queue didn't load. Try refreshing the page.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab, reloadKey]);

  const moderate = async (id, action) => {
    setBusyId(id);
    setError("");
    try {
      await act({ data: { id, action } });
      setReloadKey((key) => key + 1);
    } catch {
      setError("That didn't go through. Try again.");
    } finally {
      setBusyId(null);
    }
  };

  if (user.role !== "admin") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background paper-grain px-5">
        <div className="ink-frame ink-shadow max-w-sm rounded-[20px] bg-card p-6 text-center">
          <h1 className="text-2xl">Not your wall</h1>
          <p className="mt-2 text-sm text-foreground/60">
            This page moderates the guestbook, so it is only open to the owner of this portfolio.
          </p>
          <Link to="/" className="squiggle mt-5 inline-block pb-1 text-sm">
            back to the portfolio
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background paper-grain px-5 py-12 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <Link to="/" className="squiggle pb-1 text-sm text-foreground/70 hover:text-foreground">
            ← back to the portfolio
          </Link>
          <button
            type="button"
            onClick={() => logout()}
            className="text-xs uppercase tracking-[0.18em] text-foreground/50 hover:text-foreground"
          >
            sign out
          </button>
        </div>

        <p className="hand mt-8 text-xl text-foreground/60">the wall, before it goes public</p>
        <h1 className="mt-1 text-[clamp(2rem,6vw,3rem)] leading-tight">Moderation</h1>
        <p className="mt-3 max-w-xl text-sm text-foreground/60">
          Notes arrive private and wait here. Approving one puts it on the wall; rejecting or deleting it keeps it
          private. Nothing is public until you say so.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-2">
          {TABS.map((item) => {
            const active = tab === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setTab(item.key)}
                aria-pressed={active}
                className={`rounded-full border-[1.5px] border-foreground px-4 py-1.5 text-sm transition-transform hover:-translate-y-0.5 ${
                  active ? "bg-foreground text-background" : "bg-card"
                }`}
              >
                {item.label}
                <span className="ml-2 text-xs tabular-nums opacity-60">{counts[item.key] ?? 0}</span>
              </button>
            );
          })}
        </div>

        <p role="status" aria-live="polite" className="sr-only">
          {loading ? "Loading notes." : `${notes.length} notes.`}
        </p>

        {error && (
          <p role="alert" className="ink-frame mt-6 rounded-[12px] bg-card px-4 py-3 text-sm">
            {error}
          </p>
        )}

        {loading ? (
          <p className="hand mt-12 text-center text-xl text-foreground/50">fetching the queue…</p>
        ) : notes.length === 0 ? (
          <p className="hand mt-12 text-center text-xl text-foreground/50">{EMPTY[tab]}</p>
        ) : (
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {notes.map((note) => (
              <ModerationCard
                key={note.id}
                note={note}
                busy={busyId === note.id}
                onApprove={() => moderate(note.id, "approve")}
                onReject={() => moderate(note.id, "reject")}
                onDelete={() => moderate(note.id, "delete")}
              />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}