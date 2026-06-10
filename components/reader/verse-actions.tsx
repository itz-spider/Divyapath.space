"use client";

import { useState } from "react";
import type { Verse } from "@/types/database";
import { useToast } from "@/components/ui/use-toast";
import { addBookmark, removeBookmark } from "@/lib/actions/bookmarks";

interface VerseActionsProps {
  verse: Verse;
  isBookmarked: boolean;
  bookSlug: string;
  chapterNumber: number;
  userId?: string;
  bookId?: string;
  chapterId?: string;
  bookmarkId?: string;
}

export function VerseActions({
  verse,
  isBookmarked,
  bookSlug,
  chapterNumber,
  userId,
  bookId,
  chapterId,
  bookmarkId: initialBookmarkId,
}: VerseActionsProps) {
  const [bookmarked, setBookmarked] = useState(isBookmarked);
  const [currentBookmarkId, setCurrentBookmarkId] = useState<string | undefined>(initialBookmarkId);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleBookmark = async () => {
    if (!userId || !bookId || !chapterId) {
      toast({
        title: "Sign in required",
        description: "Please sign in to bookmark verses",
      });
      return;
    }

    setLoading(true);
    try {
      if (bookmarked && currentBookmarkId) {
        // Remove bookmark
        const result = await removeBookmark(currentBookmarkId, userId);
        if (result.error) {
          toast({ title: "Error", description: result.error });
          return;
        }
        setBookmarked(false);
        setCurrentBookmarkId(undefined);
        toast({
          title: "Bookmark removed",
          description: "Removed from your bookmarks",
        });
      } else {
        // Add bookmark
        const result = await addBookmark(userId, verse.id, bookId, chapterId);
        if (result.error) {
          toast({ title: "Error", description: result.error });
          return;
        }
        setBookmarked(true);
        setCurrentBookmarkId(result.data?.id);
        toast({
          title: "Verse bookmarked",
          description: "Added to your bookmarks",
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    const text = verse.text + (verse.translation ? `\n\n${verse.translation}` : "");
    try {
      await navigator.clipboard.writeText(text);
      toast({
        title: "Verse copied to clipboard",
      });
    } catch {
      toast({
        title: "Failed to copy",
        description: "Could not copy to clipboard",
      });
    }
  };

  const handleShare = async () => {
    const url = `${window.location.origin}/read/${bookSlug}/${chapterNumber}#verse-${verse.number}`;
    try {
      await navigator.clipboard.writeText(url);
      toast({
        title: "Link copied",
        description: "Verse link copied to clipboard",
      });
    } catch {
      toast({
        title: "Failed to copy link",
      });
    }
  };

  return (
    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
      {/* Bookmark button */}
      <button
        onClick={handleBookmark}
        disabled={loading}
        className="p-1.5 rounded-md hover:bg-muted transition-colors disabled:opacity-50"
        aria-label={bookmarked ? "Remove bookmark" : "Add bookmark"}
        title={bookmarked ? "Remove bookmark" : "Bookmark this verse"}
      >
        <svg
          className={`h-4 w-4 ${bookmarked ? "fill-primary text-primary" : "text-muted-foreground"}`}
          fill={bookmarked ? "currentColor" : "none"}
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
          />
        </svg>
      </button>

      {/* Copy button */}
      <button
        onClick={handleCopy}
        className="p-1.5 rounded-md hover:bg-muted transition-colors"
        aria-label="Copy verse"
        title="Copy verse text"
      >
        <svg
          className="h-4 w-4 text-muted-foreground"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
          />
        </svg>
      </button>

      {/* Share button */}
      <button
        onClick={handleShare}
        className="p-1.5 rounded-md hover:bg-muted transition-colors"
        aria-label="Share verse"
        title="Copy shareable link"
      >
        <svg
          className="h-4 w-4 text-muted-foreground"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
          />
        </svg>
      </button>
    </div>
  );
}
