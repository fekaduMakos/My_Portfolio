
import { createBrowserClient } from "@supabase/ssr";

const SUPABASE_URL =
  "https://icxzfdviohtreuuarnqx.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_Ys6nqwPspCqkK3dEF2R3ZQ_c8u5LglL";

export function createClient() {
  if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) {
    throw new Error(
      "Supabase URL or Publishable Key is missing!"
    );
  }

  return createBrowserClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
  );
}
