"use client";

import { useEffect, useCallback } from "react";

interface KeyboardShortcutsOptions {
  bookSlug: string;
  currentChapter: number;
  hasPrev: boolean;
  hasNext: boolean;
  onNavigate: (chapter: number) => void;
  onToggleBookmark?: () => void;
  onClose?: () => void;
}

export function useKeyboardShortcuts({
  currentChapter,
  hasPrev,
  hasNext,
  onNavigate,
  onToggleBookmark,
  onClose,
}: KeyboardShortcutsOptions) {
  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      // Don't trigger if user is typing in an input
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      switch (event.key) {
        case "ArrowLeft":
          if (hasPrev) {
            onNavigate(currentChapter - 1);
          }
          break;
        case "ArrowRight":
          if (hasNext) {
            onNavigate(currentChapter + 1);
          }
          break;
        case "j": {
          // Scroll to next verse
          const currentVerse = getCurrentVisibleVerse();
          if (currentVerse !== null) {
            const nextVerse = document.getElementById(
              `verse-${currentVerse + 1}`
            );
            if (nextVerse) {
              nextVerse.scrollIntoView({ behavior: "smooth", block: "center" });
            }
          }
          break;
        }
        case "k": {
          // Scroll to previous verse
          const visibleVerse = getCurrentVisibleVerse();
          if (visibleVerse !== null && visibleVerse > 1) {
            const prevVerse = document.getElementById(
              `verse-${visibleVerse - 1}`
            );
            if (prevVerse) {
              prevVerse.scrollIntoView({ behavior: "smooth", block: "center" });
            }
          }
          break;
        }
        case "b":
          if (onToggleBookmark) {
            onToggleBookmark();
          }
          break;
        case "Escape":
          if (onClose) {
            onClose();
          }
          break;
      }
    },
    [currentChapter, hasPrev, hasNext, onNavigate, onToggleBookmark, onClose]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleKeyDown]);
}

function getCurrentVisibleVerse(): number | null {
  const verses = document.querySelectorAll('[id^="verse-"]');
  const viewportMiddle = window.innerHeight / 2;

  for (const verse of verses) {
    const rect = verse.getBoundingClientRect();
    if (rect.top <= viewportMiddle && rect.bottom >= viewportMiddle) {
      const id = verse.getAttribute("id");
      if (id) {
        const num = parseInt(id.replace("verse-", ""), 10);
        if (!isNaN(num)) return num;
      }
    }
  }

  // Fallback: find the first verse visible on screen
  for (const verse of verses) {
    const rect = verse.getBoundingClientRect();
    if (rect.top >= 0 && rect.top <= window.innerHeight) {
      const id = verse.getAttribute("id");
      if (id) {
        const num = parseInt(id.replace("verse-", ""), 10);
        if (!isNaN(num)) return num;
      }
    }
  }

  return null;
}
