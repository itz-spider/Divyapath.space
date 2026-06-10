import Link from "next/link";
import type { Chapter, ReadingHistory } from "@/types/database";

interface ChapterListProps {
  chapters: Chapter[];
  bookSlug: string;
  readingHistory?: ReadingHistory | null;
}

export function ChapterList({ chapters, bookSlug, readingHistory }: ChapterListProps) {
  return (
    <div className="space-y-1">
      {chapters.map((chapter, index) => {
        const isCurrentChapter =
          readingHistory && readingHistory.chapter_id === chapter.id;

        return (
          <Link
            key={chapter.id}
            href={`/read/${bookSlug}/${chapter.number}`}
            className={`flex items-center justify-between p-3 rounded-lg transition-colors hover:bg-muted/50 ${
              index % 2 === 0 ? "bg-muted/20" : ""
            } ${isCurrentChapter ? "ring-2 ring-primary/50 bg-primary/5" : ""}`}
          >
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-sm font-medium">
                {chapter.number}
              </span>
              <div>
                <h4 className="text-sm font-medium">{chapter.title}</h4>
                <p className="text-xs text-muted-foreground">
                  {chapter.verse_count} verses
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {isCurrentChapter && (
                <span className="text-xs text-primary font-medium px-2 py-0.5 rounded-full bg-primary/10">
                  Reading
                </span>
              )}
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
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
