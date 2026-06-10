import type { Metadata } from "next";
import { getReligions } from "@/lib/actions/content";
import { ReligionCard } from "@/components/religions/religion-card";

export const metadata: Metadata = {
  title: "Explore Traditions | DivyaPath",
  description:
    "Discover sacred texts from diverse spiritual traditions. Explore Hinduism, Buddhism, Christianity, Islam, and more on DivyaPath.",
};

export default async function ReligionsPage() {
  const religions = await getReligions();

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      {/* Page header */}
      <div className="mb-8 md:mb-12 text-center">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">
          Explore Traditions
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Journey through the world&apos;s great spiritual traditions and discover
          the timeless wisdom within their sacred texts.
        </p>
      </div>

      {/* Religions grid */}
      {religions.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {religions.map((religion) => (
            <ReligionCard key={religion.id} religion={religion} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-lg text-muted-foreground">
            No traditions available yet. Check back soon!
          </p>
        </div>
      )}
    </div>
  );
}
