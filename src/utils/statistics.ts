import type { GithubRepository, GithubRepositoryStats } from "@/types/github";

export function getRepositoryStats(repositories: GithubRepository[]): GithubRepositoryStats {
  const languageCounts = new Map<string, number>();

  repositories.forEach((repository) => {
    if (repository.language) {
      languageCounts.set(repository.language, (languageCounts.get(repository.language) ?? 0) + 1);
    }
  });

  const mostUsedLanguage =
    [...languageCounts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? "N/A";

  return {
    totalRepos: repositories.length,
    languagesUsed: languageCounts.size,
    mostUsedLanguage
  };
}

export function getLanguages(repositories: GithubRepository[]) {
  return Array.from(
    new Set(repositories.map((repository) => repository.language).filter(Boolean) as string[])
  ).sort((a, b) => a.localeCompare(b));
}

export function getTopics(repositories: GithubRepository[]) {
  return Array.from(new Set(repositories.flatMap((repository) => repository.topics ?? []))).sort(
    (a, b) => a.localeCompare(b)
  );
}
