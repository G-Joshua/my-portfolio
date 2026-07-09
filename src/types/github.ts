export type GithubLicense = {
  key: string;
  name: string;
  spdx_id: string;
  url: string | null;
} | null;

export type GithubRepository = {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  visibility: "public" | "private" | string;
  default_branch: string;
  updated_at: string;
  pushed_at: string;
  topics: string[];
  size: number;
  license: GithubLicense;
  fork: boolean;
  archived: boolean;
};

export type RepositorySort = "priority" | "updated" | "stars" | "name" | "size";

export type RepositoryFilters = {
  search: string;
  language: string;
  topic: string;
  sort: RepositorySort;
  showForks: boolean;
  showArchived: boolean;
};

export type GithubRepositoryStats = {
  totalRepos: number;
  languagesUsed: number;
  mostUsedLanguage: string;
};
