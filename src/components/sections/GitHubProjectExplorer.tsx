"use client";

import { useEffect, useMemo, useState } from "react";
import { ExternalLink, Search, Star, CalendarDays, RotateCcw } from "lucide-react";
import { PROJECTS } from "@/lib/constants";
import { Github } from "@/components/ui/SocialIcons";
import Link from "next/link";

interface GitHubRepository {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  html_url: string;
  stargazers_count: number;
  updated_at: string;
  fork: boolean;
  archived: boolean;
}

interface ExplorerProject extends GitHubRepository {
  title: string;
  description: string;
  tags: string[];
  live?: string;
  caseStudySlug?: string;
  color: string;
  featured: boolean;
}

const CACHE_KEY = "portfolio-github-projects-v1";
const CACHE_TTL = 10 * 60 * 1000;
const API_URL = "https://api.github.com/users/Aman-techhub/repos?per_page=100&sort=updated";

const projectByRepository: Record<string, typeof PROJECTS[number]> = {
  InterviewAi: { ...PROJECTS[0], github: "https://github.com/Aman-techhub/InterviewAi" },
  "Ai-resume-Builder": PROJECTS[1],
  Connectra: PROJECTS[2],
  GupShup: PROJECTS[3],
  "AssetFlow-": PROJECTS[4],
  "3D-design-Bg": PROJECTS[5],
};

const featuredOrder = ["InterviewAi", "Ai-resume-Builder", "Connectra", "GupShup"];
const palette = ["#7B5CFA", "#3B82F6", "#10B981", "#EC4899", "#F59E0B", "#818CF8"];

function colorFor(repository: GitHubRepository) {
  const index = repository.name.split("").reduce((sum, character) => sum + character.charCodeAt(0), 0);
  return palette[index % palette.length];
}

function toExplorerProject(repository: GitHubRepository): ExplorerProject {
  const knownProject = projectByRepository[repository.name];
  return {
    ...repository,
    title: knownProject?.title ?? repository.name,
    description: repository.description || knownProject?.description || "Public repository with no description provided.",
    tags: knownProject?.tags ?? (repository.language ? [repository.language] : []),
    live: knownProject?.live,
    caseStudySlug: knownProject ? {
      "01": "interviewiq-ai",
      "02": "resume-xpert",
      "03": "connectra",
      "04": "gupshup",
      "05": "assetflow",
      "06": "3d-design-bg",
    }[knownProject.id] : undefined,
    color: knownProject?.color ?? colorFor(repository),
    featured: featuredOrder.includes(repository.name),
  };
}

function sortProjects(repositories: GitHubRepository[]) {
  return repositories
    .filter((repository) => !repository.fork && !repository.archived)
    .sort((a, b) => {
      const aIndex = featuredOrder.indexOf(a.name);
      const bIndex = featuredOrder.indexOf(b.name);
      if (aIndex !== -1 || bIndex !== -1) return (aIndex === -1 ? 99 : aIndex) - (bIndex === -1 ? 99 : bIndex);
      return Date.parse(b.updated_at) - Date.parse(a.updated_at);
    })
    .map(toExplorerProject);
}

function readCache(): GitHubRepository[] | null {
  try {
    const cached = sessionStorage.getItem(CACHE_KEY);
    if (!cached) return null;
    const parsed = JSON.parse(cached) as { timestamp: number; repositories: GitHubRepository[] };
    return Date.now() - parsed.timestamp < CACHE_TTL ? parsed.repositories : null;
  } catch {
    return null;
  }
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en", { month: "short", year: "numeric" }).format(new Date(date));
}

export default function GitHubProjectExplorer() {
  const [projects, setProjects] = useState<ExplorerProject[]>([]);
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState("all");
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [error, setError] = useState("");

  const loadProjects = async (forceRefresh = false) => {
    setStatus("loading");
    setError("");
    if (!forceRefresh) {
      const cached = readCache();
      if (cached) {
        setProjects(sortProjects(cached));
        setStatus("ready");
        return;
      }
    }

    try {
      const response = await fetch(API_URL, {
        headers: { Accept: "application/vnd.github+json" },
      });
      if (!response.ok) {
        throw new Error(response.status === 403 ? "GitHub rate limit reached. Please try again later." : `GitHub returned HTTP ${response.status}.`);
      }
      const repositories = await response.json() as GitHubRepository[];
      sessionStorage.setItem(CACHE_KEY, JSON.stringify({ timestamp: Date.now(), repositories }));
      setProjects(sortProjects(repositories));
      setStatus("ready");
    } catch (loadError) {
      setStatus("error");
      setError(loadError instanceof Error ? loadError.message : "Unable to load public GitHub repositories.");
    }
  };

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      void loadProjects();
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const languages = useMemo(
    () => [...new Set(projects.map((project) => project.language).filter((item): item is string => Boolean(item)))].sort(),
    [projects],
  );

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesQuery = !normalizedQuery || `${project.title} ${project.description}`.toLowerCase().includes(normalizedQuery);
      const matchesLanguage = language === "all" || project.language === language;
      return matchesQuery && matchesLanguage;
    });
  }, [language, projects, query]);

  const clearFilters = () => {
    setQuery("");
    setLanguage("all");
  };

  return (
    <div className="github-explorer">
      <div className="github-explorer-toolbar">
        <div>
          <div className="section-label mb-3">Live Repository Index</div>
          <h3 className="text-2xl md:text-3xl font-bold text-gradient">Explore the GitHub work</h3>
          <p className="mt-2 text-sm max-w-2xl" style={{ color: "var(--text-secondary)" }}>
            Public repository data is loaded from GitHub and kept intentionally focused on projects that are useful to recruiters and collaborators.
          </p>
        </div>
        <div className="github-explorer-controls" role="search">
          <label className="sr-only" htmlFor="project-search">Search public projects</label>
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--text-muted)" }} />
            <input
              id="project-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search projects"
              className="github-explorer-input pl-9"
            />
          </div>
          <label className="sr-only" htmlFor="project-language">Filter by language</label>
          <select id="project-language" value={language} onChange={(event) => setLanguage(event.target.value)} className="github-explorer-input">
            <option value="all">All languages</option>
            {languages.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
          {(query || language !== "all") && (
            <button type="button" onClick={clearFilters} className="github-clear-button">
              Clear
            </button>
          )}
        </div>
      </div>

      {status === "loading" && (
        <div className="github-explorer-state" aria-live="polite">
          <span className="github-loading-dot" /> Loading public repositories from GitHub…
        </div>
      )}

      {status === "error" && (
        <div className="github-explorer-state github-explorer-error" role="alert">
          <p>{error}</p>
          <button type="button" onClick={() => void loadProjects(true)} className="btn-ghost inline-flex items-center gap-2 text-sm px-4 py-2">
            <RotateCcw size={14} /> Try again
          </button>
        </div>
      )}

      {status === "ready" && filteredProjects.length === 0 && (
        <div className="github-explorer-state" role="status">
          No public projects match those filters. <button type="button" onClick={clearFilters} className="underline">Clear filters</button>
        </div>
      )}

      {status === "ready" && filteredProjects.length > 0 && (
        <div className="github-explorer-grid">
          {filteredProjects.map((project) => (
            <article key={project.id} className={`github-project-card${project.featured ? " github-project-card-featured" : ""}`}>
              <div className="github-project-card-top">
                <span className="github-project-language">
                  <span className="github-language-dot" style={{ background: project.color }} />
                  {project.language || "Repository"}
                </span>
                {project.featured && <span className="github-featured-label">Featured</span>}
              </div>
              <h4 className="text-xl font-bold mt-4">{project.title}</h4>
              <p className="text-sm mt-2 github-project-description">{project.description}</p>
              <div className="flex flex-wrap gap-1.5 mt-4 min-h-7">
                {project.tags.slice(0, 4).map((tag) => <span key={tag} className="tag text-xs py-0.5 px-2">{tag}</span>)}
              </div>
              <div className="github-project-meta">
                <span className="inline-flex items-center gap-1"><Star size={13} /> {project.stargazers_count}</span>
                <span className="inline-flex items-center gap-1"><CalendarDays size={13} /> Updated {formatDate(project.updated_at)}</span>
              </div>
              <div className="github-project-actions">
                <a href={project.html_url} target="_blank" rel="noopener noreferrer" className="btn-ghost inline-flex items-center gap-2 text-xs px-3 py-2">
                  <Github size={14} /> View Repository
                </a>
                {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn-ghost inline-flex items-center gap-2 text-xs px-3 py-2"><ExternalLink size={14} /> Live Demo</a>}
                {project.caseStudySlug && <Link href={`/projects/${project.caseStudySlug}`} className="text-xs inline-flex items-center font-medium" style={{ color: "var(--accent-light)" }}>Read Case Study <span aria-hidden="true">→</span></Link>}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
