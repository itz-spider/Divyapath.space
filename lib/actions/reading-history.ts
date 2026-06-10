"use server";

import { createClient } from "@/lib/supabase/server";

export async function getReadingHistory(userId: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("reading_history")
    .select(
      `
      *,
      book:books(title, slug, cover_url),
      chapter:chapters(number, title)
    `
    )
    .eq("user_id", userId)
    .order("last_read_at", { ascending: false });

  if (error) {
    return [];
  }

  return data || [];
}

export async function updateReadingProgress(
  userId: string,
  bookId: string,
  chapterId: string,
  verseNumber: number,
  progress: number
) {
  const supabase = await createClient();

  const { error } = await supabase.rpc("update_reading_progress", {
    p_user_id: userId,
    p_book_id: bookId,
    p_chapter_id: chapterId,
    p_verse_number: verseNumber,
    p_progress: progress,
  });

  if (error) {
    return { error: error.message };
  }

  return { error: null };
}

export async function getContinueReading(userId: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("reading_history")
    .select(
      `
      *,
      book:books(title, slug, cover_url),
      chapter:chapters(number, title)
    `
    )
    .eq("user_id", userId)
    .order("last_read_at", { ascending: false })
    .limit(5);

  if (error) {
    return [];
  }

  return data || [];
}
