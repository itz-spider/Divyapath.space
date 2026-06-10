import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBookBySlug, getChaptersByBookId } from "@/lib/actions/content";
import { ChapterList } from "@/components/books/chapter-list";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface BookDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: BookDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const book = await getBookBySlug(slug);

  if (!book) {
    return { title: "Book Not Found | DivyaPath" };
  }

  return {
    title: `${book.title} | DivyaPath`,
    description: book.description,
    openGraph: {
      title: book.title,
      description: book.description,
      ...(book.cover_url && { images: [{ url: book.cover_url }] }),
    },
  };
}

export default async function BookDetailPage({ params }: BookDetailPageProps) {
  const { slug } = await params;
  const book = await getBookBySlug(slug);

  if (!book) {
    notFound();
  }

  const chapters = await getChaptersByBookId(book.id);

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
              // eslint-disable-next-line @next/next/no-img-element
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
