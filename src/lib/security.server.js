
import { supabaseAdmin } from "@/lib/supabase.server";

const encoder = new TextEncoder();

const toHex = (buffer) =>
  [...new Uint8Array(buffer)]
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");

export async function hashHex(value) {
  return toHex(
    await crypto.subtle.digest("SHA-256", encoder.encode(value)),
  );
}

export async function getAltchaKey() {
  const { data, error } = await supabaseAdmin
    .from("server_settings")
    .select("value")
    .eq("name", "altcha_hmac_key")
    .maybeSingle();

  if (error) throw error;
  if (data?.value) return data.value;

  const value = toHex(crypto.getRandomValues(new Uint8Array(32)));

  const { error: insertError } = await supabaseAdmin
    .from("server_settings")
    .upsert(
      { name: "altcha_hmac_key", value },
      { onConflict: "name", ignoreDuplicates: true },
    );

  if (insertError) throw insertError;

  const { data: saved, error: readError } = await supabaseAdmin
    .from("server_settings")
    .select("value")
    .eq("name", "altcha_hmac_key")
    .single();

  if (readError) throw readError;
  return saved.value;
}

const clientAddress = (request) => {
  const headers = request?.headers;
  const forwarded = headers?.get("x-forwarded-for")?.split(",")[0]?.trim();

  return headers?.get("x-real-ip") || forwarded || "unknown";
};

export async function clientKey(request, bucket) {
  return (
    await hashHex(`${clientAddress(request)}|${bucket}`)
  ).slice(0, 32);
}

export async function rateLimit({ key, limit, windowMs }) {
  const { data, error } = await supabaseAdmin.rpc("check_rate_limit", {
    p_key: key,
    p_limit: limit,
    p_window_ms: windowMs,
  });

  if (error) throw error;

  const result = data?.[0];

  return {
    allowed: result?.allowed === true,
    retryAfter: result?.retry_after || 0,
  };
}

export function cleanText(value, max) {
  return String(value ?? "")
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}
