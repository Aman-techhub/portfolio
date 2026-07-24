"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { ACHIEVEMENTS, CERTIFICATIONS, GITHUB_STATS } from "@/lib/constants";

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <motion.div
      className="card p-5 text-center"
      whileHover={{ scale: 1.04, boxShadow: "0 0 30px var(--accent-glow)" }}
    >
      <div className="text-2xl font-bold text-gradient mb-1">{value}</div>
      <div className="text-xs" style={{ color: "var(--text-muted)" }}>{label}</div>
    </motion.div>
  );
}

export default function Achievements() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="achievements" className="section-pad relative overflow-hidden" style={{ background: "var(--bg-void)" }}>
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 70% 50% at 50% 100%, rgba(123,92,250,0.08) 0%, transparent 70%)" }} />

      <div className="container" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <div className="section-label justify-center mb-4">Milestones & Credentials</div>
          <h2 className="font-bold text-gradient" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
            Highlights & Certifications
          </h2>
          <p className="mt-4 max-w-lg mx-auto" style={{ color: "var(--text-secondary)" }}>
            Academic excellence, professional job simulations, and verified credentials.
          </p>
        </motion.div>

        {/* Achievement cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
          {ACHIEVEMENTS.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="card p-6 group relative overflow-hidden"
              whileHover={{ scale: 1.02 }}
            >
              {/* Color accent line */}
              <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{ background: `linear-gradient(90deg, transparent, ${item.color}, transparent)` }}
              />

              {/* Badge + stat */}
              <div className="flex items-start justify-between mb-4">
                <span className="text-3xl">{item.badge}</span>
                <span
                  className="text-xs font-mono font-bold px-2 py-1 rounded-lg"
                  style={{
                    color: item.color,
                    background: `${item.color}15`,
                    border: `1px solid ${item.color}30`,
                  }}
                >
                  {item.stat}
                </span>
              </div>

              <h3 className="font-bold text-lg mb-1" style={{ color: "var(--text-primary)" }}>
                {item.title}
              </h3>
              <div className="text-xs font-semibold mb-3" style={{ color: item.color }}>
                {item.subtitle}
              </div>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                {item.description}
              </p>

              <div className="mt-4 text-xs font-mono" style={{ color: "var(--text-muted)" }}>
                {item.year}
              </div>

              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-[inherit]"
                style={{ background: `radial-gradient(circle at 50% 0%, ${item.color}10 0%, transparent 70%)` }}
              />
            </motion.div>
          ))}
        </div>

        {/* Certifications Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="mb-20"
        >
          <div className="text-center mb-10">
            <div className="section-label justify-center mb-3">Professional Development</div>
            <h3 className="text-2xl md:text-3xl font-bold text-gradient">
              Certifications & Job Simulations
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CERTIFICATIONS.map((cert, i) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 40, rotateX: 10 }}
                animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
                transition={{ delay: 0.1 * i + 0.3, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="card p-6 group relative flex flex-col justify-between overflow-hidden"
                whileHover={{ scale: 1.02, y: -4 }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <div
                  className="absolute top-0 left-0 right-0 h-px"
                  style={{ background: `linear-gradient(90deg, transparent, ${cert.color}, transparent)` }}
                />

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl">{cert.badge}</span>
                    <span className="text-xs font-mono px-2.5 py-1 rounded-full font-semibold"
                      style={{ background: `${cert.color}15`, color: cert.color, border: `1px solid ${cert.color}30` }}>
                      {cert.year}
                    </span>
                  </div>

                  <h4 className="font-bold text-base mb-1" style={{ color: "var(--text-primary)" }}>
                    {cert.title}
                  </h4>
                  <div className="text-xs font-semibold mb-3" style={{ color: cert.color }}>
                    {cert.issuer}
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {cert.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t flex items-center justify-between" style={{ borderColor: "var(--border-faint)" }}>
                  <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>Verified Credential</span>
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium transition-colors"
                    style={{ color: "var(--accent)" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "var(--accent)")}
                  >
                    LinkedIn <ExternalLink size={13} />
                  </a>
                </div>

                {/* Hover glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-[inherit]"
                  style={{ background: `radial-gradient(circle at 50% 0%, ${cert.color}12 0%, transparent 70%)` }}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* GitHub Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.7 }}
        >
          <h3
            className="text-center text-xl font-semibold mb-8"
            style={{ color: "var(--text-secondary)" }}
          >
            GitHub Activity
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {Object.entries(GITHUB_STATS).map(([label, value]) => (
              <StatCard key={label} label={label.replace(/([A-Z])/g, " $1").trim()} value={value} />
            ))}
          </div>

          {/* GitHub contribution graph placeholder */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.6 }}
            className="mt-10 card p-6 overflow-hidden relative"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-semibold" style={{ color: "var(--text-secondary)" }}>
                847 contributions in the last year
              </span>
              <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
                github.com/amanchauhan
              </span>
            </div>

            {/* Simulated contribution grid */}
            <div className="flex gap-1 flex-wrap">
              {Array.from({ length: 52 * 7 }).map((_, i) => {
                const intensity = Math.random();
                const alpha = intensity < 0.6 ? 0.06 : intensity < 0.75 ? 0.25 : intensity < 0.88 ? 0.5 : 0.85;
                return (
                  <motion.div
                    key={i}
                    className="w-2.5 h-2.5 rounded-sm"
                    style={{ background: `rgba(123,92,250,${alpha})` }}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={inView ? { scale: 1, opacity: 1 } : {}}
                    transition={{ delay: 0.6 + i * 0.001, duration: 0.3 }}
                  />
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
