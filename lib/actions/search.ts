"use server";

import { createClient } from "@/lib/supabase/server";
import type { Book, Religion } from "@/types/database";

export interface SearchResults {
  books: (Book & { religion: Religion })[];
  verses: {
    verse_id: string;
    verse_number: number;
    verse_text: string;
    verse_translation: string | null;
    chapter_id: string;
    chapter_number: number;
    chapter_title: string;
    book_id: string;
    book_title: string;
    book_slug: string;
    religion_name: string;
    rank: number;
  }[];
}

export async function searchAll(
  query: string,
  religionId?: string
): Promise<SearchResults> {
  if (!query || query.trim().length === 0) {
    return { books: [], verses: [] };
  }

  const supabase = await createClient();

  // Escape LIKE wildcard characters in user input to prevent unintended pattern matching
  const escapedQuery = query
    .replace(/\\/g, "\\\\")
    .replace(/%/g, "\\%")
    .replace(/_/g, "\\_");

  // Search books
  let booksQuery = supabase
    .from("books")
    .select("*, religion:religions(*)")
    .ilike("title", `%${escapedQuery}%`);

  if (religionId) {
    booksQuery = booksQuery.eq("religion_id", religionId);
  }

  const { data: books } = await booksQuery.limit(10);

  // Search verses using the search_content database function
  const { data: verses } = await supabase.rpc("search_content", {
    search_query: query,
    result_limit: 20,
  });

  // Filter verses by religion if needed
  let filteredVerses = verses || [];
  if (religionId && filteredVerses.length > 0) {
    // We need to filter by religion - fetch books for this religion
    const { data: religionBooks } = await supabase
      .from("books")
      .select("id")
      .eq("religion_id", religionId);

    const bookIds = new Set(religionBooks?.map((b) => b.id) || []);
    filteredVerses = filteredVerses.filter((v: { book_id: string }) =>
      bookIds.has(v.book_id)
    );
  }

  return {
    books: (books as (Book & { religion: Religion })[]) || [],
    verses: filteredVerses || [],
  };
}
