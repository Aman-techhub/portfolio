"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { SKILL_CATEGORIES } from "@/lib/constants";
import { Code2, Server, Database, Wrench, Cpu, Terminal, type LucideIcon } from "lucide-react";

const categoryIcons: Record<string, LucideIcon> = {
  "Languages": Code2,
  "Frontend": Terminal,
  "Backend": Server,
  "Databases": Database,
  "Tools & Workflow": Wrench,
  "AI & ML": Cpu,
};

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [activeCategory, setActiveCategory] = useState("Frontend");

  const categories = Object.keys(SKILL_CATEGORIES);
  const currentGroup = SKILL_CATEGORIES[activeCategory] || SKILL_CATEGORIES["Frontend"];

  return (
    <section id="skills" className="section-pad relative" style={{ background: "var(--bg-surface)" }}>
      {/* Ambient background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 50%, rgba(123,92,250,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="container relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-14 text-center"
        >
          <div className="section-label justify-center mb-4">Technical Stack</div>
          <h2 className="font-bold text-gradient" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
            Skills & Technical Competencies
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-sm md:text-base" style={{ color: "var(--text-secondary)" }}>
            Practical engineering skills built through project development, open-source building, and computer science coursework.
          </p>
        </motion.div>

        {/* Category Selection Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-2 mb-10 max-w-4xl mx-auto"
        >
          {categories.map((catKey) => {
            const Icon = categoryIcons[catKey] || Code2;
            const isActive = activeCategory === catKey;
            return (
              <button
                key={catKey}
                onClick={() => setActiveCategory(catKey)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs md:text-sm font-medium transition-all duration-300"
                style={{
                  background: isActive ? "var(--accent)" : "rgba(123,92,250,0.06)",
                  color: isActive ? "#ffffff" : "var(--text-secondary)",
                  border: `1px solid ${isActive ? "var(--accent)" : "var(--border-base)"}`,
                  boxShadow: isActive ? "0 0 20px var(--accent-glow)" : "none",
                }}
              >
                <Icon size={15} />
                <span>{catKey}</span>
              </button>
            );
          })}
        </motion.div>

        {/* Selected Category Detail Header */}
        <motion.div
          key={activeCategory + "-header"}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8 text-center max-w-xl mx-auto"
        >
          <h3 className="text-xl font-semibold mb-1" style={{ color: "var(--text-primary)" }}>
            {currentGroup.title}
          </h3>
          <p className="text-xs md:text-sm" style={{ color: "var(--text-muted)" }}>
            {currentGroup.description}
          </p>
        </motion.div>

        {/* Skills Cards Grid */}
        <motion.div
          key={activeCategory + "-grid"}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto"
        >
          {currentGroup.skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className="card p-5 flex flex-col justify-between hover:border-[var(--accent)] transition-all duration-300 group"
              whileHover={{ y: -3 }}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl">{skill.icon}</span>
                    <h4 className="font-semibold text-base group-hover:text-gradient transition-all">
                      {skill.name}
                    </h4>
                  </div>
                  <span
                    className="text-[11px] px-2.5 py-0.5 rounded-full font-mono font-medium"
                    style={{
                      background:
                        skill.level === "Advanced"
                          ? "rgba(123,92,250,0.15)"
                          : skill.level === "Proficient"
                          ? "rgba(59,130,246,0.15)"
                          : "rgba(16,185,129,0.15)",
                      color:
                        skill.level === "Advanced"
                          ? "var(--accent-light)"
                          : skill.level === "Proficient"
                          ? "#60A5FA"
                          : "#34D399",
                      border: `1px solid ${
                        skill.level === "Advanced"
                          ? "rgba(123,92,250,0.3)"
                          : skill.level === "Proficient"
                          ? "rgba(59,130,246,0.3)"
                          : "rgba(16,185,129,0.3)"
                      }`,
                    }}
                  >
                    {skill.level}
                  </span>
                </div>

                {skill.usedIn && (
                  <p className="text-xs font-mono mt-2" style={{ color: "var(--text-muted)" }}>
                    <span style={{ color: "var(--accent-light)" }}>Project context:</span> {skill.usedIn}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Grouped technology badges summary */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="text-xs font-mono mb-4 uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
            Full Technical Toolbox
          </div>
          <div className="flex flex-wrap justify-center gap-2 max-w-4xl mx-auto">
            {[
              "React", "Next.js", "TypeScript", "JavaScript", "Node.js", "Express",
              "MongoDB", "MySQL", "SQL", "Python", "C", "HTML5", "CSS3",
              "Tailwind CSS", "Generative AI APIs", "Git", "GitHub", "VS Code", "Power BI"
            ].map((tech) => (
              <span
                key={tech}
                className="tag text-xs py-1 px-3 cursor-default hover:border-[var(--accent)] transition-all"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
