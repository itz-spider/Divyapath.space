import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getBookmarks } from "@/lib/actions/bookmarks";
import { BookmarkCard } from "@/components/bookmarks/bookmark-card";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "My Bookmarks | DivyaPath",
};

export default async function BookmarksPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const bookmarks = await getBookmarks(user.id);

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
