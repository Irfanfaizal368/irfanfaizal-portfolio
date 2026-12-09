import { useEffect } from "react";
import { details } from "@/data/site";
import { CloseButton } from "./SiteNav";

export default function DetailsPanel({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  return (
    <div
      className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`}
      aria-hidden={!open}
    >
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-foreground/25 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="The details"
        className={`absolute right-0 top-0 flex h-full w-full max-w-xl flex-col border-l-[1.5px] border-foreground bg-background transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-start justify-between gap-4 border-b border-dashed border-foreground/25 px-5 py-5 sm:px-7">
          <div>
            <p className="hand text-xl text-foreground/60">the boring bits, honestly</p>
            <h2 className="mt-1 text-3xl tracking-tight">The details</h2>
          </div>
          <CloseButton onClick={onClose} />
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7">
          <section>
            <h3 className="text-[11px] uppercase tracking-[0.26em] text-foreground/45">Journey</h3>
            <ul className="mt-4 space-y-5 border-l border-dashed border-foreground/30 pl-5">
              {details.journey.map((j) => (
                <li key={j.what} className="relative">
                  <span className="absolute -left-[26px] top-1.5 h-2.5 w-2.5 rounded-full border-[1.5px] border-foreground bg-card" />
                  <p className="hand text-lg leading-none text-foreground/55">{j.when}</p>
                  <p className="mt-1 text-base font-medium">{j.what}</p>
                  <p className="text-sm text-foreground/60">{j.where}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-9">
            <h3 className="text-[11px] uppercase tracking-[0.26em] text-foreground/45">Skills</h3>
            <dl className="mt-4 space-y-3">
              {details.skills.map((s) => (
                <div key={s.group} className="grid grid-cols-[100px_1fr] gap-3 border-b border-dashed border-foreground/20 pb-3">
                  <dt className="text-sm font-medium">{s.group}</dt>
                  <dd className="text-sm leading-relaxed text-foreground/65">{s.items}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mt-9">
            <h3 className="text-[11px] uppercase tracking-[0.26em] text-foreground/45">Education</h3>
            <div className="mt-4 space-y-4">
              {details.education.map((e) => (
                <div key={e.title} className="ink-frame ink-shadow-sm rounded-[14px] bg-card px-4 py-3">
                  <p className="text-base font-medium">{e.title}</p>
                  <p className="text-sm text-foreground/60">{e.meta}</p>
                  <p className="hand mt-1 text-base text-foreground/45">{e.note}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-9 pb-4">
            <h3 className="text-[11px] uppercase tracking-[0.26em] text-foreground/45">Certifications</h3>
            <ul className="mt-4 space-y-4">
              {details.certifications.map((c) => (
                <li key={c.title} className="border-b border-dashed border-foreground/20 pb-3 last:border-0">
                  <p className="text-base font-medium leading-snug">{c.title}</p>
                  <p className="text-sm text-foreground/60">
                    {c.issuer} · {c.meta}
                  </p>
                  {c.skills && <p className="mt-1 text-xs text-foreground/45">Skills: {c.skills}</p>}
                  {c.credentialId && (
                    <p className="mt-1 break-all font-mono text-[10px] leading-relaxed text-foreground/35">
                      ID {c.credentialId}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </aside>
    </div>
  );
}