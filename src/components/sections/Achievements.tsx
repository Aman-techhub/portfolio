"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { BarChart3, BrainCircuit, BriefcaseBusiness, ShieldCheck } from "lucide-react";
import type { ComponentType, CSSProperties } from "react";
import { Github } from "@/components/ui/SocialIcons";
import { CERTIFICATIONS } from "@/lib/constants";

interface GitHubRepository {
  fork: boolean;
  archived: boolean;
  stargazers_count: number;
}

interface GitHubProfile {
  login: string;
  public_repos: number;
}

interface GitHubStats {
  repositories?: number;
  stars?: number;
}

const API_HEADERS = { Accept: "application/vnd.github+json" };
const PROFILE_URL = "https://api.github.com/users/Aman-techhub";
const REPOSITORIES_URL = "https://api.github.com/users/Aman-techhub/repos?per_page=100&page=1";

const certificationIcons = {
  chart: BarChart3,
  ai: BrainCircuit,
  project: BriefcaseBusiness,
  security: ShieldCheck,
  brain: BrainCircuit,
};

type StatIcon = ComponentType<{ size?: number; className?: string; style?: CSSProperties }>;

function StatCard({ label, value, icon: Icon }: { label: string; value: number; icon: StatIcon }) {
  return (
    <motion.div className="card p-5 text-center" whileHover={{ scale: 1.04, boxShadow: "0 0 30px var(--accent-glow)" }}>
      <Icon size={18} className="mx-auto mb-2" style={{ color: "var(--accent)" }} aria-hidden="true" />
      <div className="text-2xl font-bold text-gradient mb-1">{value}</div>
      <div className="text-xs" style={{ color: "var(--text-muted)" }}>{label}</div>
    </motion.div>
  );
}

export default function Achievements() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const statsRequest = useRef<Promise<GitHubStats> | null>(null);
  const [stats, setStats] = useState<GitHubStats>({});
  const [statsStatus, setStatsStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    let active = true;
    const getNextPage = (linkHeader: string | null) => {
      if (!linkHeader) return null;
      const nextLink = linkHeader.split(",").find((part) => part.includes('rel="next"'));
      return nextLink?.match(/<([^>]+)>/)?.[1] ?? null;
    };

    const loadRepositories = async () => {
      const repositories: GitHubRepository[] = [];
      let nextUrl: string | null = REPOSITORIES_URL;

      while (nextUrl) {
        const response: Response = await fetch(nextUrl, { headers: API_HEADERS });
        if (!response.ok) throw new Error(`GitHub repositories returned HTTP ${response.status}.`);
        const pageData: unknown = await response.json();
        if (!Array.isArray(pageData) || pageData.some((repository) => (
          typeof repository !== "object"
          || repository === null
          || typeof (repository as GitHubRepository).stargazers_count !== "number"
          || typeof (repository as GitHubRepository).fork !== "boolean"
          || typeof (repository as GitHubRepository).archived !== "boolean"
        ))) {
          throw new Error("GitHub returned an invalid repository response.");
        }
        repositories.push(...pageData as GitHubRepository[]);
        nextUrl = getNextPage(response.headers.get("link"));
      }

      return repositories;
    };

    const fetchStats = async (): Promise<GitHubStats> => {
      const profileResponse = await fetch(PROFILE_URL, { headers: API_HEADERS });
      if (!profileResponse.ok) throw new Error(`GitHub profile returned HTTP ${profileResponse.status}.`);
      const profile = await profileResponse.json() as GitHubProfile;
      if (profile.login !== "Aman-techhub" || !Number.isInteger(profile.public_repos) || profile.public_repos < 0) {
        throw new Error("GitHub profile response could not be verified.");
      }

      const repositories = await loadRepositories();
      return {
        repositories: profile.public_repos || undefined,
        stars: repositories.reduce((total, repository) => total + repository.stargazers_count, 0) || undefined,
      };
    };

    const loadStats = async () => {
      try {
        statsRequest.current ??= fetchStats();
        const nextStats = await statsRequest.current;

        if (active) {
          setStats(nextStats);
          setStatsStatus("ready");
        }
      } catch {
        statsRequest.current = null;
        if (active) setStatsStatus("error");
      }
    };
    void loadStats();
    return () => { active = false; };
  }, []);

  const statEntries: Array<{ label: string; value: number; icon: StatIcon } | null> = [
    stats.repositories ? { label: "Public repositories", value: stats.repositories, icon: Github } : null,
    stats.stars ? { label: "Repository stars", value: stats.stars, icon: Github } : null,
  ];
  const availableStatEntries = statEntries.filter(
    (entry): entry is Exclude<typeof entry, null> => entry !== null,
  );

  return (
    <section id="achievements" className="section-pad relative overflow-hidden" style={{ background: "var(--bg-void)" }}>
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 70% 50% at 50% 100%, rgba(123,92,250,0.08) 0%, transparent 70%)" }} />
      <div className="container" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }} className="mb-16 text-center">
          <div className="section-label justify-center mb-4">Professional Development</div>
          <h2 className="font-bold text-gradient" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
            Certifications &amp; Professional Development
          </h2>
          <p className="mt-4 max-w-lg mx-auto" style={{ color: "var(--text-secondary)" }}>
            Job simulations and learning milestones listed from my current resume.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CERTIFICATIONS.map((cert, index) => {
            const Icon = certificationIcons[cert.icon as keyof typeof certificationIcons];
            return (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.08, duration: 0.6 }}
                className="card p-6 group relative flex flex-col min-h-[230px]"
              >
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${cert.color}15`, color: cert.color }}>
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <span className="text-xs font-mono px-2.5 py-1 rounded-full font-semibold" style={{ background: `${cert.color}15`, color: cert.color }}>
                    {cert.year}
                  </span>
                </div>
                <h3 className="font-bold text-base leading-snug mb-2" style={{ color: "var(--text-primary)" }}>{cert.title}</h3>
                <div className="text-xs font-semibold mb-3" style={{ color: cert.color }}>{cert.issuer}</div>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{cert.description}</p>
              </motion.article>
            );
          })}
        </div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.35, duration: 0.7 }} className="mt-20">
          <h3 className="text-center text-xl font-semibold mb-8" style={{ color: "var(--text-secondary)" }}>GitHub Activity</h3>
          {statsStatus === "loading" && <p className="text-center text-sm" style={{ color: "var(--text-muted)" }}>Loading verified public repository statistics…</p>}
          {statsStatus === "error" && (
            <div className="flex flex-col items-center gap-3">
              <p className="text-center text-sm" role="status" style={{ color: "var(--text-muted)" }}>GitHub statistics are temporarily unavailable.</p>
              <button type="button" className="btn-ghost text-xs px-4 py-2" onClick={() => window.location.reload()}>Try again</button>
            </div>
          )}
          {statsStatus === "ready" && availableStatEntries.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {availableStatEntries.map((entry) => <StatCard key={entry.label} {...entry} />)}
            </div>
          )}
          {statsStatus === "ready" && availableStatEntries.length === 0 && (
            <p className="text-center text-sm" role="status" style={{ color: "var(--text-muted)" }}>No non-zero public GitHub statistics are available.</p>
          )}
          <p className="mt-5 text-center text-xs" style={{ color: "var(--text-muted)" }}>
            Repository count comes from the public GitHub profile. Repository Stars is the sum of all repositories returned by the complete public listing, including forks.
          </p>
          <a href="https://github.com/Aman-techhub" target="_blank" rel="noopener noreferrer" className="mt-3 flex justify-center text-sm font-medium" style={{ color: "var(--accent-light)" }}>
            View Aman&apos;s GitHub profile →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
