import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import type { Religion } from "@/types/database";

interface FeaturedReligionsProps {
  religions: Religion[];
}

export function FeaturedReligions({ religions }: FeaturedReligionsProps) {
  return (
    <section className="container mx-auto px-4">
      <h2 className="font-heading text-2xl font-bold md:text-3xl">
        Explore Traditions
      </h2>
      <p className="mt-2 text-muted-foreground">
        Discover wisdom from diverse spiritual paths
      </p>

      <ScrollArea className="mt-6 w-full whitespace-nowrap">
        <div className="flex gap-4 pb-4">
          {religions.map((religion) => (
            <Link
              key={religion.id}
              href={`/religion/${religion.slug}`}
              className="group flex-shrink-0"
            >
              <div
                className="flex h-40 w-48 flex-col items-center justify-center rounded-lg border-2 bg-card p-4 text-center transition-all hover:shadow-md hover:-translate-y-1"
                style={{ borderColor: religion.color }}
              >
                <div
                  className="mb-3 flex h-12 w-12 items-center justify-center rounded-full"
                  style={{ backgroundColor: `${religion.color}20` }}
                >
                  <span
                    className="text-xl font-bold"
                    style={{ color: religion.color }}
                  >
                    {religion.name[0]}
                  </span>
                </div>
                <h3 className="text-sm font-semibold group-hover:text-primary">
                  {religion.name}
                </h3>
                <Badge variant="secondary" className="mt-2 text-xs">
                  {religion.book_count}{" "}
                  {religion.book_count === 1 ? "book" : "books"}
                </Badge>
              </div>
            </Link>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </section>
  );
}
