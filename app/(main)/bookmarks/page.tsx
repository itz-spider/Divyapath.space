"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { getBookmarks } from "@/lib/actions/bookmarks";
import { BookmarkCard } from "@/components/bookmarks/bookmark-card";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function BookmarksPage() {
  const router = useRouter();
  const [bookmarks, setBookmarks] = useState<Awaited<ReturnType<typeof getBookmarks>>>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push("/login");
        return;
      }

      const data = await getBookmarks(user.id);
      setBookmarks(data);
      setIsLoading(false);
    }
    loadData();
  }, [router]);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8">
          <Skeleton className="h-8 w-48 mb-2" />
          <Skeleton className="h-5 w-32" />
        </div>
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="p-4 border rounded-lg">
              <Skeleton className="h-4 w-3/4 mb-2" />
              <Skeleton className="h-3 w-1/2 mb-2" />
              <Skeleton className="h-12 w-full" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Group bookmarks by book
  const groupedBookmarks: Record<
    string,
    { bookTitle: string; bookSlug: string; items: typeof bookmarks }
  > = {};

  bookmarks.forEach((bookmark) => {
    const bookId = bookmark.book_id;
    const book = bookmark.book as { title: string; slug: string } | null;
    if (!groupedBookmarks[bookId]) {
      groupedBookmarks[bookId] = {
        bookTitle: book?.title || "Unknown Book",
        bookSlug: book?.slug || "",
        items: [],
      };
    }
    groupedBookmarks[bookId].items.push(bookmark);
  });

  const hasBookmarks = bookmarks.length > 0;

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-heading font-bold">My Bookmarks</h1>
          <p className="text-muted-foreground mt-1">
            {hasBookmarks
              ? `${bookmarks.length} saved ${bookmarks.length === 1 ? "verse" : "verses"}`
              : "Your saved verses will appear here"}
          </p>
        </div>
      </div>

      {hasBookmarks ? (
        <div className="space-y-8">
          {Object.entries(groupedBookmarks).map(([bookId, group]) => (
            <div key={bookId}>
              <h2 className="text-xl font-semibold mb-4 font-heading">
                {group.bookTitle}
              </h2>
              <div className="space-y-3">
                {group.items.map((bookmark) => (
                  <BookmarkCard
                    key={bookmark.id}
                    bookmark={bookmark}
                    bookSlug={group.bookSlug}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <div className="mx-auto w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
            <svg
              className="w-8 h-8 text-muted-foreground"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
              />
            </svg>
          </div>
          <h3 className="text-lg font-semibold mb-2">No bookmarks yet</h3>
          <p className="text-muted-foreground mb-6 max-w-sm mx-auto">
            Start exploring sacred texts and bookmark verses that inspire you.
          </p>
          <Link href="/books">
            <Button>Start Exploring</Button>
          </Link>
        </div>
      )}
    </div>
  );
}
