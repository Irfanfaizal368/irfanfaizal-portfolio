
import { createServerFn } from "@tanstack/react-start";
import { setResponseStatus, getRequest } from "@tanstack/react-start/server";
import { z } from "zod";
import { requireUser } from "@/lib/auth-middleware";
import { supabaseAdmin } from "@/lib/supabase.server";

const LIMITS = { name: 30, text: 280 };
const RATE = { limit: 6, windowMs: 10 * 60 * 1000 };
const DUPLICATE_WINDOW_MS = 10 * 60 * 1000;

const noteSchema = z.object({
  name: z.string().max(200),
  text: z.string().max(2000),
  altcha: z.string().max(4096).optional().default(""),
  website: z.string().max(200).optional().default(""),
});

const forbidden = () => {
  setResponseStatus(403);
  return Object.assign(new Error("Forbidden"), {
    status: 403,
    code: "FORBIDDEN",
  });
};

export const getAltchaChallenge = createServerFn({ method: "GET" }).handler(
  async () => {
    const [{ createChallenge }, security] = await Promise.all([
      import("altcha-lib"),
      import("./security.server.js"),
    ]);

    const hmacKey = await security.getAltchaKey();

    return createChallenge({
      hmacKey,
      maxNumber: 50000,
      expires: new Date(Date.now() + 10 * 60 * 1000),
    });
  },
);

export const submitNote = createServerFn({ method: "POST" })
  .validator(noteSchema)
  .handler(async ({ data }) => {
    try {
      const security = await import("./security.server.js");
      const { cleanText, clientKey, getAltchaKey, hashHex, rateLimit } = security;

      if (data.website) return { ok: true };

      const name = cleanText(data.name, LIMITS.name + 1);
      const text = cleanText(data.text, LIMITS.text + 1);

      const fields = {};

      if (!name) fields.name = "Add a name";
      else if (name.length > LIMITS.name) {
        fields.name = `Keep it under ${LIMITS.name} characters`;
      }

      if (!text) fields.text = "Write something first";
      else if (text.length > LIMITS.text) {
        fields.text = `Keep it under ${LIMITS.text} characters`;
      }

      if (Object.keys(fields).length) {
        return { ok: false, reason: "invalid", fields };
      }

      const key = await clientKey(getRequest(), "notes");
      const gate = await rateLimit({ key, ...RATE });

      if (!gate.allowed) {
        return {
          ok: false,
          reason: "rate_limited",
          retryAfter: gate.retryAfter,
        };
      }

      const hmacKey = await getAltchaKey();
      let verified = false;

      if (data.altcha) {
        try {
          const { verifySolution } = await import("altcha-lib");
          verified = await verifySolution(data.altcha, hmacKey, true);
        } catch {
          verified = false;
        }
      }

      if (!verified) return { ok: false, reason: "captcha" };

      const fingerprint = await hashHex(
        `${name.toLowerCase()}|${text.toLowerCase()}`,
      );

      const { data: recent, error: duplicateError } = await supabaseAdmin
        .from("notes")
        .select("id, created_at")
        .eq("fingerprint", fingerprint)
        .in("status", ["pending", "approved"])
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle();

      if (duplicateError) throw duplicateError;

      if (
        recent &&
        Date.now() - Date.parse(recent.created_at) < DUPLICATE_WINDOW_MS
      ) {
        return { ok: true, duplicate: true };
      }

      const { error: insertError } = await supabaseAdmin.from("notes").insert({
        name,
        text,
        fingerprint,
        status: "pending",
      });

      if (insertError) throw insertError;

      return { ok: true, pending: true };
    } catch (error) {
      console.error("Guestbook submission failed:", error);
      return { ok: false, reason: "error" };
    }
  });

export const listApprovedNotes = createServerFn({ method: "GET" }).handler(
  async () => {
    const { data, error } = await supabaseAdmin
      .from("notes")
      .select("id, name, text, created_at")
      .eq("status", "approved")
      .order("created_at", { ascending: false })
      .limit(60);

    if (error) throw error;

    return (data ?? []).map((note) => ({
      id: note.id,
      name: note.name,
      text: note.text,
      created_date: note.created_at,
    }));
  },
);

export const countApprovedNotes = createServerFn({ method: "GET" }).handler(
  async () => {
    const { count, error } = await supabaseAdmin
      .from("notes")
      .select("*", { count: "exact", head: true })
      .eq("status", "approved");

    if (error) throw error;
    return count ?? 0;
  },
);

const STATUSES = ["pending", "approved", "rejected"];

export const moderationSummary = createServerFn({ method: "GET" })
  .middleware([requireUser])
  .handler(async ({ context }) => {
    if (context.user.role !== "admin") throw forbidden();

    const results = await Promise.all(
      STATUSES.map((status) =>
        supabaseAdmin
          .from("notes")
          .select("*", { count: "exact", head: true })
          .eq("status", status),
      ),
    );

    for (const result of results) {
      if (result.error) throw result.error;
    }

    return {
      pending: results[0].count ?? 0,
      approved: results[1].count ?? 0,
      rejected: results[2].count ?? 0,
    };
  });

export const listNotesForModeration = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(z.object({
    status: z.enum(["pending", "approved", "rejected"]),
  }))
  .handler(async ({ data, context }) => {
    if (context.user.role !== "admin") throw forbidden();

    const { data: notes, error } = await supabaseAdmin
      .from("notes")
      .select("id, name, text, status, created_at")
      .eq("status", data.status)
      .order("created_at", { ascending: false })
      .limit(100);

    if (error) throw error;

    return (notes ?? []).map((note) => ({
      id: note.id,
      name: note.name,
      text: note.text,
      status: note.status,
      created_date: note.created_at,
    }));
  });

export const moderateNote = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(z.object({
    id: z.string().min(1),
    action: z.enum(["approve", "reject", "delete"]),
  }))
  .handler(async ({ data, context }) => {
    if (context.user.role !== "admin") throw forbidden();

    if (data.action === "delete") {
      const { error } = await supabaseAdmin
        .from("notes")
        .delete()
        .eq("id", data.id);

      if (error) throw error;
      return { ok: true };
    }

    const { error } = await supabaseAdmin
      .from("notes")
      .update({
        status: data.action === "approve" ? "approved" : "rejected",
      })
      .eq("id", data.id);

    if (error) throw error;
    return { ok: true };
  });
