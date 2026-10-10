"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, Sparkles, CheckCircle, Clock, ShieldCheck, Scale, Layers, ChevronRight } from "lucide-react";
import { Github } from "@/components/ui/SocialIcons";
import { CaseStudyData, CASE_STUDIES } from "@/lib/case-studies";
import ArchitectureDiagram from "./ArchitectureDiagram";
import ChallengeCard from "./ChallengeCard";
import ApiFlowDoc from "./ApiFlowDoc";
import BackendDeployment from "./BackendDeployment";

interface CaseStudyViewProps {
  caseStudy: CaseStudyData;
}

export default function CaseStudyView({ caseStudy }: CaseStudyViewProps) {
  // Extract key list of case studies for bottom navigation
  const allSlugs = Object.keys(CASE_STUDIES);
  const currentIndex = allSlugs.indexOf(caseStudy.slug);
  const prevSlug = currentIndex > 0 ? allSlugs[currentIndex - 1] : null;
  const nextSlug = currentIndex < allSlugs.length - 1 ? allSlugs[currentIndex + 1] : null;
  const prevStudy = prevSlug ? CASE_STUDIES[prevSlug] : null;
  const nextStudy = nextSlug ? CASE_STUDIES[nextSlug] : null;

  return (
    <article className="case-study-page min-h-screen relative pb-24" style={{ background: "var(--bg-void)" }}>
      {/* Hero Ambient Backdrop */}
      <div
        className="absolute top-0 left-0 right-0 h-[500px] pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 90% 70% at 50% -10%, ${caseStudy.color}25 0%, transparent 70%)`,
        }}
      />

      <div className="case-study-content container relative z-10">
        {/* Back Link Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs md:text-sm font-mono px-4 py-2 rounded-full border transition-all duration-200 group"
            style={{
              borderColor: "var(--border-base)",
              color: "var(--text-secondary)",
              background: "rgba(123,92,250,0.05)",
            }}
          >
            <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
            <span>Back to Portfolio Projects</span>
          </Link>
        </motion.div>

        {/* ── A. HERO & OVERVIEW HEADER ───────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <div className="flex items-center gap-3 mb-4">
            <span
              className="text-xs font-mono font-semibold uppercase px-3 py-1 rounded-full border"
              style={{
                background: `${caseStudy.color}15`,
                color: caseStudy.color,
                borderColor: `${caseStudy.color}35`,
              }}
            >
              Case Study {caseStudy.id}
            </span>
            <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
              Year {caseStudy.year}
            </span>
          </div>

          <h1 className="font-bold text-3xl md:text-5xl lg:text-6xl text-gradient mb-4">
            {caseStudy.title}
          </h1>
          <p className="text-lg md:text-xl font-medium mb-6 max-w-3xl" style={{ color: "var(--accent-light)" }}>
            {caseStudy.subtitle}
          </p>
          <p className="text-base md:text-lg mb-8 max-w-3xl leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            {caseStudy.tagline}
          </p>

          <div className="flex flex-wrap gap-2 mb-8" aria-label="Technology highlights">
            {caseStudy.techStack.flatMap((group) => group.items.map((item) => item.name)).slice(0, 8).map((technology) => (
              <span key={technology} className="tag">{technology}</span>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap gap-4 mb-10">
            {caseStudy.github && (
              <a
                href={caseStudy.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost flex items-center gap-2 text-sm px-6 py-3 rounded-full"
              >
                <Github size={18} /> View GitHub Source
              </a>
            )}
            {caseStudy.live && (
              <a
                href={caseStudy.live}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex items-center gap-2 text-sm px-6 py-3 rounded-full"
              >
                <ExternalLink size={18} /> Visit Live Application
              </a>
            )}
          </div>

          {caseStudy.slug === "interviewiq-ai" && (
            <div className="case-study-demo-panel mb-10" aria-labelledby="interviewiq-demo-heading">
              <div>
                <div className="section-label mb-2">Recruiter Quick Tour</div>
                <h2 id="interviewiq-demo-heading" className="text-xl md:text-2xl font-bold">
                  See the documented InterviewIQ.AI workflow
                </h2>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  The deployed frontend and repository describe a workflow for preparing against a job description, practicing role-specific questions, and reviewing a preparation plan. Use the live link to explore it directly; no demo credentials or private data are provided here.
                </p>
              </div>
              <ol className="case-study-demo-steps">
                {["Add a job description and resume", "Generate a personalized interview strategy", "Practice technical and behavioral questions", "Review the plan, match score, and feedback"].map((step) => (
                  <li key={step}>
                    <CheckCircle size={16} style={{ color: caseStudy.color }} aria-hidden="true" />
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Key Facts Summary Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl border" style={{ background: "rgba(123,92,250,0.04)", borderColor: "var(--border-base)" }}>
              <div className="text-xs font-mono uppercase mb-1" style={{ color: "var(--text-muted)" }}>My Engineering Role</div>
              <div className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{caseStudy.overview.myRole}</div>
            </div>

            <div className="p-4 rounded-2xl border" style={{ background: "rgba(59,130,246,0.04)", borderColor: "var(--border-base)" }}>
              <div className="text-xs font-mono uppercase mb-1" style={{ color: "var(--text-muted)" }}>Current Status</div>
              <div className="text-sm font-medium flex items-center gap-1.5" style={{ color: "#60A5FA" }}>
                <Clock size={14} /> {caseStudy.overview.status}
              </div>
            </div>

            <div className="p-4 rounded-2xl border" style={{ background: "rgba(16,185,129,0.04)", borderColor: "var(--border-base)" }}>
              <div className="text-xs font-mono uppercase mb-1" style={{ color: "var(--text-muted)" }}>Target Users</div>
              <div className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{caseStudy.overview.targetUsers}</div>
            </div>

            <div className="p-4 rounded-2xl border" style={{ background: "rgba(245,158,11,0.04)", borderColor: "var(--border-base)" }}>
              <div className="text-xs font-mono uppercase mb-1" style={{ color: "var(--text-muted)" }}>Core Utility</div>
              <div className="text-sm font-medium leading-relaxed" style={{ color: "var(--text-primary)" }}>{caseStudy.overview.utility}</div>
            </div>
          </div>
        </motion.div>

        {/* ── B. PROBLEM STATEMENT & USER JOURNEY ──────────────────────── */}
        <section className="case-study-section mb-24">
          <div className="card p-6 md:p-8 rounded-3xl mb-10">
            <h2 className="text-xl md:text-2xl font-bold mb-4 flex items-center gap-2">
              <ShieldCheck size={22} style={{ color: caseStudy.color }} />
              <span>The Problem Statement & Objective</span>
            </h2>
            <p className="text-base md:text-lg leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              {caseStudy.overview.problem}
            </p>
          </div>

          {/* User Journey Flow */}
          <div className="card p-6 md:p-8 rounded-3xl">
            <h3 className="text-lg md:text-xl font-bold mb-6">User Journey & Workflow Execution</h3>
            <div className="journey-stepper">
              {caseStudy.userJourney.map((j, index) => (
                <div key={j.step} className="journey-step">
                  {index < caseStudy.userJourney.length - 1 && <span className="journey-connector" style={{ background: `${caseStudy.color}55` }} aria-hidden="true" />}
                  <div className="journey-step-card">
                    <span className="font-mono text-xs px-2.5 py-0.5 rounded font-bold mb-3 inline-block" style={{ background: `${caseStudy.color}20`, color: caseStudy.color }}>
                      STEP 0{j.step}
                    </span>
                    <h4 className="font-semibold text-sm mb-1">{j.title}</h4>
                    <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>{j.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Implemented vs Planned Features */}
        <section className="case-study-section mb-24 grid md:grid-cols-2 gap-6">
          <div className="card p-6 rounded-3xl">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: "#34D399" }}>
              <CheckCircle size={18} /> Implemented Features
            </h3>
            <div className="space-y-3">
              {caseStudy.implementedFeatures.map((f, i) => (
                <div key={i} className="p-3.5 rounded-xl border" style={{ background: "rgba(16,185,129,0.04)", borderColor: "rgba(16,185,129,0.2)" }}>
                  <h4 className="font-semibold text-xs md:text-sm mb-1">{f.name}</h4>
                  <p className="text-xs" style={{ color: "var(--text-secondary)" }}>{f.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-6 rounded-3xl">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: "#60A5FA" }}>
              <Sparkles size={18} /> Planned Future Enhancements
            </h3>
            <ul className="space-y-3">
              {caseStudy.plannedFeatures.map((pf, i) => (
                <li key={i} className="p-3.5 rounded-xl border text-xs md:text-sm flex items-start gap-2" style={{ background: "rgba(59,130,246,0.04)", borderColor: "rgba(59,130,246,0.2)", color: "var(--text-secondary)" }}>
                  <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ background: "#60A5FA" }} />
                  {pf}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── C. TECH STACK RATIONALE ─────────────────────────────────── */}
        <section className="case-study-section mb-24">
          <div className="card p-6 md:p-8 rounded-3xl">
            <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
              <Layers size={22} style={{ color: caseStudy.color }} />
              <span>Technology Stack & Architectural Rationale</span>
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {caseStudy.techStack.map((group, i) => (
                <div key={i} className="p-5 rounded-2xl border" style={{ background: "rgba(123,92,250,0.03)", borderColor: "var(--border-base)" }}>
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--accent-light)" }}>
                    {group.category}
                  </h3>
                  <div className="space-y-3">
                    {group.items.map((item, idx) => (
                      <div key={idx}>
                        <div className="font-semibold text-sm" style={{ color: "var(--text-primary)" }}>{item.name}</div>
                        <div className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>{item.rationale}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── D. ARCHITECTURE DIAGRAM ──────────────────────────────────── */}
        <section className="case-study-section mb-24">
          <ArchitectureDiagram architecture={caseStudy.architecture} color={caseStudy.color} />
        </section>

        {caseStudy.backendDeployment && (
          <section className="case-study-section mb-24">
            <BackendDeployment backend={caseStudy.backendDeployment} color={caseStudy.color} />
          </section>
        )}

        {/* ── E. CHALLENGES & SOLUTIONS ────────────────────────────────── */}
        <section className="case-study-section mb-24">
          <h2 className="text-xl md:text-2xl font-bold mb-6">Verified Engineering Challenges & Solutions</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {caseStudy.challenges.map((c, i) => (
              <ChallengeCard key={i} challenge={c} index={i} color={caseStudy.color} />
            ))}
          </div>
        </section>

        {/* ── F. API & DATA FLOW ───────────────────────────────────────── */}
        <section className="case-study-section mb-24">
          <ApiFlowDoc flows={caseStudy.apiFlows} color={caseStudy.color} />
        </section>

        {/* ── G. ENGINEERING TRADE-OFFS & DECISIONS ─────────────────────── */}
        <section className="case-study-section mb-24">
          <div className="card p-6 md:p-8 rounded-3xl">
            <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
              <Scale size={22} style={{ color: caseStudy.color }} />
              <span>Engineering Decisions & Architectural Trade-offs</span>
            </h2>

            <div className="space-y-6">
              {caseStudy.tradeoffs.map((t, idx) => (
                <div key={idx} className="p-5 rounded-2xl border space-y-3" style={{ background: "rgba(123,92,250,0.03)", borderColor: "var(--border-base)" }}>
                  <h3 className="font-bold text-base text-gradient">{t.decision}</h3>
                  <div className="grid sm:grid-cols-3 gap-4 text-xs md:text-sm">
                    <div>
                      <span className="font-mono text-xs uppercase block mb-1" style={{ color: "var(--accent-light)" }}>Design Rationale</span>
                      <p style={{ color: "var(--text-secondary)" }}>{t.rationale}</p>
                    </div>
                    <div>
                      <span className="font-mono text-xs uppercase block mb-1" style={{ color: "#FBBF24" }}>Alternative Considered</span>
                      <p style={{ color: "var(--text-secondary)" }}>{t.alternativeConsidered}</p>
                    </div>
                    <div>
                      <span className="font-mono text-xs uppercase block mb-1" style={{ color: "#34D399" }}>Future Scaling Path</span>
                      <p style={{ color: "var(--text-secondary)" }}>{t.futureScaling}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── H. CASE STUDY FOOTER NAVIGATION ──────────────────────────── */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-8 border-t" style={{ borderColor: "var(--border-base)" }}>
          {prevStudy ? (
            <Link
              href={`/projects/${prevStudy.slug}`}
              className="btn-ghost flex items-center gap-2 text-xs md:text-sm"
            >
              <ArrowLeft size={16} />
              <span>Previous: {prevStudy.title}</span>
            </Link>
          ) : <div />}

          <Link href="/#projects" className="btn-primary text-xs md:text-sm px-6 py-2.5">
            Back to All Projects
          </Link>

          {nextStudy ? (
            <Link
              href={`/projects/${nextStudy.slug}`}
              className="btn-ghost flex items-center gap-2 text-xs md:text-sm"
            >
              <span>Next: {nextStudy.title}</span>
              <ChevronRight size={16} />
            </Link>
          ) : <div />}
        </div>
      </div>
    </article>
  );
}
