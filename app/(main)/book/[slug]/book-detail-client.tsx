"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { getBookBySlug, getChaptersByBookId } from "@/lib/actions/content";
import { ChapterList } from "@/components/books/chapter-list";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { Book, Religion, Chapter } from "@/types/database";

export function BookDetailClient() {
  const params = useParams();
  const slug = params.slug as string;

  const [book, setBook] = useState<(Book & { religion: Religion }) | null>(null);
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    async function loadData() {
      if (!slug) return;

      const bookData = await getBookBySlug(slug);

      if (!bookData) {
        setNotFound(true);
        setIsLoading(false);
        return;
      }

      setBook(bookData);
      const chaptersData = await getChaptersByBookId(bookData.id);
      setChapters(chaptersData);
      setIsLoading(false);
    }

    loadData();
  }, [slug]);

  if (notFound) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Book Not Found</h1>
        <p className="text-muted-foreground mb-6">
          The book you are looking for does not exist.
        </p>
        <Link href="/books" className="text-primary hover:underline">
          Browse all books
        </Link>
      </div>
    );
  }

  if (isLoading || !book) {
    return (
      <div className="container mx-auto px-4 py-8 md:py-12">
        <Skeleton className="h-4 w-48 mb-6" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="md:col-span-1">
            <Skeleton className="aspect-[3/4] rounded-xl" />
          </div>
          <div className="md:col-span-2 space-y-4">
            <Skeleton className="h-10 w-2/3" />
            <Skeleton className="h-5 w-1/3" />
            <div className="flex gap-2">
              <Skeleton className="h-6 w-20" />
              <Skeleton className="h-6 w-16" />
            </div>
            <Skeleton className="h-20 w-full" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      {/* Breadcrumbs */}
      <nav className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link
          href="/books"
          className="hover:text-foreground transition-colors"
        >
          Books
        </Link>
        <span>/</span>
        <span className="text-foreground font-medium">{book.title}</span>
      </nav>

      {/* Book hero */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {/* Cover image */}
        <div className="md:col-span-1">
          <div className="aspect-[3/4] rounded-xl overflow-hidden border shadow-lg">
            {book.cover_url ? (
              <img
                src={book.cover_url}
                alt={book.title}
                className="h-full w-full object-cover"
              />
            ) : (
              <div
                className="h-full w-full flex items-center justify-center"
                style={{
                  background: `linear-gradient(135deg, ${book.religion.color}40, ${book.religion.color}15)`,
                }}
              >
                <span className="text-6xl font-bold text-muted-foreground/30">
                  {book.title.charAt(0)}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Book info */}
        <div className="md:col-span-2 space-y-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">
              {book.title}
            </h1>
            {book.author && (
              <p className="text-lg text-muted-foreground">by {book.author}</p>
            )}
          </div>

          {/* Badges */}
          <div className="flex flex-wrap gap-2">
            <Badge
              variant="secondary"
              style={{
                backgroundColor: `${book.religion.color}20`,
                color: book.religion.color,
              }}
            >
              {book.religion.name}
            </Badge>
            <Badge variant="outline">{book.language}</Badge>
            {book.translation && (
              <Badge variant="outline">{book.translation}</Badge>
            )}
          </div>

          {/* Description */}
          <p className="text-muted-foreground leading-relaxed max-w-xl">
            {book.description}
          </p>

          {/* Stats */}
          <div className="flex items-center gap-6 py-4 border-t border-b">
            <div className="text-center">
              <p className="text-2xl font-bold">{book.chapter_count}</p>
              <p className="text-sm text-muted-foreground">Chapters</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">{book.verse_count}</p>
              <p className="text-sm text-muted-foreground">Verses</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Button asChild size="lg">
              <Link href={`/read/${book.slug}/1`}>Start Reading</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Table of Contents */}
      <div>
        <h2 className="text-2xl font-semibold mb-6">Table of Contents</h2>
        {chapters.length > 0 ? (
          <ChapterList chapters={chapters} bookSlug={book.slug} />
        ) : (
          <p className="text-muted-foreground">
            No chapters available yet.
          </p>
        )}
      </div>
    </div>
  );
}
