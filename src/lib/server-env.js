
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

export const serverEnv = {
  supabaseUrl:
    process.env.SUPABASE_URL ||
    process.env.VITE_SUPABASE_URL,

  supabaseSecretKey: process.env.SUPABASE_SECRET_KEY,
};

if (!serverEnv.supabaseUrl || !serverEnv.supabaseSecretKey) {
  throw new Error("Missing server-side Supabase environment variables.");
}
