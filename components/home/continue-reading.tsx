"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import type { Book, Chapter, ReadingHistory } from "@/types/database";

interface ContinueReadingProps {
  items: (ReadingHistory & { book: Book; chapter: Chapter })[];
}

export function ContinueReading({ items }: ContinueReadingProps) {
  if (!items || items.length === 0) return null;

  return (
    <section className="container mx-auto px-4">
      <h2 className="font-heading text-2xl font-bold md:text-3xl">
        Continue Reading
      </h2>
      <p className="mt-2 text-muted-foreground">
        Pick up where you left off
      </p>

      <ScrollArea className="mt-6 w-full whitespace-nowrap">
        <div className="flex gap-4 pb-4">
          {items.map((item) => (
            <Card key={item.id} className="w-72 flex-shrink-0">
              <CardContent className="p-4">
                <h3 className="truncate font-semibold">{item.book.title}</h3>
                <p className="mt-1 truncate text-sm text-muted-foreground">
                  {item.chapter.title}
                </p>

                {/* Progress bar */}
                <div className="mt-3 space-y-1">
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Progress</span>
                    <span>{Math.round(item.progress_percent)}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                    <div
                      className="h-full rounded-full bg-primary transition-all"
                      style={{ width: `${item.progress_percent}%` }}
                    />
                  </div>
                </div>

                <Button
                  variant="ghost"
                  size="sm"
                  className="mt-3 w-full"
                  asChild
                >
                  <Link
                    href={`/read/${item.book.slug}/${item.chapter.number}`}
                  >
                    Continue
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </section>
  );
}
