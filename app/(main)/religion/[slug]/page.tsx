import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getReligionBySlug, getBooks } from "@/lib/actions/content";
import { BookCard } from "@/components/books/book-card";
import { Badge } from "@/components/ui/badge";

interface ReligionDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ReligionDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const religion = await getReligionBySlug(slug);

  if (!religion) {
    return { title: "Tradition Not Found | DivyaPath" };
  }

  return {
    title: `${religion.name} - Sacred Texts | DivyaPath`,
    description: religion.description,
  };
}

export default async function ReligionDetailPage({
  params,
}: ReligionDetailPageProps) {
  const { slug } = await params;
  const religion = await getReligionBySlug(slug);

  if (!religion) {
    notFound();
  }

  const books = await getBooks(religion.id);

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
              // eslint-disable-next-line @next/next/no-img-element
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
