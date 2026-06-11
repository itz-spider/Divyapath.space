import { createClient } from "@/lib/supabase/client";
import type { Profile } from "@/types/database";

export async function getProfile(userId: string) {
  const supabase = createClient();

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
  const supabase = createClient();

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
  const supabase = createClient();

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
  const supabase = createClient();

  const { error } = await supabase.auth.updateUser({
    password: newPassword,
  });

  if (error) {
    return { error: error.message };
  }

  return { error: null };
}

export async function deleteAccount(userId: string) {
  const supabase = createClient();

  // Delete user data from application tables
  await supabase.from("bookmarks").delete().eq("user_id", userId);
  await supabase.from("reading_history").delete().eq("user_id", userId);
  await supabase.from("profiles").delete().eq("id", userId);

  // Sign out the user (actual auth.users deletion requires service-role key on backend)
  await supabase.auth.signOut();

  return { error: null };
}
