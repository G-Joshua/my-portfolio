"use client";

import { Filter, Search } from "lucide-react";
import type { RepositoryFilters, RepositorySort } from "@/types/github";

type ProjectFiltersProps = {
  filters: RepositoryFilters;
  languages: string[];
  topics: string[];
  onChange: (filters: RepositoryFilters) => void;
};

const sortOptions: { label: string; value: RepositorySort }[] = [
  { label: "Pinned + Recent", value: "priority" },
  { label: "Recently Updated", value: "updated" },
  { label: "Highest Stars", value: "stars" },
  { label: "Alphabetical", value: "name" },
  { label: "Largest Size", value: "size" }
];

export function ProjectFilters({ filters, languages, topics, onChange }: ProjectFiltersProps) {
  const update = <K extends keyof RepositoryFilters>(key: K, value: RepositoryFilters[K]) => {
    onChange({ ...filters, [key]: value });
  };

  return (
    <div className="project-filters">
      <label className="filter-field md:col-span-2">
        <Search className="h-4 w-4 text-electric" />
        <input
          value={filters.search}
          onChange={(event) => update("search", event.target.value)}
          placeholder="Search repositories or descriptions"
          aria-label="Search repositories by name or description"
        />
      </label>
      <label className="filter-select">
        <Filter className="h-4 w-4 text-electric" />
        <select
          value={filters.language}
          onChange={(event) => update("language", event.target.value)}
          aria-label="Filter by language"
        >
          <option value="">All languages</option>
          {languages.map((language) => (
            <option key={language} value={language}>
              {language}
            </option>
          ))}
        </select>
      </label>
      <label className="filter-select">
        <Filter className="h-4 w-4 text-electric" />
        <select
          value={filters.topic}
          onChange={(event) => update("topic", event.target.value)}
          aria-label="Filter by topic"
        >
          <option value="">All topics</option>
          {topics.map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </select>
      </label>
      <label className="filter-select">
        <Filter className="h-4 w-4 text-electric" />
        <select
          value={filters.sort}
          onChange={(event) => update("sort", event.target.value as RepositorySort)}
          aria-label="Sort repositories"
        >
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
      <label className="toggle-field">
        <input
          type="checkbox"
          checked={filters.showForks}
          onChange={(event) => update("showForks", event.target.checked)}
        />
        <span>Show forks</span>
      </label>
      <label className="toggle-field">
        <input
          type="checkbox"
          checked={filters.showArchived}
          onChange={(event) => update("showArchived", event.target.checked)}
        />
        <span>Show archived</span>
      </label>
    </div>
  );
}
