"use server";

import { createClient } from "@/lib/supabase/server";
import { createServiceRoleClient } from "@/lib/supabase/service-role";
import type { Profile } from "@/types/database";

export async function getProfile(userId: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .single();

  if (error) {
    return null;
  }

  return data as Profile;
}

export async function updateProfile(
  userId: string,
  data: { full_name?: string; username?: string; avatar_url?: string }
) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("profiles")
    .update({
      ...data,
      updated_at: new Date().toISOString(),
    })
    .eq("id", userId);

  if (error) {
    return { error: error.message };
  }

  return { error: null };
}

export async function getReadingStats(userId: string) {
  const supabase = await createClient();

  const [booksResult, bookmarksResult, historyResult] = await Promise.all([
    supabase
      .from("reading_history")
      .select("book_id", { count: "exact" })
      .eq("user_id", userId),
    supabase
      .from("bookmarks")
      .select("id", { count: "exact" })
      .eq("user_id", userId),
    supabase
      .from("reading_history")
      .select("verse_number")
      .eq("user_id", userId),
  ]);

  const booksReading = booksResult.count || 0;
  const totalBookmarks = bookmarksResult.count || 0;
  const chaptersCompleted = historyResult.data?.length || 0;

  return {
    booksReading,
    totalBookmarks,
    chaptersCompleted,
  };
}

export async function changePassword(newPassword: string) {
  const supabase = await createClient();

  const { error } = await supabase.auth.updateUser({
    password: newPassword,
  });

  if (error) {
    return { error: error.message };
  }

  return { error: null };
}

export async function deleteAccount(userId: string) {
  const supabase = await createClient();

  // Delete user data from application tables
  await supabase.from("bookmarks").delete().eq("user_id", userId);
  await supabase.from("reading_history").delete().eq("user_id", userId);
  await supabase.from("profiles").delete().eq("id", userId);

  // Delete the auth.users entry using the service-role client
  const serviceClient = createServiceRoleClient();
  const { error: deleteAuthError } = await serviceClient.auth.admin.deleteUser(userId);

  if (deleteAuthError) {
    // If service role key is not configured, sign out anyway but return a warning
    await supabase.auth.signOut();
    return { error: `Profile data deleted but auth record removal failed: ${deleteAuthError.message}` };
  }

  // Sign out the user
  await supabase.auth.signOut();

  return { error: null };
}
