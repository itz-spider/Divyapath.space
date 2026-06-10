import { createClient } from "@/lib/supabase/server";
import type { Religion, Book, Chapter, Verse } from "@/types/database";

export async function getReligions(): Promise<Religion[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("religions")
    .select("*")
    .order("name");

  if (error) {
    console.error("Error fetching religions:", error);
    return [];
  }

  return data as Religion[];
}

export async function getReligionBySlug(slug: string): Promise<Religion | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("religions")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error) {
    console.error("Error fetching religion:", error);
    return null;
  }

  return data as Religion;
}

export async function getBooks(
  religionId?: string
): Promise<(Book & { religion: Religion })[]> {
  const supabase = await createClient();
  let query = supabase.from("books").select("*, religion:religions(*)");

  if (religionId) {
    query = query.eq("religion_id", religionId);
  }

  const { data, error } = await query.order("title");

  if (error) {
    console.error("Error fetching books:", error);
    return [];
  }

  return data as (Book & { religion: Religion })[];
}

export async function getBookBySlug(
  slug: string
): Promise<(Book & { religion: Religion }) | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("books")
    .select("*, religion:religions(*)")
    .eq("slug", slug)
    .single();

  if (error) {
    console.error("Error fetching book:", error);
    return null;
  }

  return data as Book & { religion: Religion };
}

export async function getChapter(
  bookId: string,
  chapterNumber: number
): Promise<Chapter | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("chapters")
    .select("*")
    .eq("book_id", bookId)
    .eq("number", chapterNumber)
    .single();

  if (error) {
    console.error("Error fetching chapter:", error);
    return null;
  }

  return data as Chapter;
}

export async function getChaptersByBookId(bookId: string): Promise<Chapter[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("chapters")
    .select("*")
    .eq("book_id", bookId)
    .order("number");

  if (error) {
    console.error("Error fetching chapters:", error);
    return [];
  }

  return data as Chapter[];
}

export async function getVerses(chapterId: string): Promise<Verse[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("verses")
    .select("*")
    .eq("chapter_id", chapterId)
    .order("number");

  if (error) {
    console.error("Error fetching verses:", error);
    return [];
  }

  return data as Verse[];
}

export async function getAdjacentChapters(
  bookId: string,
  currentNumber: number
): Promise<{ prev: Chapter | null; next: Chapter | null }> {
  const supabase = await createClient();

  const [prevResult, nextResult] = await Promise.all([
    supabase
      .from("chapters")
      .select("*")
      .eq("book_id", bookId)
      .eq("number", currentNumber - 1)
      .single(),
    supabase
      .from("chapters")
      .select("*")
      .eq("book_id", bookId)
      .eq("number", currentNumber + 1)
      .single(),
  ]);

  return {
    prev: prevResult.data as Chapter | null,
    next: nextResult.data as Chapter | null,
  };
}
