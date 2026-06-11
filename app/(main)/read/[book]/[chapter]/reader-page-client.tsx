"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  getBookBySlug,
  getChapter,
  getChaptersByBookId,
  getVerses,
  getAdjacentChapters,
} from "@/lib/actions/content";
import { createClient } from "@/lib/supabase/client";
import { ReaderClient } from "@/components/reader/reader-client";
import { Skeleton } from "@/components/ui/skeleton";
import type { Book, Religion, Chapter, Verse } from "@/types/database";

export function ReaderPageClient() {
  const params = useParams();
  const bookSlug = params.book as string;
  const chapterStr = params.chapter as string;

  const [book, setBook] = useState<(Book & { religion: Religion }) | null>(null);
  const [chapter, setChapter] = useState<Chapter | null>(null);
  const [verses, setVerses] = useState<Verse[]>([]);
  const [adjacentChapters, setAdjacentChapters] = useState<{
    prev: Chapter | null;
    next: Chapter | null;
  }>({ prev: null, next: null });
  const [allChapters, setAllChapters] = useState<Chapter[]>([]);
  const [bookmarkedVerseIds, setBookmarkedVerseIds] = useState<string[]>([]);
  const [bookmarkMap, setBookmarkMap] = useState<Record<string, string>>({});
  const [userId, setUserId] = useState<string | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    async function loadData() {
      if (!bookSlug || !chapterStr) return;

      const bookData = await getBookBySlug(bookSlug);
      if (!bookData) {
        setNotFound(true);
        setIsLoading(false);
        return;
      }

      const chapterNumber = parseInt(chapterStr, 10);
      if (isNaN(chapterNumber)) {
        setNotFound(true);
        setIsLoading(false);
        return;
      }

      const chapterData = await getChapter(bookData.id, chapterNumber);
      if (!chapterData) {
        setNotFound(true);
        setIsLoading(false);
        return;
      }

      setBook(bookData);
      setChapter(chapterData);

      const [versesData, adjacent, chapters] = await Promise.all([
        getVerses(chapterData.id),
        getAdjacentChapters(bookData.id, chapterNumber),
        getChaptersByBookId(bookData.id),
      ]);

      setVerses(versesData);
      setAdjacentChapters(adjacent);
      setAllChapters(chapters);

      // Fetch bookmarks for authenticated user
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();

      if (user) {
        setUserId(user.id);
        const { data: bookmarks } = await supabase
          .from("bookmarks")
          .select("id, verse_id")
          .eq("user_id", user.id)
          .eq("chapter_id", chapterData.id);

        if (bookmarks && bookmarks.length > 0) {
          setBookmarkedVerseIds(bookmarks.map((b) => b.verse_id));
          setBookmarkMap(
            Object.fromEntries(bookmarks.map((b) => [b.verse_id, b.id]))
          );
        }
      }

      setIsLoading(false);
    }

    loadData();
  }, [bookSlug, chapterStr]);

  if (notFound) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Not Found</h1>
        <p className="text-muted-foreground mb-6">
          The chapter you are looking for does not exist.
        </p>
        <Link href="/books" className="text-primary hover:underline">
          Browse all books
        </Link>
      </div>
    );
  }

  if (isLoading || !book || !chapter) {
    return (
      <div className="min-h-screen pb-20">
        <header className="pt-8 pb-6 md:pt-12 md:pb-8 text-center border-b mb-8">
          <div className="mx-auto max-w-3xl px-4">
            <Skeleton className="h-4 w-32 mx-auto mb-2" />
            <Skeleton className="h-8 w-64 mx-auto" />
          </div>
        </header>
        <div className="mx-auto max-w-3xl px-4 space-y-6">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="space-y-2">
              <Skeleton className="h-4 w-8" />
              <Skeleton className="h-16 w-full" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  const chapterNumber = parseInt(chapterStr, 10);

  return (
    <div className="min-h-screen pb-20">
      {/* Chapter header */}
      <header className="pt-8 pb-6 md:pt-12 md:pb-8 text-center border-b mb-8">
        <div className="mx-auto max-w-3xl px-4">
          <Link
            href={`/book/${book.slug}`}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            {book.title}
          </Link>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight mt-2">
            Chapter {chapter.number}: {chapter.title}
          </h1>
        </div>
      </header>

      {/* Verses */}
      <ReaderClient
        verses={verses}
        bookSlug={book.slug}
        chapterNumber={chapterNumber}
        totalChapters={book.chapter_count}
        hasPrev={adjacentChapters.prev !== null}
        hasNext={adjacentChapters.next !== null}
        chapters={allChapters}
        bookmarkedVerseIds={bookmarkedVerseIds}
        userId={userId}
        bookId={book.id}
        chapterId={chapter.id}
        bookmarkMap={bookmarkMap}
      />

      {/* Bottom chapter navigation */}
      <div className="mx-auto max-w-3xl px-4 py-8 mt-8 border-t">
        <div className="flex items-center justify-between">
          {adjacentChapters.prev ? (
            <Link
              href={`/read/${book.slug}/${adjacentChapters.prev.number}`}
              className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <div className="text-left">
                <p className="text-muted-foreground text-xs">Previous</p>
                <p>Ch. {adjacentChapters.prev.number}: {adjacentChapters.prev.title}</p>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {adjacentChapters.next ? (
            <Link
              href={`/read/${book.slug}/${adjacentChapters.next.number}`}
              className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors text-right"
            >
              <div>
                <p className="text-muted-foreground text-xs">Next</p>
                <p>Ch. {adjacentChapters.next.number}: {adjacentChapters.next.title}</p>
              </div>
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          ) : (
            <div />
          )}
        </div>
      </div>
    </div>
  );
}
