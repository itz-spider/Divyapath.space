"use client";

import { useState } from "react";
import type { Verse } from "@/types/database";
import { VerseActions } from "@/components/reader/verse-actions";

interface VerseDisplayProps {
  verse: Verse;
  isBookmarked: boolean;
  bookSlug: string;
  chapterNumber: number;
  userId?: string;
  bookId?: string;
  chapterId?: string;
  bookmarkId?: string;
}

export function VerseDisplay({
  verse,
  isBookmarked,
  bookSlug,
  chapterNumber,
  userId,
  bookId,
  chapterId,
  bookmarkId,
}: VerseDisplayProps) {
  const [showTranslation, setShowTranslation] = useState(false);
  const [showTransliteration, setShowTransliteration] = useState(false);
  const [showCommentary, setShowCommentary] = useState(false);

  return (
    <div
      id={`verse-${verse.number}`}
      className="group relative py-6 scroll-mt-20"
    >
      <div className="flex gap-4">
        {/* Verse number */}
        <span className="flex-shrink-0 text-xs font-medium text-muted-foreground/60 pt-1.5 w-6 text-right select-none">
          {verse.number}
        </span>

        {/* Verse content */}
        <div className="flex-1 space-y-3">
          {/* Main text */}
          <p className="font-serif text-lg md:text-xl leading-relaxed text-foreground">
            {verse.text}
          </p>

          {/* Toggle buttons */}
          <div className="flex flex-wrap gap-2">
            {verse.translation && (
              <button
                onClick={() => setShowTranslation(!showTranslation)}
                className={`text-xs px-2.5 py-1 rounded-full border transition-colors ${
                  showTranslation
                    ? "bg-primary/10 border-primary/30 text-primary"
                    : "border-muted-foreground/20 text-muted-foreground hover:border-primary/30 hover:text-primary"
                }`}
              >
                Translation
              </button>
            )}
            {verse.transliteration && (
              <button
                onClick={() => setShowTransliteration(!showTransliteration)}
                className={`text-xs px-2.5 py-1 rounded-full border transition-colors ${
                  showTransliteration
                    ? "bg-primary/10 border-primary/30 text-primary"
                    : "border-muted-foreground/20 text-muted-foreground hover:border-primary/30 hover:text-primary"
                }`}
              >
                Transliteration
              </button>
            )}
            {verse.commentary && (
              <button
                onClick={() => setShowCommentary(!showCommentary)}
                className={`text-xs px-2.5 py-1 rounded-full border transition-colors ${
                  showCommentary
                    ? "bg-primary/10 border-primary/30 text-primary"
                    : "border-muted-foreground/20 text-muted-foreground hover:border-primary/30 hover:text-primary"
                }`}
              >
                Commentary
              </button>
            )}
          </div>

          {/* Expandable sections */}
          {showTranslation && verse.translation && (
            <div className="pl-4 border-l-2 border-primary/30">
              <p className="text-base text-muted-foreground leading-relaxed italic">
                {verse.translation}
              </p>
            </div>
          )}

          {showTransliteration && verse.transliteration && (
            <div className="pl-4 border-l-2 border-amber-500/30">
              <p className="text-base text-muted-foreground leading-relaxed font-mono text-sm">
                {verse.transliteration}
              </p>
            </div>
          )}

          {showCommentary && verse.commentary && (
            <div className="pl-4 border-l-2 border-emerald-500/30 bg-muted/30 rounded-r-lg p-3">
              <p className="text-sm text-muted-foreground leading-relaxed">
                {verse.commentary}
              </p>
            </div>
          )}

          {/* Actions */}
          <VerseActions
            verse={verse}
            isBookmarked={isBookmarked}
            bookSlug={bookSlug}
            chapterNumber={chapterNumber}
            userId={userId}
            bookId={bookId}
            chapterId={chapterId}
            bookmarkId={bookmarkId}
          />
        </div>
      </div>

      {/* Separator */}
      <div className="absolute bottom-0 left-10 right-0 h-px bg-border/50" />
    </div>
  );
}
