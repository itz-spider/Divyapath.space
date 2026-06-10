"use client";

import Link from "next/link";
import type { Chapter } from "@/types/database";

interface ChapterNavProps {
  chapters: Chapter[];
  bookSlug: string;
  currentChapter: number;
  open: boolean;
  onClose: () => void;
}

export function ChapterNav({
  chapters,
  bookSlug,
  currentChapter,
  open,
  onClose,
}: ChapterNavProps) {
  if (!open) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-sm bg-background border-l shadow-2xl overflow-hidden animate-in slide-in-from-right duration-300">
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b p-4">
            <h2 className="text-lg font-semibold">Chapters</h2>
            <button
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-muted transition-colors"
              aria-label="Close chapter list"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Chapter list */}
          <div className="flex-1 overflow-y-auto p-2">
            <div className="space-y-1">
              {chapters.map((chapter) => {
                const isCurrent = chapter.number === currentChapter;
                return (
                  <Link
                    key={chapter.id}
                    href={`/read/${bookSlug}/${chapter.number}`}
                    onClick={onClose}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors ${
                      isCurrent
                        ? "bg-primary/10 text-primary font-medium"
                        : "hover:bg-muted text-foreground"
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-medium ${
                        isCurrent
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted"
                      }`}
                    >
                      {chapter.number}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm truncate">{chapter.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {chapter.verse_count} verses
                      </p>
                    </div>
                    {isCurrent && (
                      <span className="text-xs text-primary font-medium">
                        Current
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
