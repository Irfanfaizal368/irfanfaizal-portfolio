import { Link } from "@tanstack/react-router";
import { profile } from "@/data/site";
import { useAuth } from "@/lib/AuthContext";
import Reveal from "./Reveal";

const LINKS = [
  { label: "Email", href: `mailto:${profile.email}`, note: profile.email },
  { label: "LinkedIn", href: profile.linkedin, note: "linkedin.com/in/irfan-faizal" },
];

export default function Closing({ onOpenDetails, onOpenNotes }) {
  const { user } = useAuth();

  return (
    <section id="contact" className="relative overflow-hidden border-t border-dashed border-foreground/25 px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <p className="hand text-2xl text-foreground/70">one more thing</p>
        </Reveal>

        <Reveal delay={80}>
          <h2 className="mt-3 text-[clamp(2rem,6.5vw,3.8rem)] leading-[1.02] tracking-tight">
            Let&apos;s build something that ships.
          </h2>
        </Reveal>

        <Reveal delay={160}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel={l.href.startsWith("http") ? "noreferrer noopener" : undefined}
                className="ink-frame ink-shadow-sm rounded-full bg-card px-5 py-2.5 text-sm font-medium transition-transform duration-200 hover:-translate-y-0.5"
              >
                {l.label}
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={190}>
          <p className="mt-6 text-sm text-foreground/60">
            <a href={`mailto:${profile.email}`} className="squiggle pb-0.5 hover:text-foreground">
              {profile.email}
            </a>
            <span className="mx-2 text-foreground/30">·</span>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="squiggle pb-0.5 hover:text-foreground"
            >
              LinkedIn
            </a>
          </p>
        </Reveal>

        <Reveal delay={220}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
            <button
              type="button"
              onClick={onOpenDetails}
              className="squiggle pb-1 text-sm text-foreground/70 transition-colors hover:text-foreground"
            >
              The details
            </button>
            <span aria-hidden="true" className="text-foreground/30">
              ·
            </span>
            <button
              type="button"
              onClick={onOpenNotes}
              className="squiggle pb-1 text-sm text-foreground/70 transition-colors hover:text-foreground"
            >
              Read the notes
            </button>
            <span aria-hidden="true" className="text-foreground/30">
              ·
            </span>
            <Link
              to="/engineering-notes"
              className="squiggle pb-1 text-sm text-foreground/70 transition-colors hover:text-foreground"
            >
              Behind the build
            </Link>
            {user?.role === "admin" && (
              <>
                <span aria-hidden="true" className="text-foreground/30">
                  ·
                </span>
                <Link
                  to="/admin"
                  className="squiggle pb-1 text-sm text-foreground/70 transition-colors hover:text-foreground"
                >
                  Moderation
                </Link>
              </>
            )}
          </div>
        </Reveal>

        <Reveal delay={280}>
          <p className="hand mt-16 text-lg text-foreground/50">
            drawn by hand · {profile.name} · {new Date().getFullYear()}
          </p>
        </Reveal>
      </div>
    </section>
  );
}