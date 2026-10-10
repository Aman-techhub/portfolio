"use client";
import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ExternalLink, X, ArrowRight } from "lucide-react";
import { Github } from "@/components/ui/SocialIcons";
import { PROJECTS, SITE_CONFIG } from "@/lib/constants";
import GitHubProjectExplorer from "@/components/sections/GitHubProjectExplorer";

import Link from "next/link";

// Map project IDs to slugs
const projectSlugs: Record<string, string> = {
  "01": "interviewiq-ai",
  "02": "resume-xpert",
  "03": "connectra",
  "04": "gupshup",
  "05": "assetflow",
  "06": "3d-design-bg",
};

// ─── Case Study Modal ─────────────────────────────────────────────────────
function CaseStudyModal({ project, onClose }: { project: typeof PROJECTS[0]; onClose: () => void }) {
  const slug = projectSlugs[project.id] || "interviewiq-ai";

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[400] flex items-center justify-center p-4 md:p-8"
        style={{ background: "rgba(3,2,13,0.85)", backdropFilter: "blur(12px)" }}
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 40 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 40 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="glass-heavy rounded-3xl max-w-2xl w-full p-6 md:p-8 relative max-h-[90vh] overflow-y-auto border"
          style={{ borderColor: "var(--border-strong)" }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 w-9 h-9 rounded-xl flex items-center justify-center transition-all"
            style={{ background: "var(--border-faint)", color: "var(--text-secondary)" }}
            aria-label="Close Case Study"
          >
            <X size={18} />
          </button>

          {/* Project header */}
          <div className="font-mono text-xs mb-2 tracking-wider" style={{ color: "var(--accent)" }}>
            PROJECT {project.id} / ARCHITECTURAL CASE STUDY
          </div>

          <h3 className="text-2xl md:text-3xl font-bold text-gradient mb-1">{project.title}</h3>
          <p className="text-sm md:text-base mb-6" style={{ color: "var(--text-secondary)" }}>{project.subtitle}</p>

          {/* Icon Header Card */}
          <div
            className="w-full h-36 md:h-44 rounded-2xl mb-6 flex items-center justify-center relative overflow-hidden"
            style={{
              background: `linear-gradient(135deg, ${project.color}25, rgba(59,130,246,0.1))`,
              border: `1px solid ${project.color}40`,
            }}
          >
            <span className="text-5xl md:text-6xl drop-shadow-xl">{project.icon || "🚀"}</span>
          </div>

          {/* Case study sections */}
          {project.caseStudy ? (
            <div className="space-y-5 mb-6 text-sm">
              <div className="p-4 rounded-xl border" style={{ background: "rgba(123,92,250,0.04)", borderColor: "var(--border-faint)" }}>
                <h4 className="font-semibold text-xs font-mono uppercase tracking-wider mb-1" style={{ color: "var(--accent-light)" }}>The Challenge</h4>
                <p style={{ color: "var(--text-secondary)" }}>{project.caseStudy.problem}</p>
              </div>

              <div className="p-4 rounded-xl border" style={{ background: "rgba(59,130,246,0.04)", borderColor: "var(--border-faint)" }}>
                <h4 className="font-semibold text-xs font-mono uppercase tracking-wider mb-1" style={{ color: "#60A5FA" }}>The Solution</h4>
                <p style={{ color: "var(--text-secondary)" }}>{project.caseStudy.solution}</p>
              </div>

              <div className="p-4 rounded-xl border" style={{ background: "rgba(16,185,129,0.04)", borderColor: "var(--border-faint)" }}>
                <h4 className="font-semibold text-xs font-mono uppercase tracking-wider mb-1" style={{ color: "#34D399" }}>Architecture & Technical Stack</h4>
                <p style={{ color: "var(--text-secondary)" }}>{project.caseStudy.architecture}</p>
              </div>
            </div>
          ) : (
            <p className="leading-relaxed mb-6 text-sm" style={{ color: "var(--text-secondary)" }}>
              {project.description}
            </p>
          )}

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((t) => <span key={t} className="tag">{t}</span>)}
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-3">
            <Link
              href={`/projects/${slug}`}
              className="btn-primary flex items-center gap-2 text-sm px-5 py-2.5"
              onClick={onClose}
            >
              Full Case Study Page <ArrowRight size={16} />
            </Link>

            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost flex items-center gap-2 text-sm px-5 py-2.5"
              >
                <Github size={16} /> GitHub
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost flex items-center gap-2 text-sm px-5 py-2.5"
              >
                <ExternalLink size={16} /> Live Demo
              </a>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ─── Project Card ─────────────────────────────────────────────────────────
function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: typeof PROJECTS[0];
  index: number;
  onOpen: () => void;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const [hovered, setHovered] = useState(false);
  const slug = projectSlugs[project.id] || "interviewiq-ai";

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    });
  };

  const rotateX = hovered ? (mousePos.y - 0.5) * -10 : 0;
  const rotateY = hovered ? (mousePos.x - 0.5) * 10 : 0;

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 50, scale: 0.96 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ delay: index * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        perspective: "1000px",
        transformStyle: "preserve-3d",
        transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        transition: hovered ? "none" : "transform 0.5s cubic-bezier(0.34,1.56,0.64,1)",
      }}
      className="card p-6 cursor-pointer group relative overflow-hidden flex flex-col justify-between"
      onClick={onOpen}
    >
      {/* Gradient orb on hover */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${mousePos.x * 100}% ${mousePos.y * 100}%, ${project.color}18 0%, transparent 60%)`,
        }}
      />

      <div>
        {/* Number + status */}
        <div className="flex items-center justify-between mb-4">
          <span className="font-mono text-xs font-semibold" style={{ color: "var(--accent)" }}>
            PROJECT {project.id}
          </span>
          <div className="flex items-center gap-2">
            {project.featured && (
              <span className="text-[11px] px-2.5 py-0.5 rounded-full font-medium tracking-wide uppercase"
                style={{ background: `${project.color}20`, color: project.color, border: `1px solid ${project.color}40` }}>
                Featured
              </span>
            )}
            <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>{project.year}</span>
          </div>
        </div>

        {/* Preview area */}
        <div
          className="w-full h-36 rounded-xl mb-5 relative overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${project.color}20, rgba(59,130,246,0.08))`,
            border: `1px solid ${project.color}30`,
          }}
        >
          {/* Abstract grid pattern */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, ${project.color} 1px, transparent 0)`,
              backgroundSize: "20px 20px",
            }}
          />
          {/* Central glow orb */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full opacity-30 blur-2xl"
            style={{ background: project.color }}
          />
          {/* Icon */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-4xl drop-shadow-lg transition-transform duration-300 group-hover:scale-110">
              {project.icon || "🚀"}
            </span>
          </div>
          {/* Hover shimmer */}
          <motion.div
            className="absolute inset-0 opacity-0 group-hover:opacity-100"
            style={{ background: `radial-gradient(circle at 50% 50%, ${project.color}15 0%, transparent 70%)` }}
            transition={{ duration: 0.3 }}
          />
          {/* Corner accent */}
          <div
            className="absolute top-3 right-3 w-2 h-2 rounded-full"
            style={{ background: project.color, boxShadow: `0 0 8px ${project.color}` }}
          />
        </div>

        {/* Content */}
        <h3 className="font-bold text-xl mb-1 group-hover:text-gradient transition-all duration-300">
          {project.title}
        </h3>
        <p className="text-xs font-mono mb-2" style={{ color: "var(--accent-light)" }}>{project.subtitle}</p>
        <p className="text-sm mb-4" style={{ color: "var(--text-secondary)" }}>{project.description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tags.slice(0, 4).map((t) => (
            <span key={t} className="tag text-xs py-0.5 px-2">{t}</span>
          ))}
          {project.tags.length > 4 && (
            <span className="tag text-xs py-0.5 px-2" style={{ color: "var(--text-muted)" }}>
              +{project.tags.length - 4}
            </span>
          )}
        </div>
      </div>

      {/* Footer row */}
      <div className="flex items-center justify-between pt-3 border-t" style={{ borderColor: "var(--border-faint)" }}>
        <div className="flex items-center gap-2">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Repository"
              onClick={(e) => e.stopPropagation()}
              className="p-1.5 rounded-lg transition-all"
              style={{ color: "var(--text-muted)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-primary)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
            >
              <Github size={16} />
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Live Demo"
              onClick={(e) => e.stopPropagation()}
              className="p-1.5 rounded-lg transition-all"
              style={{ color: "var(--text-muted)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-primary)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
            >
              <ExternalLink size={16} />
            </a>
          )}
        </div>
        <Link
          href={`/projects/${slug}`}
          onClick={(e) => e.stopPropagation()}
          className="flex items-center gap-1 text-xs font-medium hover:underline"
          style={{ color: "var(--accent)" }}
        >
          View Case Study <ArrowRight size={13} />
        </Link>
      </div>
    </motion.article>
  );
}

// ─── Main Export ──────────────────────────────────────────────────────────
export default function Projects({ allProjects = false }: { allProjects?: boolean }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedProject, setSelectedProject] = useState<typeof PROJECTS[0] | null>(null);
  const displayedProjects = allProjects ? PROJECTS : PROJECTS.filter((project) => project.featured);

  return (
    <section id="projects" className="section-pad relative" style={{ background: "var(--bg-void)", scrollMarginTop: "var(--nav-h)" }}>
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(123,92,250,0.06) 0%, transparent 70%)" }} />

      <div className="container" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="mb-16 text-center"
        >
          <div className="section-label justify-center mb-4">{allProjects ? "Complete Collection" : "Selected Work"}</div>
          <h2 className="font-bold text-gradient" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
            {allProjects ? "All Projects" : "Projects That Ship"}
          </h2>
          <p className="mt-4 max-w-lg mx-auto" style={{ color: "var(--text-secondary)" }}>
            {allProjects
              ? "Browse the complete project collection, including detailed case studies and public repositories."
              : "Real products, real impact. Every project is a story of problem-solving and craft."}
          </p>
        </motion.div>

        {allProjects && <GitHubProjectExplorer />}

        {!allProjects && (
          <div className="mt-20 mb-8 text-center">
            <div className="section-label justify-center mb-3">Case Study Highlights</div>
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
              Start with the projects that have a deeper engineering walkthrough.
            </p>
          </div>
        )}

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedProjects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              onOpen={() => setSelectedProject(project)}
            />
          ))}
        </div>

        {allProjects && (
          <div className="mt-12 text-center">
            <Link href="/" className="btn-ghost inline-flex items-center gap-2">
              <ArrowRight size={16} className="rotate-180" />
              Back to Portfolio
            </Link>
          </div>
        )}

        {/* GitHub CTA */}
        {!allProjects && <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
          <a
            href={SITE_CONFIG.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost inline-flex items-center gap-2"
          >
            <Github size={18} />
            View All on GitHub
            <ArrowRight size={16} />
          </a>
        </motion.div>}
      </div>

      {/* Modal */}
      {selectedProject && (
        <CaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
