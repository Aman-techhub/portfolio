"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { SKILLS } from "@/lib/constants";

function SkillBar({ name, level, icon, delay }: { name: string; level: number; icon: string; delay: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="group"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-base">{icon}</span>
          <span className="text-sm font-medium" style={{ color: hovered ? "var(--text-primary)" : "var(--text-secondary)" }}>
            {name}
          </span>
        </div>
        <motion.span
          className="text-xs font-mono"
          style={{ color: "var(--accent)" }}
          animate={{ opacity: hovered ? 1 : 0 }}
        >
          {level}%
        </motion.span>
      </div>

      {/* Bar track */}
      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "var(--border-faint)" }}>
        <motion.div
          className="h-full rounded-full"
          style={{
            background: "linear-gradient(90deg, var(--accent), var(--blue))",
            boxShadow: hovered ? "0 0 12px var(--accent-glow)" : "none",
          }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ delay: delay + 0.2, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState("Frontend");

  const categories = Object.keys(SKILLS);

  return (
    <section id="skills" className="section-pad relative" style={{ background: "var(--bg-surface)" }}>
      {/* Ambient */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 60% 50% at 100% 50%, rgba(59,130,246,0.07) 0%, transparent 70%)" }} />

      <div className="container" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <div className="section-label justify-center mb-4">Technical Arsenal</div>
          <h2 className="font-bold text-gradient" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
            Skills & Expertise
          </h2>
          <p className="mt-4 max-w-lg mx-auto" style={{ color: "var(--text-secondary)" }}>
            Built through hands-on development, open-source building, and relentless technical curiosity.
          </p>
        </motion.div>

        {/* Category tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="px-5 py-2 rounded-full text-sm font-medium transition-all duration-300"
              style={{
                background: activeCategory === cat ? "var(--accent)" : "var(--accent-subtle)",
                color: activeCategory === cat ? "#fff" : "var(--text-secondary)",
                border: `1px solid ${activeCategory === cat ? "var(--accent)" : "var(--border-base)"}`,
                boxShadow: activeCategory === cat ? "0 0 20px var(--accent-glow)" : "none",
              }}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Skills grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {(SKILLS[activeCategory as keyof typeof SKILLS] || []).map((skill, i) => (
            <SkillBar
              key={skill.name}
              name={skill.name}
              level={skill.level}
              icon={skill.icon}
              delay={i * 0.08}
            />
          ))}
        </div>

        {/* Floating tech bubbles */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-20 flex flex-wrap justify-center gap-3"
        >
          {["React", "Next.js", "TypeScript", "Node.js", "Express", "MySQL", "MongoDB",
            "SQL", "Power BI", "TailwindCSS", "GSAP", "Canvas", "Photoshop", "MS Excel", "Git"].map((tech, i) => (
            <motion.span
              key={tech}
              className="tag cursor-default"
              whileHover={{ scale: 1.08, y: -3 }}
              animate={{ y: [0, i % 2 === 0 ? -4 : 4, 0] }}
              transition={{
                y: { duration: 2 + i * 0.1, repeat: Infinity, ease: "easeInOut" },
              }}
            >
              {tech}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
