"use client";

import { useState } from "react";
import Link from "next/link";
import { FontControls } from "@/components/reader/font-controls";
import { ChapterNav } from "@/components/reader/chapter-nav";
import type { Chapter } from "@/types/database";

interface ReaderToolbarProps {
  bookSlug: string;
  currentChapter: number;
  totalChapters: number;
  hasPrev: boolean;
  hasNext: boolean;
  chapters: Chapter[];
  onFontSizeChange: (size: number) => void;
  currentFontSize: number;
}

export function ReaderToolbar({
  bookSlug,
  currentChapter,
  totalChapters,
  hasPrev,
  hasNext,
  chapters,
  onFontSizeChange,
  currentFontSize,
}: ReaderToolbarProps) {
  const [showChapterNav, setShowChapterNav] = useState(false);

  return (
    <>
      {/* Toolbar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t bg-background/80 backdrop-blur-lg supports-[backdrop-filter]:bg-background/60 pb-safe">
        <div className="mx-auto max-w-3xl px-4 py-2">
          <div className="flex items-center justify-between">
            {/* Font controls */}
            <FontControls
              onFontSizeChange={onFontSizeChange}
              currentSize={currentFontSize}
            />

            {/* Chapter navigation */}
            <div className="flex items-center gap-2">
              {hasPrev ? (
                <Link
                  href={`/read/${bookSlug}/${currentChapter - 1}`}
                  className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-muted transition-colors"
                  aria-label="Previous chapter"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </Link>
              ) : (
                <div className="h-8 w-8" />
              )}

              <button
                onClick={() => setShowChapterNav(true)}
                className="px-3 py-1 text-sm font-medium rounded-md hover:bg-muted transition-colors"
              >
                Ch. {currentChapter}/{totalChapters}
              </button>

              {hasNext ? (
                <Link
                  href={`/read/${bookSlug}/${currentChapter + 1}`}
                  className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-muted transition-colors"
                  aria-label="Next chapter"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              ) : (
                <div className="h-8 w-8" />
              )}
            </div>

            {/* Chapter list toggle */}
            <button
              onClick={() => setShowChapterNav(true)}
              className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-muted transition-colors"
              aria-label="Open chapter list"
              title="Chapter list"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Chapter navigation panel */}
      <ChapterNav
        chapters={chapters}
        bookSlug={bookSlug}
        currentChapter={currentChapter}
        open={showChapterNav}
        onClose={() => setShowChapterNav(false)}
      />
    </>
  );
}
