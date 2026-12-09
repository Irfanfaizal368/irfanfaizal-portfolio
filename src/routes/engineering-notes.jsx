import { createFileRoute, Link } from "@tanstack/react-router";
import Reveal from "@/components/site/Reveal";

export const Route = createFileRoute("/engineering-notes")({
  head: () => ({
    meta: [
      { title: "Behind the build — Engineering notes · Irfan Faizal" },
      {
        name: "description",
        content:
          "The decisions behind this portfolio: ALTCHA proof-of-work, server-side validation, rate limiting, accessibility and the limits of what is actually implemented.",
      },
    ],
  }),
  component: EngineeringNotes,
});

const SECTIONS = [
  {
    kicker: "01 · the public form",
    title: "What happens when you send a note",
    body: "The notes wall is the only place a visitor can write to this site, so it is the only place that needs defending. A submission walks a fixed chain, and every step runs on the server — the browser is never the authority.",
    items: [
      "A honeypot field, hidden from people and from screen readers, is filled in by naive scripts. When it is filled the request is answered like a success and nothing is stored.",
      "The name and note are trimmed, stripped of control characters and capped at 30 and 280 characters — the same limits the form shows, enforced again on the server.",
      "Each hashed client address gets 6 attempts per 10 minutes. The counter lives in the database because server instances do not share memory.",
      "The ALTCHA proof-of-work solution is verified against an HMAC signature this server issued. A missing, expired or forged token is rejected.",
      "A SHA-256 fingerprint of the normalised note blocks the same text being posted twice within 10 minutes.",
      "Anonymous inserts are no longer allowed by the database rules, so the checks cannot be skipped by calling the data API directly — notes are written only by the server.",
    ],
  },
  {
    kicker: "02 · why ALTCHA",
    title: "A captcha that does not follow you around",
    body: "ALTCHA is free, MIT-licensed and verified entirely on this server. The browser solves a small proof-of-work challenge that only takes a moment for a person and a real cost for a script.",
    items: [
      "No third-party request, no cookie and no fingerprinting — so nothing about a visitor is sent to a captcha vendor, and no consent banner is needed for it.",
      "The alternative was reCAPTCHA or hCaptcha: both ship visitor data to another company to protect a page that otherwise collects nothing.",
      "The trade-off is honest: proof of work is friction, and it proves effort rather than humanity.",
    ],
  },
  {
    kicker: "03 · secrets",
    title: "Nothing sensitive in the browser",
    body: "The key that signs challenges is read from the server environment at request time and is never bundled into client code. No API keys, tokens or credentials appear in the frontend.",
    items: [
      "If the environment variable is missing, a random key is generated once and kept server-side so the form keeps working. Setting the environment variable is the recommended setup.",
      "Errors returned to a visitor are a short list of generic reasons. Stack traces and internal details stay in the server logs.",
      "Raw IP addresses are never stored: the rate-limit key is a hash of the address plus a bucket name.",
      "The site is served over HTTPS; the certificate and transport layer are handled by the hosting platform.",
    ],
  },
  {
    kicker: "04 · accessibility",
    title: "Usable without a mouse",
    body: "The form and the panels around it were checked by keyboard, not only by eye.",
    items: [
      "Dialogs move focus inside on open, keep Tab inside while open, and return focus to the control that opened them. A closed dialog is inert, so it cannot be tabbed into.",
      "Every field has a real label, an error state announced through aria-invalid and aria-describedby, and a status line that is read out when a note is sent, blocked or rejected.",
      "Focus rings are visible on every control, the human check is a real button with a text state, and animations respect prefers-reduced-motion.",
    ],
  },
  {
    kicker: "05 · weight",
    title: "Performance is part of the design",
    body: "The site is mostly type and hand-drawn SVG, which keeps it fast on a phone with a poor connection.",
    items: [
      "No analytics or tracking scripts, no cookie banners and no third-party embeds.",
      "Illustrations are inline SVG rather than image files, so there is nothing heavy to download or decode.",
      "The notes wall is fetched only when it is opened; the badge uses a single count query instead of loading every note on page load.",
      "Fifteen unused packages were removed from the dependency list once a search showed nothing imported them.",
    ],
  },
  {
    kicker: "06 · limits",
    title: "What this is not",
    body: "This page describes what was built and tested. It is not a security audit, and there is no certification behind it.",
    items: [
      "Rate limiting is per hashed address. A distributed botnet can stay under the limit, and everyone behind one shared address shares one budget.",
      "ALTCHA slows scripts down; it does not prove a person wrote a note, and the honeypot is a speed bump rather than a wall.",
      "Response security headers are set by the hosting platform, not by this app.",
      "Rate-limit rows are pruned when a new address arrives rather than by a scheduled job, so a quiet period leaves old rows behind.",
      "Accessibility has been checked by keyboard and by reading the markup; there is no automated test running in a pipeline yet.",
      "Notes are public and permanent. A visitor cannot edit or delete one after sending it.",
    ],
  },
];

function EngineeringNotes() {
  return (
    <div className="min-h-screen bg-background paper-grain">
      <header className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-5 py-6 sm:px-8">
        <Link to="/" className="squiggle pb-1 text-sm text-foreground/70 transition-colors hover:text-foreground">
          ← back to the portfolio
        </Link>
        <span className="hand text-base text-foreground/50">updated december 2026</span>
      </header>

      <main className="mx-auto max-w-3xl px-5 pb-24 sm:px-8">
        <Reveal>
          <p className="hand text-2xl text-foreground/60">the parts you don&apos;t see in a screenshot</p>
          <h1 className="mt-3 text-[clamp(2.2rem,7vw,3.6rem)] leading-[1.02] tracking-tight">
            Behind the build
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-foreground/70">
            Notes on how this site is put together — the public form, the checks it runs, and where those
            checks stop. Written as a record of decisions, not as a promise.
          </p>
        </Reveal>

        <div className="mt-12 space-y-8">
          {SECTIONS.map((section, index) => (
            <Reveal key={section.kicker} delay={index * 40}>
              <section className="ink-frame rounded-[20px] bg-card px-5 py-6 sm:px-7">
                <p className="hand text-lg leading-none text-foreground/50">{section.kicker}</p>
                <h2 className="mt-2 text-2xl leading-tight tracking-tight">{section.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-foreground/70">{section.body}</p>
                <ul className="mt-4 space-y-2.5 border-l border-dashed border-foreground/30 pl-4">
                  {section.items.map((item) => (
                    <li key={item} className="text-sm leading-relaxed text-foreground/70">
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link
              to="/"
              className="ink-frame ink-shadow-sm rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
            >
              Back to the portfolio
            </Link>
            <Link
              to="/"
              className="squiggle pb-1 text-sm text-foreground/70 transition-colors hover:text-foreground"
            >
              or just say hi
            </Link>
          </div>
        </Reveal>
      </main>
    </div>
  );
}