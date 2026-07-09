import type { GithubRepository } from "@/types/github";

const GITHUB_USERNAME = "G-Joshua";
const REPOSITORIES_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`;

export async function fetchGithubRepositories(): Promise<GithubRepository[]> {
  const response = await fetch(REPOSITORIES_URL, {
    headers: {
      Accept: "application/vnd.github+json, application/vnd.github.mercy-preview+json",
      "X-GitHub-Api-Version": "2022-11-28"
    }
  });

  if (!response.ok) {
    throw new Error(`GitHub API request failed with ${response.status}`);
  }

  return response.json() as Promise<GithubRepository[]>;
}

export { GITHUB_USERNAME, REPOSITORIES_URL };
