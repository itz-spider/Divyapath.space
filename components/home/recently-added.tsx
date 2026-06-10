import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import type { Book, Religion } from "@/types/database";

interface RecentlyAddedProps {
  books: (Book & { religion: Religion })[];
}

export function RecentlyAdded({ books }: RecentlyAddedProps) {
  if (!books || books.length === 0) return null;

  return (
    <section className="container mx-auto px-4">
      <h2 className="font-heading text-2xl font-bold md:text-3xl">
        Recently Added
      </h2>
      <p className="mt-2 text-muted-foreground">
        The latest additions to our library
      </p>

      <div className="mt-6 space-y-3">
        {books.map((book) => (
          <Link
            key={book.id}
            href={`/read/${book.slug}`}
            className="group flex items-center justify-between rounded-lg border p-4 transition-all hover:bg-accent/50 hover:shadow-sm"
          >
            <div className="flex items-center gap-4">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-md"
                style={{ backgroundColor: `${book.religion.color}20` }}
              >
                <span
                  className="text-sm font-bold"
                  style={{ color: book.religion.color }}
                >
                  {book.religion.name[0]}
                </span>
              </div>
              <div>
                <h3 className="font-medium group-hover:text-primary">
                  {book.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {book.chapter_count} chapters &middot; {book.language}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge
                variant="outline"
                className="hidden sm:flex"
                style={{
                  borderColor: book.religion.color,
                  color: book.religion.color,
                }}
              >
                {book.religion.name}
              </Badge>
              <span className="text-xs text-muted-foreground">
                {new Date(book.created_at).toLocaleDateString()}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
