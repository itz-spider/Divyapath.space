import Link from "next/link";
import type { Book, Religion } from "@/types/database";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface BookCardProps {
  book: Book & { religion?: Religion };
}

export function BookCard({ book }: BookCardProps) {
  return (
    <Link href={`/book/${book.slug}`} className="group block">
      <Card className="h-full transition-all duration-200 hover:shadow-lg hover:scale-[1.02] overflow-hidden">
        {/* Cover image area */}
        <div className="relative h-40 w-full overflow-hidden">
          {book.cover_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={book.cover_url}
              alt={book.title}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div
              className="h-full w-full flex items-center justify-center"
              style={{
                background: book.religion?.color
                  ? `linear-gradient(135deg, ${book.religion.color}40, ${book.religion.color}20)`
                  : "linear-gradient(135deg, hsl(var(--primary) / 0.3), hsl(var(--primary) / 0.1))",
              }}
            >
              <span className="text-4xl font-bold text-muted-foreground/50">
                {book.title.charAt(0)}
              </span>
            </div>
          )}
        </div>
        <CardHeader className="pb-2">
          <CardTitle className="text-base group-hover:text-primary transition-colors line-clamp-1">
            {book.title}
          </CardTitle>
          {book.author && (
            <p className="text-sm text-muted-foreground">{book.author}</p>
          )}
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2 flex-wrap">
            {book.religion && (
              <Badge
                variant="secondary"
                style={{
                  backgroundColor: `${book.religion.color}20`,
                  color: book.religion.color,
                  borderColor: `${book.religion.color}40`,
                }}
              >
                {book.religion.name}
              </Badge>
            )}
            <span className="text-xs text-muted-foreground">
              {book.chapter_count} chapters
            </span>
            <span className="text-xs text-muted-foreground">
              {book.verse_count} verses
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
