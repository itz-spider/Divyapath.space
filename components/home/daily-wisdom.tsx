import { Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Book, Religion, Verse } from "@/types/database";

interface DailyWisdomProps {
  quote: {
    verse: Verse;
    book: Book;
    religion: Religion;
  } | null;
}

export function DailyWisdom({ quote }: DailyWisdomProps) {
  if (!quote) return null;

  return (
    <section className="container mx-auto px-4">
      <h2 className="font-heading text-2xl font-bold md:text-3xl">
        Daily Wisdom
      </h2>
      <p className="mt-2 text-muted-foreground">
        A verse to inspire your day
      </p>

      <Card className="mt-6 overflow-hidden">
        <div
          className="h-1"
          style={{ backgroundColor: quote.religion.color }}
        />
        <CardContent className="p-6 md:p-8">
          <blockquote className="space-y-4">
            <p className="font-heading text-lg leading-relaxed md:text-xl lg:text-2xl">
              &ldquo;{quote.verse.translation || quote.verse.text}&rdquo;
            </p>
            <footer className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm font-medium">{quote.book.title}</p>
                <p className="text-xs text-muted-foreground">
                  Verse {quote.verse.number} &middot; {quote.religion.name}
                </p>
              </div>
              <Button variant="ghost" size="icon" aria-label="Share quote">
                <Share2 className="h-4 w-4" />
              </Button>
            </footer>
          </blockquote>
        </CardContent>
      </Card>
    </section>
  );
}
