"use client";

import { useState, useEffect } from "react";
import { getBooks, getReligions } from "@/lib/actions/content";
import { BooksGrid } from "@/components/books/books-grid";
import { Skeleton } from "@/components/ui/skeleton";
import type { Book, Religion } from "@/types/database";

export default function BooksPage() {
  const [books, setBooks] = useState<(Book & { religion: Religion })[]>([]);
  const [religions, setReligions] = useState<Religion[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const [booksData, religionsData] = await Promise.all([
        getBooks(),
        getReligions(),
      ]);
      setBooks(booksData);
      setReligions(religionsData);
      setIsLoading(false);
    }
    loadData();
  }, []);

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      {/* Page header */}
      <div className="mb-8 md:mb-12">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">
          Sacred Texts
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Explore our growing library of sacred scriptures, philosophical texts,
          and spiritual literature from traditions around the world.
        </p>
      </div>

      {/* Books grid with filters */}
      {isLoading ? (
        <div className="space-y-6">
          <div className="flex gap-3">
            <Skeleton className="h-10 w-24" />
            <Skeleton className="h-10 w-24" />
            <Skeleton className="h-10 w-24" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="border rounded-xl p-4">
                <Skeleton className="aspect-[3/4] rounded-lg mb-3" />
                <Skeleton className="h-5 w-3/4 mb-2" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <BooksGrid books={books} religions={religions} />
      )}
    </div>
  );
}
