import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getBookBySlug,
  getChapter,
  getChaptersByBookId,
  getVerses,
  getAdjacentChapters,
} from "@/lib/actions/content";
import { createClient } from "@/lib/supabase/server";
import { ReaderClient } from "@/components/reader/reader-client";

interface ReaderPageProps {
  params: Promise<{ book: string; chapter: string }>;
}

export async function generateMetadata({
  params,
}: ReaderPageProps): Promise<Metadata> {
  const { book: bookSlug, chapter: chapterStr } = await params;
  const book = await getBookBySlug(bookSlug);

  if (!book) {
    return { title: "Not Found | DivyaPath" };
  }

  const chapterNumber = parseInt(chapterStr, 10);
  const chapter = await getChapter(book.id, chapterNumber);

  if (!chapter) {
    return { title: `${book.title} | DivyaPath` };
  }

  return {
    title: `Chapter ${chapter.number}: ${chapter.title} - ${book.title} | DivyaPath`,
    description: `Read Chapter ${chapter.number}: ${chapter.title} from ${book.title} on DivyaPath.`,
  };
}

export default async function ReaderPage({ params }: ReaderPageProps) {
  const { book: bookSlug, chapter: chapterStr } = await params;
  const book = await getBookBySlug(bookSlug);

  if (!book) {
    notFound();
  }

  const chapterNumber = parseInt(chapterStr, 10);

  if (isNaN(chapterNumber)) {
    notFound();
  }

  const chapter = await getChapter(book.id, chapterNumber);

  if (!chapter) {
    notFound();
  }

  const [verses, adjacentChapters, allChapters] = await Promise.all([
    getVerses(chapter.id),
    getAdjacentChapters(book.id, chapterNumber),
    getChaptersByBookId(book.id),
  ]);

  // Fetch bookmarks for the authenticated user
  let bookmarkedVerseIds: string[] = [];
  let bookmarkMap: Record<string, string> = {};
  let userId: string | undefined;

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (user) {
    userId = user.id;
    const { data: bookmarks } = await supabase
      .from("bookmarks")
      .select("id, verse_id")
      .eq("user_id", user.id)
      .eq("chapter_id", chapter.id);

    if (bookmarks && bookmarks.length > 0) {
      bookmarkedVerseIds = bookmarks.map((b) => b.verse_id);
      bookmarkMap = Object.fromEntries(
        bookmarks.map((b) => [b.verse_id, b.id])
      );
    }
  }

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
