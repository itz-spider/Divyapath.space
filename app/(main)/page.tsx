import { createClient } from "@/lib/supabase/server";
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

export default async function HomePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const [religions, popularBooks, dailyWisdom, recentlyAdded] =
    await Promise.all([
      getFeaturedReligions(),
      getPopularBooks(),
      getDailyWisdom(),
      getRecentlyAdded(),
    ]);

  const continueReading = user ? await getContinueReading(user.id) : [];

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
