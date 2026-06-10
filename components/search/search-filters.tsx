"use client";

import { Badge } from "@/components/ui/badge";
import type { Religion } from "@/types/database";

interface SearchFiltersProps {
  religions: Religion[];
  selectedReligion: string | null;
  onFilterChange: (religionId: string | null) => void;
}

export function SearchFilters({
  religions,
  selectedReligion,
  onFilterChange,
}: SearchFiltersProps) {
  return (
    <div className="flex flex-wrap gap-2 mb-4">
      <Badge
        variant={selectedReligion === null ? "default" : "outline"}
        className="cursor-pointer"
        onClick={() => onFilterChange(null)}
      >
        All
      </Badge>
      {religions.map((religion) => (
        <Badge
          key={religion.id}
          variant={selectedReligion === religion.id ? "default" : "outline"}
          className="cursor-pointer"
          onClick={() => onFilterChange(religion.id)}
        >
          {religion.name}
        </Badge>
      ))}
    </div>
  );
}
