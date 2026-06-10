"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { SearchResults as SearchResultsType } from "@/lib/actions/search";

interface SearchResultsProps {
  results: SearchResultsType;
  query: string;
}

function HighlightText({ text, query }: { text: string; query: string }) {
  if (!query.trim()) {
    return <>{text}</>;
  }

  const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
  const parts = text.split(regex);

  return (
    <>
      {parts.map((part, index) =>
        regex.test(part) ? (
          <span key={index} className="bg-yellow-200 dark:bg-yellow-800 rounded px-0.5">
            {part}
          </span>
        ) : (
          <span key={index}>{part}</span>
        )
      )}
    </>
  );
}

export function SearchResults({ results, query }: SearchResultsProps) {
  const totalBooks = results.books.length;
  const totalVerses = results.verses.length;
  const totalResults = totalBooks + totalVerses;

  return (
    <div className="mt-6">
      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All ({totalResults})</TabsTrigger>
          <TabsTrigger value="books">Books ({totalBooks})</TabsTrigger>
          <TabsTrigger value="verses">Verses ({totalVerses})</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4 mt-4">
          {results.books.length > 0 && (
            <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-3">
                Books
              </h3>
              <div className="space-y-3">
                {results.books.slice(0, 3).map((book) => (
                  <BookResult key={book.id} book={book} query={query} />
                ))}
              </div>
            </div>
          )}
          {results.verses.length > 0 && (
            <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-3 mt-6">
                Verses
              </h3>
              <div className="space-y-3">
                {results.verses.slice(0, 5).map((verse) => (
                  <VerseResult
                    key={verse.verse_id}
                    verse={verse}
                    query={query}
                  />
                ))}
              </div>
            </div>
          )}
        </TabsContent>

        <TabsContent value="books" className="space-y-3 mt-4">
          {results.books.map((book) => (
            <BookResult key={book.id} book={book} query={query} />
          ))}
          {results.books.length === 0 && (
            <p className="text-center py-8 text-muted-foreground">
              No books match your search.
            </p>
          )}
        </TabsContent>

        <TabsContent value="verses" className="space-y-3 mt-4">
          {results.verses.map((verse) => (
            <VerseResult key={verse.verse_id} verse={verse} query={query} />
          ))}
          {results.verses.length === 0 && (
            <p className="text-center py-8 text-muted-foreground">
              No verses match your search.
            </p>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

function BookResult({
  book,
  query,
}: {
  book: SearchResultsType["books"][number];
  query: string;
}) {
  return (
    <Link href={`/book/${book.slug}`}>
      <Card className="hover:bg-muted/50 transition-colors cursor-pointer">
        <CardContent className="p-4">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <h4 className="font-medium">
                <HighlightText text={book.title} query={query} />
              </h4>
              <p className="text-sm text-muted-foreground line-clamp-1 mt-1">
                {book.description}
              </p>
            </div>
            <Badge variant="secondary" className="shrink-0">
              {book.religion?.name || ""}
            </Badge>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

function VerseResult({
  verse,
  query,
}: {
  verse: SearchResultsType["verses"][number];
  query: string;
}) {
  return (
    <Link
      href={`/read/${verse.book_slug}/${verse.chapter_number}#verse-${verse.verse_number}`}
    >
      <Card className="hover:bg-muted/50 transition-colors cursor-pointer">
        <CardContent className="p-4">
          <p className="text-sm leading-relaxed line-clamp-2">
            <HighlightText text={verse.verse_text} query={query} />
          </p>
          <div className="flex items-center gap-2 mt-2">
            <span className="text-xs text-muted-foreground">
              {verse.book_title} - {verse.chapter_title} (
              {verse.chapter_number}:{verse.verse_number})
            </span>
            <Badge variant="outline" className="text-xs">
              {verse.religion_name}
            </Badge>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
