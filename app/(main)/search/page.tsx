"use client";

import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { SearchResults } from "@/components/search/search-results";
import { SearchFilters } from "@/components/search/search-filters";
import { searchAll, type SearchResults as SearchResultsType } from "@/lib/actions/search";
import { createClient } from "@/lib/supabase/client";
import type { Religion } from "@/types/database";

export default function SearchPage() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";

  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<SearchResultsType | null>(null);
  const [religions, setReligions] = useState<Religion[]>([]);
  const [selectedReligion, setSelectedReligion] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    async function fetchReligions() {
      const supabase = createClient();
      const { data } = await supabase
        .from("religions")
        .select("*")
        .order("name");
      setReligions(data || []);
    }
    fetchReligions();
  }, []);

  const performSearch = useCallback(
    async (searchQuery: string, religionId?: string | null) => {
      if (!searchQuery.trim()) {
        setResults(null);
        return;
      }

      setIsLoading(true);
      const data = await searchAll(searchQuery, religionId || undefined);
      setResults(data);
      setIsLoading(false);
    },
    []
  );

  useEffect(() => {
    if (initialQuery) {
      performSearch(initialQuery, selectedReligion);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (query.trim()) {
        performSearch(query, selectedReligion);
      } else {
        setResults(null);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query, selectedReligion, performSearch]);

  function handleFilterChange(religionId: string | null) {
    setSelectedReligion(religionId);
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold mb-4">Search</h1>
        <Input
          type="search"
          placeholder="Search across all sacred texts..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="h-12 text-lg"
          autoFocus
        />
      </div>

      {religions.length > 0 && (
        <SearchFilters
          religions={religions}
          selectedReligion={selectedReligion}
          onFilterChange={handleFilterChange}
        />
      )}

      {isLoading && (
        <div className="space-y-4 mt-6">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="p-4 border rounded-lg">
              <Skeleton className="h-4 w-3/4 mb-2" />
              <Skeleton className="h-3 w-1/2 mb-2" />
              <Skeleton className="h-3 w-full" />
            </div>
          ))}
        </div>
      )}

      {!isLoading && results && (
        <SearchResults results={results} query={query} />
      )}

      {!isLoading && !results && !query && (
        <div className="text-center py-16">
          <div className="mx-auto w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
            <svg
              className="w-8 h-8 text-muted-foreground"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <h3 className="text-lg font-semibold mb-2">
            Search across all sacred texts
          </h3>
          <p className="text-muted-foreground max-w-sm mx-auto">
            Find verses, books, and passages from religious scriptures worldwide.
          </p>
        </div>
      )}

      {!isLoading &&
        results &&
        results.books.length === 0 &&
        results.verses.length === 0 && (
          <div className="text-center py-16">
            <h3 className="text-lg font-semibold mb-2">
              No results found for &ldquo;{query}&rdquo;
            </h3>
            <p className="text-muted-foreground">
              Try different keywords or remove filters to broaden your search.
            </p>
          </div>
        )}
    </div>
  );
}
