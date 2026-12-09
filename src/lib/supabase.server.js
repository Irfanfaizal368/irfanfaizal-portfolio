
import { createClient } from "@supabase/supabase-js";
import { serverEnv } from "@/lib/server-env";

export const supabaseAdmin = createClient(
  serverEnv.supabaseUrl,
  serverEnv.supabaseSecretKey,
  {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  },
);

export async function verifySupabaseUser(request) {
  const authorization = request.headers.get("authorization");
  const token = authorization?.startsWith("Bearer ")
    ? authorization.slice(7)
    : null;

  if (!token) return null;

  const { data, error } = await supabaseAdmin.auth.getUser(token);

  if (error || !data.user) return null;

  return {
    id: data.user.id,
    email: data.user.email,
    role: data.user.app_metadata?.role || "user",
  };
}
