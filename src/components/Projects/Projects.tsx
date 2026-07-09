"use client";

import { useMemo, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Github, RefreshCw, SearchX } from "lucide-react";
import { useGithubRepos } from "@/hooks/useGithubRepos";
import type { GithubRepository, RepositoryFilters } from "@/types/github";
import { sortRepositories } from "@/utils/sortRepositories";
import { getLanguages, getRepositoryStats, getTopics } from "@/utils/statistics";
import { ProjectCard } from "./ProjectCard";
import { ProjectFilters } from "./ProjectFilters";
import { ProjectSkeletonGrid } from "./ProjectSkeleton";
import { ProjectStats } from "./ProjectStats";

const defaultFilters: RepositoryFilters = {
  search: "",
  language: "",
  topic: "",
  sort: "priority",
  showForks: false,
  showArchived: false
};

function filterRepositories(repositories: GithubRepository[], filters: RepositoryFilters) {
  const search = filters.search.trim().toLowerCase();

  return repositories.filter((repository) => {
    if (!filters.showForks && repository.fork) return false;
    if (!filters.showArchived && repository.archived) return false;
    if (filters.language && repository.language !== filters.language) return false;
    if (filters.topic && !(repository.topics ?? []).includes(filters.topic)) return false;

    if (!search) return true;

    const searchable = `${repository.name} ${repository.description ?? ""}`.toLowerCase();
    return searchable.includes(search);
  });
}

function GithubProjectsContent() {
  const [filters, setFilters] = useState(defaultFilters);
  const { data, isLoading, isError, refetch, isFetching } = useGithubRepos();
  const repositories = data ?? [];

  const languages = useMemo(() => getLanguages(repositories), [repositories]);
  const topics = useMemo(() => getTopics(repositories), [repositories]);
  const stats = useMemo(() => getRepositoryStats(repositories), [repositories]);
  const visibleRepositories = useMemo(() => {
    return sortRepositories(filterRepositories(repositories, filters), filters.sort);
  }, [repositories, filters]);

  return (
    <section id="projects" className="section">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <p className="eyebrow">GitHub Projects</p>
            <h2 className="section-title">
              Live repositories from GitHub, automatically synced for recruiters.
            </h2>
            <p className="mt-5 max-w-3xl text-mist">
              Connected to <span className="text-white">G-Joshua</span> through the GitHub REST API.
              New public repositories and updates appear here after the 10-minute cache refresh.
            </p>
          </div>
          <button
            className="btn-secondary w-fit"
            onClick={() => refetch()}
            disabled={isFetching}
            type="button"
          >
            <RefreshCw className={`h-4 w-4 ${isFetching ? "animate-spin" : ""}`} />
            Retry / Refresh
          </button>
        </motion.div>

        {isLoading && <ProjectSkeletonGrid />}

        {isError && (
          <div className="github-empty">
            <Github className="h-14 w-14 text-electric" />
            <h3 className="mt-5 font-display text-2xl font-semibold text-white">
              Unable to load GitHub repositories.
            </h3>
            <button className="btn-primary mt-6" onClick={() => refetch()} type="button">
              <RefreshCw className="h-4 w-4" />
              Retry
            </button>
          </div>
        )}

        {!isLoading && !isError && (
          <>
            <ProjectStats stats={stats} />
            <ProjectFilters
              filters={filters}
              languages={languages}
              topics={topics}
              onChange={setFilters}
            />

            {visibleRepositories.length === 0 ? (
              <div className="github-empty">
                <SearchX className="h-14 w-14 text-electric" />
                <h3 className="mt-5 font-display text-2xl font-semibold text-white">
                  No public repositories found.
                </h3>
                <p className="mt-3 text-mist">
                  Try clearing search terms or enabling forked and archived repositories.
                </p>
              </div>
            ) : (
              <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                {visibleRepositories.map((repository, index) => (
                  <ProjectCard key={repository.id} repository={repository} index={index} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}

const queryClient = new QueryClient();

export default function GithubProjects() {
  return (
    <QueryClientProvider client={queryClient}>
      <GithubProjectsContent />
    </QueryClientProvider>
  );
}
