import { useEffect, useRef, useState } from "react";
import { CloseButton } from "./SiteNav";
import AltchaWidget from "./AltchaWidget";

const TINTS = ["var(--wash-butter)", "var(--wash-mint)", "var(--wash-lilac)", "var(--wash-peach)"];
const NAME_MAX = 30;
const TEXT_MAX = 280;

function Shell({ open, onClose, children, label }) {
  const panelRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const previous = document.activeElement;
    panel?.focus();

    const onKey = (event) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panel) return;
      const focusable = panel.querySelectorAll(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      if (previous instanceof HTMLElement) previous.focus();
    };
  }, [open, onClose]);

  return (
    <div className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`} inert={!open} aria-hidden={!open}>
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-foreground/25 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
      />
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div
          ref={panelRef}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-label={label}
          className={`ink-frame ink-shadow-lg max-h-[85vh] w-full max-w-md overflow-y-auto rounded-[22px] bg-card p-6 transition-all duration-300 focus:outline-none sm:p-7 ${
            open ? "translate-y-0 scale-100 opacity-100" : "pointer-events-none translate-y-4 scale-95 opacity-0"
          }`}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

export function ComposeNote({ open, onClose, onSubmit, onShowWall }) {
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [website, setWebsite] = useState("");
  const [altcha, setAltcha] = useState("");
  const [captchaKey, setCaptchaKey] = useState(0);
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  useEffect(() => {
    if (!open) return;
    setStatus("idle");
    setMessage("");
    setFieldErrors({});
    setAltcha("");
    setCaptchaKey((key) => key + 1);
  }, [open]);

  const submit = async (event) => {
    event.preventDefault();
    if (status === "saving") return;

    const trimmedName = name.trim();
    const trimmedText = text.trim();
    const errors = {};
    if (!trimmedName) errors.name = "a name helps";
    else if (trimmedName.length > NAME_MAX) errors.name = `keep it under ${NAME_MAX} characters`;
    if (!trimmedText) errors.text = "write something first";
    else if (trimmedText.length > TEXT_MAX) errors.text = `keep it under ${TEXT_MAX} characters`;

    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      setStatus("error");
      setMessage("have a look at the highlighted fields.");
      return;
    }
    if (!altcha) {
      setStatus("error");
      setMessage("run the quick human check first.");
      return;
    }

    setStatus("saving");
    setMessage("");
    try {
      const result = await onSubmit({ name: trimmedName, text: trimmedText, altcha, website });

      if (result.ok) {
        setStatus("done");
        setMessage(
          result.duplicate ? "I've already got this one :)" : "sent — it goes on the wall once I've read it :)"
        );
        setName("");
        setText("");
        setAltcha("");
        setCaptchaKey((key) => key + 1);
        return;
      }

      if (result.reason === "invalid") {
        setFieldErrors(result.fields ?? {});
        setStatus("error");
        setMessage("have a look at the highlighted fields.");
      } else if (result.reason === "rate_limited") {
        const minutes = Math.max(1, Math.ceil((result.retryAfter ?? 60) / 60));
        setStatus("error");
        setMessage(`that's a lot of notes — try again in ${minutes} min.`);
      } else if (result.reason === "captcha") {
        setAltcha("");
        setCaptchaKey((key) => key + 1);
        setStatus("error");
        setMessage("the human check didn't pass. run it again?");
      } else {
        setStatus("error");
        setMessage("that didn't go through. try again?");
      }
    } catch {
      setStatus("error");
      setMessage("that didn't go through. try again?");
    }
  };

  return (
    <Shell open={open} onClose={onClose} label="Leave a note">
      <div className="flex items-start justify-between gap-3">
        <h3 className="hand text-2xl leading-tight">Leave me a little note</h3>
        <CloseButton onClick={onClose} />
      </div>

      <form onSubmit={submit} className="mt-5 space-y-4" noValidate>
        <div className="block">
          <label htmlFor="note-name" className="text-[11px] uppercase tracking-[0.22em] text-foreground/50">
            Name
          </label>
          <input
            id="note-name"
            name="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            maxLength={NAME_MAX}
            autoComplete="given-name"
            aria-required="true"
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? "note-name-error" : undefined}
            placeholder="first name is enough"
            className="mt-1.5 w-full rounded-[12px] border-[1.5px] border-foreground bg-background px-3 py-2 text-sm placeholder:text-foreground/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          />
          {fieldErrors.name && (
            <p id="note-name-error" className="mt-1 text-xs text-foreground/70">
              {fieldErrors.name}
            </p>
          )}
        </div>

        <div className="block">
          <div className="flex items-baseline justify-between gap-3">
            <label htmlFor="note-text" className="text-[11px] uppercase tracking-[0.22em] text-foreground/50">
              Thoughts
            </label>
            <span aria-hidden="true" className="text-[10px] tabular-nums text-foreground/35">
              {text.length}/{TEXT_MAX}
            </span>
          </div>
          <textarea
            id="note-text"
            name="text"
            value={text}
            onChange={(event) => setText(event.target.value)}
            rows={4}
            maxLength={TEXT_MAX}
            aria-required="true"
            aria-invalid={Boolean(fieldErrors.text)}
            aria-describedby={fieldErrors.text ? "note-text-error" : "note-text-hint"}
            placeholder="about me, my work, this website… anything"
            className="mt-1.5 w-full resize-none rounded-[12px] border-[1.5px] border-foreground bg-background px-3 py-2 text-sm placeholder:text-foreground/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          />
          <p id="note-text-hint" className="mt-1 text-[11px] text-foreground/40">
            {TEXT_MAX} characters max. Notes stay private until I approve them.
          </p>
          {fieldErrors.text && (
            <p id="note-text-error" className="mt-1 text-xs text-foreground/70">
              {fieldErrors.text}
            </p>
          )}
        </div>

        {/* Honeypot: hidden from people and from assistive tech; only scripts fill it. */}
        <div aria-hidden="true" className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
          <label htmlFor="note-website">Website</label>
          <input
            id="note-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(event) => setWebsite(event.target.value)}
          />
        </div>

        <AltchaWidget onChange={setAltcha} resetKey={captchaKey} />

        <div className="flex items-center justify-between gap-3">
          <p role="status" aria-live="polite" className="hand text-base text-foreground/55">
            {message}
          </p>
          <button
            type="submit"
            disabled={status === "saving"}
            className="ink-frame ink-shadow-sm rounded-full bg-foreground px-6 py-2 text-sm font-medium text-background transition-transform hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-40"
          >
            {status === "saving" ? "Sending…" : "Send"}
          </button>
        </div>
      </form>

      <button
        type="button"
        onClick={onShowWall}
        className="squiggle mt-5 pb-1 text-xs text-foreground/55 transition-colors hover:text-foreground"
      >
        read the notes other people left →
      </button>
    </Shell>
  );
}

export function NotesWall({ open, onClose, notes, loading, onCompose }) {
  return (
    <Shell open={open} onClose={onClose} label="Little notes from people">
      <div className="flex items-start justify-between gap-3">
        <h3 className="hand text-2xl leading-tight">Little notes from people</h3>
        <CloseButton onClick={onClose} />
      </div>

      <p role="status" aria-live="polite" className="sr-only">
        {loading ? "Loading the notes." : ""}
      </p>

      {loading && notes.length === 0 ? (
        <p className="hand mt-8 text-center text-xl text-foreground/50">fetching the notes…</p>
      ) : notes.length === 0 ? (
        <p className="hand mt-8 text-center text-xl text-foreground/50">
          nobody&apos;s written anything yet.
          <br />
          be the first?
        </p>
      ) : (
        <ul className="mt-5 space-y-3">
          {notes.map((note, index) => (
            <li
              key={note.id}
              className="rounded-[14px] border-[1.5px] border-foreground px-4 py-3"
              style={{
                background: TINTS[index % TINTS.length],
                transform: `rotate(${index % 2 === 0 ? -0.6 : 0.6}deg)`,
              }}
            >
              <p className="hand text-lg leading-snug">{note.text}</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-foreground/45">— {note.name}</p>
            </li>
          ))}
        </ul>
      )}

      <button
        type="button"
        onClick={onCompose}
        className="ink-frame ink-shadow-sm mt-6 w-full rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
      >
        Leave a note
      </button>
    </Shell>
  );
}