"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { HeroSection } from "@/components/home/hero-section";
import { FeaturedReligions } from "@/components/home/featured-religions";
import { PopularBooks } from "@/components/home/popular-books";
import { DailyWisdom } from "@/components/home/daily-wisdom";
import { ContinueReading } from "@/components/home/continue-reading";
import { RecentlyAdded } from "@/components/home/recently-added";
import {
  getFeaturedReligions,
  getPopularBooks,
  getDailyWisdom,
  getContinueReading,
  getRecentlyAdded,
} from "@/lib/actions/home";
import type { Religion, Book, Verse, ReadingHistory, Chapter } from "@/types/database";

export default function HomePage() {
  const [religions, setReligions] = useState<Religion[]>([]);
  const [popularBooks, setPopularBooks] = useState<(Book & { religion: Religion })[]>([]);
  const [dailyWisdom, setDailyWisdom] = useState<{
    verse: Verse;
    book: Book;
    religion: Religion;
  } | null>(null);
  const [continueReading, setContinueReading] = useState<
    (ReadingHistory & { book: Book; chapter: Chapter })[]
  >([]);
  const [recentlyAdded, setRecentlyAdded] = useState<(Book & { religion: Religion })[]>([]);
  const [user, setUser] = useState<{ id: string } | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      setUser(user);

      const [religionsData, popularBooksData, dailyWisdomData, recentlyAddedData] =
        await Promise.all([
          getFeaturedReligions(),
          getPopularBooks(),
          getDailyWisdom(),
          getRecentlyAdded(),
        ]);

      setReligions(religionsData);
      setPopularBooks(popularBooksData);
      setDailyWisdom(dailyWisdomData);
      setRecentlyAdded(recentlyAddedData);

      if (user) {
        const continueReadingData = await getContinueReading(user.id);
        setContinueReading(continueReadingData);
      }

      setIsLoading(false);
    }

    loadData();
  }, []);

  if (isLoading) {
    return (
      <main className="space-y-16 pb-20 md:space-y-20 md:pb-0">
        <HeroSection />
        <div className="container mx-auto px-4">
          <div className="animate-pulse space-y-8">
            <div className="h-8 bg-muted rounded w-1/3" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-32 bg-muted rounded-xl" />
              ))}
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="space-y-16 pb-20 md:space-y-20 md:pb-0">
      <HeroSection />
      <FeaturedReligions religions={religions} />
      <PopularBooks books={popularBooks} />
      <DailyWisdom quote={dailyWisdom} />
      {user && continueReading.length > 0 && (
        <ContinueReading items={continueReading} />
      )}
      <RecentlyAdded books={recentlyAdded} />
    </main>
  );
}
