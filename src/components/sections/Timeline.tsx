"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { TIMELINE } from "@/lib/constants";

export default function Timeline() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="timeline" className="section-pad relative" style={{ background: "var(--bg-surface)" }}>
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 50% 60% at 50% 50%, rgba(123,92,250,0.05) 0%, transparent 70%)" }} />

      <div className="container" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="mb-16 text-center"
        >
          <div className="section-label justify-center mb-4">Journey</div>
          <h2 className="font-bold text-gradient" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
            My Timeline
          </h2>
          <p className="mt-4 max-w-lg mx-auto" style={{ color: "var(--text-secondary)" }}>
            Every milestone that shaped me as a developer and creator.
          </p>
        </motion.div>

          <div className="relative max-w-2xl mx-auto" style={{ perspective: "1000px" }}>
            {/* Center line */}
            <motion.div
              className="absolute left-1/2 -translate-x-px top-0 w-px"
              style={{ background: "linear-gradient(to bottom, var(--accent), rgba(59,130,246,0.3), transparent)" }}
              initial={{ height: 0 }}
              animate={inView ? { height: "100%" } : {}}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            />

            {TIMELINE.map((item, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 55, rotateX: 12, scale: 0.95 }}
                  animate={inView ? { opacity: 1, y: 0, rotateX: 0, scale: 1 } : {}}
                  transition={{ delay: 0.18 * i + 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative flex items-center mb-12 ${isLeft ? "flex-row" : "flex-row-reverse"}`}
                  style={{ transformStyle: "preserve-3d" }}
                >
                {/* Content card */}
                <div className={`w-[calc(50%-28px)] ${isLeft ? "pr-6 text-right" : "pl-6 text-left"}`}>
                  <motion.div
                    className="card p-5 inline-block w-full"
                    whileHover={{ scale: 1.02, boxShadow: `0 0 30px ${item.color}30` }}
                  >
                    <div className="text-xs font-mono mb-1" style={{ color: "var(--text-muted)" }}>
                      {item.year}
                    </div>
                    <div className="font-semibold mb-1" style={{ color: "var(--text-primary)" }}>
                      {item.title}
                    </div>
                    <div className="text-xs mb-2 font-medium" style={{ color: item.color }}>
                      {item.organization}
                    </div>
                    <div className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                      {item.description}
                    </div>
                  </motion.div>
                </div>

                {/* Center node */}
                <motion.div
                  className="absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-xl flex items-center justify-center text-xl z-10 glass"
                  style={{ border: `1px solid ${item.color}50`, boxShadow: `0 0 20px ${item.color}30` }}
                  whileHover={{ scale: 1.2 }}
                >
                  {item.icon}
                </motion.div>

                {/* Spacer for opposite side */}
                <div className="w-[calc(50%-28px)]" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
