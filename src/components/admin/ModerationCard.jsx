const formatWhen = (value) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const BUTTON =
  "rounded-full border-[1.5px] border-foreground px-4 py-1.5 text-xs font-medium transition-transform hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-40";

export default function ModerationCard({ note, busy, onApprove, onReject, onDelete }) {
  return (
    <li className="ink-frame flex flex-col rounded-[16px] bg-card p-4">
      <p className="hand break-words text-lg leading-snug">{note.text}</p>

      <div className="mt-auto pt-3">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-t border-dashed border-foreground/25 pt-2">
          <p className="text-[11px] uppercase tracking-[0.18em] text-foreground/50">— {note.name}</p>
          <p className="text-[11px] text-foreground/40">{formatWhen(note.created_date)}</p>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {note.status !== "approved" && (
            <button type="button" onClick={onApprove} disabled={busy} className={`${BUTTON} bg-foreground text-background`}>
              {busy ? "…" : "Approve"}
            </button>
          )}
          {note.status !== "rejected" && (
            <button type="button" onClick={onReject} disabled={busy} className={`${BUTTON} bg-card`}>
              Reject
            </button>
          )}
          <button
            type="button"
            onClick={onDelete}
            disabled={busy}
            className={`${BUTTON} bg-card text-foreground/60`}
          >
            Delete
          </button>
        </div>
      </div>
    </li>
  );
}