import { createClient } from "@supabase/supabase-js";

// Prefer env vars; fall back to placeholders. If placeholders, export null to enable demo mode
const supabaseUrl =
  process.env.REACT_APP_SUPABASE_URL || "https://YOUR_PROJECT_ID.supabase.co";
const supabaseAnonKey =
  process.env.REACT_APP_SUPABASE_KEY || "YOUR_SUPABASE_ANON_KEY";

const isConfigured =
  supabaseUrl &&
  supabaseAnonKey &&
  !supabaseUrl.includes("YOUR_PROJECT_ID") &&
  !supabaseAnonKey.includes("YOUR_SUPABASE_ANON_KEY");

export const supabase = isConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;
