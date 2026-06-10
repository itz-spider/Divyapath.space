import Link from "next/link";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Book, Religion } from "@/types/database";

interface PopularBooksProps {
  books: (Book & { religion: Religion })[];
}

export function PopularBooks({ books }: PopularBooksProps) {
  return (
    <section className="container mx-auto px-4">
      <h2 className="font-heading text-2xl font-bold md:text-3xl">
        Popular Books
      </h2>
      <p className="mt-2 text-muted-foreground">
        Widely read sacred texts across traditions
      </p>

      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {books.map((book) => (
          <Link key={book.id} href={`/read/${book.slug}`} className="group">
            <Card className="h-full transition-all hover:shadow-md hover:-translate-y-1">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg leading-tight group-hover:text-primary">
                    {book.title}
                  </CardTitle>
                </div>
                <Badge
                  variant="outline"
                  className="w-fit text-xs"
                  style={{
                    borderColor: book.religion.color,
                    color: book.religion.color,
                  }}
                >
                  {book.religion.name}
                </Badge>
              </CardHeader>
              <CardContent className="pb-3">
                <p className="line-clamp-2 text-sm text-muted-foreground">
                  {book.description}
                </p>
              </CardContent>
              <CardFooter className="text-xs text-muted-foreground">
                <span>{book.chapter_count} chapters</span>
                <span className="mx-2">&middot;</span>
                <span>{book.verse_count} verses</span>
              </CardFooter>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}
