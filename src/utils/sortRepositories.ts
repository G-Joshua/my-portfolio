import type { GithubRepository, RepositorySort } from "@/types/github";

export const PINNED_PROJECTS = [
  "portfolio",
  "shopping-api",
  "company-management",
  "ecommerce-api"
];

function pinnedRank(repository: GithubRepository) {
  const index = PINNED_PROJECTS.findIndex(
    (name) => repository.name.toLowerCase() === name.toLowerCase()
  );

  return index === -1 ? Number.MAX_SAFE_INTEGER : index;
}

export function isPinnedRepository(repository: GithubRepository) {
  return pinnedRank(repository) !== Number.MAX_SAFE_INTEGER;
}

export function sortRepositories(
  repositories: GithubRepository[],
  sort: RepositorySort
) {
  return [...repositories].sort((a, b) => {
    const pinned = pinnedRank(a) - pinnedRank(b);
    if (pinned !== 0) return pinned;

    if (sort === "updated" || sort === "priority") {
      const updated = new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
      if (updated !== 0) return updated;
    }

    if (sort === "stars" || sort === "priority") {
      const stars = b.stargazers_count - a.stargazers_count;
      if (stars !== 0) return stars;
    }

    if (sort === "size") {
      const size = b.size - a.size;
      if (size !== 0) return size;
    }

    return a.name.localeCompare(b.name);
  });
}
