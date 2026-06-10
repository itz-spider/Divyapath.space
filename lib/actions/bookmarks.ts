"use server";

import { createClient } from "@/lib/supabase/server";

export async function getBookmarks(userId: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("bookmarks")
    .select(
      `
      *,
      verse:verses(number, text),
      book:books(title, slug),
      chapter:chapters(number, title)
    `
    )
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) {
    return [];
  }

  return data || [];
}

export async function addBookmark(
  userId: string,
  verseId: string,
  bookId: string,
  chapterId: string,
  note?: string
) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("bookmarks")
    .insert({
      user_id: userId,
      verse_id: verseId,
      book_id: bookId,
      chapter_id: chapterId,
      note: note || null,
    })
    .select()
    .single();

  if (error) {
    return { error: error.message, data: null };
  }

  return { error: null, data };
}

export async function removeBookmark(bookmarkId: string, userId: string) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("bookmarks")
    .delete()
    .eq("id", bookmarkId)
    .eq("user_id", userId);

  if (error) {
    return { error: error.message };
  }

  return { error: null };
}

export async function updateBookmarkNote(
  bookmarkId: string,
  userId: string,
  note: string
) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("bookmarks")
    .update({ note })
    .eq("id", bookmarkId)
    .eq("user_id", userId);

  if (error) {
    return { error: error.message };
  }

  return { error: null };
}
