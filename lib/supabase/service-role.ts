import { createClient } from "@supabase/supabase-js";

/**
 * Creates a Supabase client with the service-role key for admin operations.
 * This client bypasses RLS and should only be used in server actions for
 * operations that require elevated privileges (e.g., deleting auth.users entries).
 *
 * Requires SUPABASE_SERVICE_ROLE_KEY environment variable (not NEXT_PUBLIC_).
 */
export function createServiceRoleClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error(
      "Missing SUPABASE_SERVICE_ROLE_KEY or NEXT_PUBLIC_SUPABASE_URL environment variable"
    );
  }

  return createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
