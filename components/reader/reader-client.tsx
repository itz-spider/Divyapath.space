"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import type { Verse, Chapter } from "@/types/database";
import { VerseDisplay } from "@/components/reader/verse-display";
import { ReaderToolbar } from "@/components/reader/reader-toolbar";
import { ReadingProgress } from "@/components/reader/reading-progress";
import { useKeyboardShortcuts } from "@/lib/hooks/use-keyboard-shortcuts";

interface ReaderClientProps {
  verses: Verse[];
  bookSlug: string;
  chapterNumber: number;
  totalChapters: number;
  hasPrev: boolean;
  hasNext: boolean;
  chapters: Chapter[];
  bookmarkedVerseIds: string[];
  userId?: string;
  bookId?: string;
  chapterId?: string;
  bookmarkMap?: Record<string, string>;
}

export function ReaderClient({
  verses,
  bookSlug,
  chapterNumber,
  totalChapters,
  hasPrev,
  hasNext,
  chapters,
  bookmarkedVerseIds,
  userId,
  bookId,
  chapterId,
  bookmarkMap = {},
}: ReaderClientProps) {
  const router = useRouter();
  const [fontSize, setFontSize] = useState(18);

  const handleNavigate = useCallback(
    (chapter: number) => {
      router.push(`/read/${bookSlug}/${chapter}`);
    },
    [router, bookSlug]
  );

  useKeyboardShortcuts({
    bookSlug,
    currentChapter: chapterNumber,
    hasPrev,
    hasNext,
    onNavigate: handleNavigate,
  });

  return (
    <>
      {/* Reading progress bar */}
      <ReadingProgress />

      {/* Verses content */}
      <div
        className="mx-auto max-w-3xl px-4"
        style={{ fontSize: `${fontSize}px` }}
      >
        <div className="space-y-0">
          {verses.map((verse) => (
            <VerseDisplay
              key={verse.id}
              verse={verse}
              isBookmarked={bookmarkedVerseIds.includes(verse.id)}
              bookSlug={bookSlug}
              chapterNumber={chapterNumber}
              userId={userId}
              bookId={bookId}
              chapterId={chapterId}
              bookmarkId={bookmarkMap[verse.id]}
            />
          ))}
        </div>

        {verses.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground">
              No verses available for this chapter yet.
            </p>
          </div>
        )}
      </div>

      {/* Floating toolbar */}
      <ReaderToolbar
        bookSlug={bookSlug}
        currentChapter={chapterNumber}
        totalChapters={totalChapters}
        hasPrev={hasPrev}
        hasNext={hasNext}
        chapters={chapters}
        onFontSizeChange={setFontSize}
        currentFontSize={fontSize}
      />
    </>
  );
}
