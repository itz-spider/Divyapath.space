import { createClient } from "@/lib/supabase/server";
import type { Book, Religion, Verse, ReadingHistory, Chapter } from "@/types/database";

export async function getFeaturedReligions(): Promise<Religion[]> {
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

export async function getPopularBooks(): Promise<(Book & { religion: Religion })[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("books")
    .select("*, religion:religions(*)")
    .eq("is_featured", true)
    .order("title");

  if (error) {
    console.error("Error fetching popular books:", error);
    return [];
  }

  return data as (Book & { religion: Religion })[];
}

export async function getDailyWisdom(): Promise<{
  verse: Verse;
  book: Book;
  religion: Religion;
} | null> {
  const supabase = await createClient();
  const today = new Date().toISOString().split("T")[0];

  const { data, error } = await supabase
    .from("daily_quotes")
    .select(
      `
      *,
      verse:verses(*),
      religion:religions(*)
    `
    )
    .eq("date", today)
    .eq("is_active", true)
    .single();

  if (error || !data) {
    return null;
  }

  // Get the book for this verse
  const { data: bookData } = await supabase
    .from("books")
    .select("*")
    .eq("id", (data.verse as Verse).book_id)
    .single();

  if (!bookData) {
    return null;
  }

  return {
    verse: data.verse as Verse,
    book: bookData as Book,
    religion: data.religion as Religion,
  };
}

export async function getContinueReading(
  userId: string
): Promise<(ReadingHistory & { book: Book; chapter: Chapter })[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("reading_history")
    .select("*, book:books(*), chapter:chapters(*)")
    .eq("user_id", userId)
    .order("last_read_at", { ascending: false })
    .limit(10);

  if (error) {
    console.error("Error fetching reading history:", error);
    return [];
  }

  return data as (ReadingHistory & { book: Book; chapter: Chapter })[];
}

export async function getRecentlyAdded(): Promise<(Book & { religion: Religion })[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("books")
    .select("*, religion:religions(*)")
    .order("created_at", { ascending: false })
    .limit(5);

  if (error) {
    console.error("Error fetching recently added books:", error);
    return [];
  }

  return data as (Book & { religion: Religion })[];
}
