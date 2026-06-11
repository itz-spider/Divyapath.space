"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { getReligionBySlug, getBooks } from "@/lib/actions/content";
import { BookCard } from "@/components/books/book-card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import type { Religion, Book } from "@/types/database";

export function ReligionDetailClient() {
  const params = useParams();
  const slug = params.slug as string;

  const [religion, setReligion] = useState<Religion | null>(null);
  const [books, setBooks] = useState<(Book & { religion: Religion })[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    async function loadData() {
      if (!slug) return;

      const religionData = await getReligionBySlug(slug);

      if (!religionData) {
        setNotFound(true);
        setIsLoading(false);
        return;
      }

      setReligion(religionData);
      const booksData = await getBooks(religionData.id);
      setBooks(booksData);
      setIsLoading(false);
    }

    loadData();
  }, [slug]);

  if (notFound) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Tradition Not Found</h1>
        <p className="text-muted-foreground mb-6">
          The tradition you are looking for does not exist.
        </p>
        <Link href="/religions" className="text-primary hover:underline">
          Browse all traditions
        </Link>
      </div>
    );
  }

  if (isLoading || !religion) {
    return (
      <div className="container mx-auto px-4 py-8 md:py-12">
        <Skeleton className="h-4 w-48 mb-6" />
        <div className="rounded-xl p-8 md:p-12 mb-8 md:mb-12 border">
          <div className="flex items-start gap-4">
            <Skeleton className="h-14 w-14 rounded-xl" />
            <div className="flex-1">
              <Skeleton className="h-8 w-1/3 mb-2" />
              <Skeleton className="h-5 w-2/3 mb-4" />
              <Skeleton className="h-5 w-16" />
            </div>
          </div>
        </div>
        <Skeleton className="h-7 w-32 mb-6" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="border rounded-xl p-4">
              <Skeleton className="aspect-[3/4] rounded-lg mb-3" />
              <Skeleton className="h-5 w-3/4 mb-2" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          ))}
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
          href="/religions"
          className="hover:text-foreground transition-colors"
        >
          Religions
        </Link>
        <span>/</span>
        <span className="text-foreground font-medium">{religion.name}</span>
      </nav>

      {/* Hero section */}
      <div
        className="rounded-xl p-8 md:p-12 mb-8 md:mb-12"
        style={{
          background: `linear-gradient(135deg, ${religion.color}15, ${religion.color}05)`,
          borderLeft: `4px solid ${religion.color}`,
        }}
      >
        <div className="flex items-start gap-4">
          <div
            className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl text-white text-2xl font-bold"
            style={{ backgroundColor: religion.color }}
          >
            {religion.icon_url ? (
              <img
                src={religion.icon_url}
                alt={religion.name}
                className="h-8 w-8"
              />
            ) : (
              religion.name.charAt(0)
            )}
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">
              {religion.name}
            </h1>
            <p className="text-lg text-muted-foreground mb-4 max-w-2xl">
              {religion.description}
            </p>
            <Badge
              variant="secondary"
              className="text-sm"
              style={{
                backgroundColor: `${religion.color}20`,
                color: religion.color,
              }}
            >
              {religion.book_count} {religion.book_count === 1 ? "book" : "books"}
            </Badge>
          </div>
        </div>
      </div>

      {/* Books section */}
      <div>
        <h2 className="text-2xl font-semibold mb-6">Sacred Texts</h2>
        {books.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {books.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              No books available for this tradition yet. Check back soon!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
