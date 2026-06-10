import type { Metadata } from "next";
import { getBooks, getReligions } from "@/lib/actions/content";
import { BooksGrid } from "@/components/books/books-grid";

export const metadata: Metadata = {
  title: "Sacred Texts | DivyaPath",
  description:
    "Browse our collection of sacred texts from diverse spiritual traditions. Filter by religion, sort by title or popularity.",
};

export default async function BooksPage() {
  const [books, religions] = await Promise.all([getBooks(), getReligions()]);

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
      <BooksGrid books={books} religions={religions} />
    </div>
  );
}
