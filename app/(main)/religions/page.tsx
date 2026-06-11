"use client";

import { useState, useEffect } from "react";
import { getReligions } from "@/lib/actions/content";
import { ReligionCard } from "@/components/religions/religion-card";
import { Skeleton } from "@/components/ui/skeleton";
import type { Religion } from "@/types/database";

export default function ReligionsPage() {
  const [religions, setReligions] = useState<Religion[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const data = await getReligions();
      setReligions(data);
      setIsLoading(false);
    }
    loadData();
  }, []);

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
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="p-6 border rounded-xl">
              <Skeleton className="h-12 w-12 rounded-xl mb-4" />
              <Skeleton className="h-6 w-2/3 mb-2" />
              <Skeleton className="h-4 w-full mb-1" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          ))}
        </div>
      ) : religions.length > 0 ? (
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
