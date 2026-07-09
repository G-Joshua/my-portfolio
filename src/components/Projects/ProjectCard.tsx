"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  Code2,
  Database,
  ExternalLink,
  GitBranch,
  GitFork,
  Github,
  Globe,
  Lock,
  Scale,
  Star,
  TriangleAlert
} from "lucide-react";
import type { GithubRepository } from "@/types/github";
import { isPinnedRepository } from "@/utils/sortRepositories";
import { Topics } from "./Topics";

const languageColors: Record<string, string> = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Python: "#3572A5",
  "C#": "#178600",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Java: "#b07219",
  PHP: "#4F5D95",
  Shell: "#89e051",
  Dart: "#00B4AB"
};

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(new Date(date));
}

function formatSize(size: number) {
  if (size >= 1024) return `${(size / 1024).toFixed(1)} MB`;
  return `${size} KB`;
}

type ProjectCardProps = {
  repository: GithubRepository;
  index: number;
};

function ProjectCardComponent({ repository, index }: ProjectCardProps) {
  const languageColor = repository.language
    ? languageColors[repository.language] ?? "#38BDF8"
    : "#B8C7D9";
  const homepage = repository.homepage?.trim();

  return (
    <motion.article
      className="project-card github-card"
      initial={{ opacity: 0, y: 28, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.55, delay: index * 0.045 }}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            {isPinnedRepository(repository) && <span className="pinned-badge">Pinned</span>}
            <span className="repo-visibility">
              <Lock className="h-3.5 w-3.5" />
              {repository.visibility}
            </span>
          </div>
          <h3 className="mt-4 font-display text-2xl font-semibold text-white">
            {repository.name}
          </h3>
        </div>
        <Github className="h-6 w-6 shrink-0 text-electric" />
      </div>

      <p className="mt-4 min-h-16 text-sm leading-6 text-mist">
        {repository.description ?? "No description provided yet."}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        <span className="language-badge">
          <span style={{ backgroundColor: languageColor }} />
          {repository.language ?? "Unknown"}
        </span>
        <span className="meta-badge">
          <GitBranch className="h-3.5 w-3.5" />
          {repository.default_branch}
        </span>
        <span className="meta-badge">
          <Database className="h-3.5 w-3.5" />
          {formatSize(repository.size)}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <Topics topics={repository.topics ?? []} />
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 text-sm text-mist sm:grid-cols-4">
        <span className="repo-stat">
          <Star className="h-4 w-4 text-electric" />
          {repository.stargazers_count}
        </span>
        <span className="repo-stat">
          <GitFork className="h-4 w-4 text-electric" />
          {repository.forks_count}
        </span>
        <span className="repo-stat">
          <TriangleAlert className="h-4 w-4 text-electric" />
          {repository.open_issues_count}
        </span>
        <span className="repo-stat">
          <Calendar className="h-4 w-4 text-electric" />
          {formatDate(repository.updated_at)}
        </span>
      </div>

      <div className="mt-5 flex flex-wrap gap-2 text-sm text-mist">
        <span className="meta-badge">
          <Scale className="h-3.5 w-3.5" />
          {repository.license?.spdx_id ?? "No license"}
        </span>
        <span className="meta-badge">
          <Code2 className="h-3.5 w-3.5" />
          {repository.full_name}
        </span>
      </div>

      <div className="mt-7 flex flex-wrap gap-3">
        <a
          className="small-action ripple"
          href={repository.html_url}
          target="_blank"
          rel="noreferrer"
        >
          <Github className="h-4 w-4" />
          View Project
        </a>
        {homepage && (
          <a className="small-action ripple" href={homepage} target="_blank" rel="noreferrer">
            <Globe className="h-4 w-4" />
            Live Demo
          </a>
        )}
        <a className="small-action ripple" href={repository.html_url} target="_blank" rel="noreferrer">
          <ExternalLink className="h-4 w-4" />
          Repository
        </a>
      </div>
    </motion.article>
  );
}

export const ProjectCard = memo(ProjectCardComponent);
