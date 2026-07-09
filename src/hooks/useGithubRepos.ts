"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchGithubRepositories } from "@/services/githubApi";
import type { GithubRepository } from "@/types/github";
import { CACHE_DURATION, readCache, writeCache } from "@/utils/cache";

const CACHE_KEY = "github-repositories:G-Joshua";

export function useGithubRepos() {
  return useQuery({
    queryKey: ["github-repositories", "G-Joshua"],
    queryFn: async () => {
      const cached = readCache<GithubRepository[]>(CACHE_KEY);
      if (cached) return cached;

      const repositories = await fetchGithubRepositories();
      writeCache(CACHE_KEY, repositories);
      return repositories;
    },
    staleTime: CACHE_DURATION,
    gcTime: CACHE_DURATION * 2,
    retry: 1
  });
}
