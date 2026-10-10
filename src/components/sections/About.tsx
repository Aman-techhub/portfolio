"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Code2, Rocket, Trophy, Globe } from "lucide-react";

const stats = [
  { label: "Featured Projects", value: "3", icon: Code2 },
  { label: "AI Products",       value: "2", icon: Rocket },
  { label: "Real-Time Apps",    value: "2", icon: Globe },
  { label: "Focus",             value: "Full-Stack", icon: Trophy },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};
const fadeUp = {
  hidden: { y: 40, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } },
};

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-pad relative overflow-hidden" style={{ background: "var(--bg-abyss, var(--bg-void))" }}>
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 70% 60% at 0% 50%, rgba(123,92,250,0.07) 0%, transparent 70%)" }} />

      <div className="container">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {/* Label */}
          <motion.div variants={fadeUp} className="section-label mb-6">
            About Me
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            {/* Left — text */}
            <div>
              <motion.h2
                variants={fadeUp}
                className="text-gradient font-bold mb-6"
                style={{ fontSize: "clamp(2rem, 4.5vw, 3.2rem)", lineHeight: 1.15 }}
              >
                Passionate CS Student & Full-Stack Builder
              </motion.h2>

              <motion.p variants={fadeUp} className="mb-5 leading-relaxed text-base md:text-lg" style={{ color: "var(--text-secondary)" }}>
                I&apos;m a Computer Science engineering student interested in full-stack development, Generative AI, and software engineering. I enjoy building practical applications, exploring new technologies, and improving my ability to design and develop reliable software.
              </motion.p>

              <motion.p variants={fadeUp} className="mb-8 leading-relaxed text-base md:text-lg" style={{ color: "var(--text-secondary)" }}>
                My focus is on learning through projects and turning technical ideas into useful products — ranging from AI interview platforms (InterviewIQ.AI) and ATS resume tools (Resume Xpert) to real-time WebRTC applications (Connectra).
              </motion.p>

              {/* Tags */}
              <motion.div variants={fadeUp} className="flex flex-wrap gap-2 mb-8">
                {["Full-Stack Web", "Generative AI", "React", "Node.js", "TypeScript", "MongoDB", "WebRTC", "Python"].map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </motion.div>

              <motion.div variants={fadeUp}>
                <a
                  href="#contact"
                  className="btn-primary inline-flex items-center gap-2"
                  onClick={(e) => { e.preventDefault(); document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }); }}
                >
                  Get In Touch
                </a>
              </motion.div>
            </div>

            {/* Right — avatar + stats */}
            <div className="flex flex-col items-center gap-8">
              {/* Avatar card */}
              <motion.div
                variants={fadeUp}
                className="relative w-64 h-64"
              >
                {/* Rotating ring */}
                <motion.div
                  className="absolute inset-0 rounded-full border-2"
                  style={{ borderColor: "rgba(123,92,250,0.3)" }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                />
                <motion.div
                  className="absolute inset-3 rounded-full border"
                  style={{ borderColor: "rgba(59,130,246,0.2)", borderStyle: "dashed" }}
                  animate={{ rotate: -360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                />

                {/* Avatar */}
                <div
                  className="absolute inset-6 rounded-full flex items-center justify-center text-6xl font-bold"
                  style={{
                    background: "linear-gradient(135deg, rgba(123,92,250,0.15), rgba(59,130,246,0.15))",
                    border: "1px solid var(--border-strong)",
                    boxShadow: "0 0 60px var(--accent-glow), inset 0 0 40px rgba(123,92,250,0.05)",
                  }}
                >
                  <span className="text-gradient">AC</span>
                </div>

                {/* Floating badges */}
                {[
                  { emoji: "⚡", label: "Fast",    angle: 45 },
                  { emoji: "🎨", label: "Design",  angle: 135 },
                  { emoji: "🔥", label: "Passion", angle: 225 },
                  { emoji: "🚀", label: "Ship",    angle: 315 },
                ].map(({ emoji, label, angle }) => {
                  const rad = (angle * Math.PI) / 180;
                  const r = 130;
                  const x = 128 + r * Math.cos(rad) - 24;
                  const y = 128 + r * Math.sin(rad) - 24;
                  return (
                    <motion.div
                      key={label}
                      className="absolute w-12 h-12 rounded-xl flex flex-col items-center justify-center text-lg glass"
                      style={{ left: x, top: y, boxShadow: "0 0 15px var(--accent-glow)" }}
                      animate={{ y: [0, -6, 0] }}
                      transition={{ duration: 2 + (angle % 3) * 0.25, repeat: Infinity, delay: (angle % 4) * 0.15 }}
                    >
                      {emoji}
                    </motion.div>
                  );
                })}
              </motion.div>

              {/* Stats grid */}
              <motion.div variants={fadeUp} className="grid grid-cols-2 gap-4 w-full max-w-xs">
                {stats.map(({ label, value, icon: Icon }) => (
                  <motion.div
                    key={label}
                    className="card p-4 flex flex-col items-center text-center"
                    whileHover={{ scale: 1.04 }}
                  >
                    <Icon size={18} className="mb-2" style={{ color: "var(--accent)" }} />
                    <div className="text-2xl font-bold text-gradient">{value}</div>
                    <div className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>{label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
