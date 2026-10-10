"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import { ArrowDown, Download, Sparkles, Mail } from "lucide-react";
import { Github, Linkedin, Twitter } from "@/components/ui/SocialIcons";
import { SITE_CONFIG } from "@/lib/constants";
import MagneticButton from "@/components/ui/MagneticButton";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0"
      style={{ background: "radial-gradient(ellipse 80% 60% at 50% -5%, rgba(123,92,250,0.18) 0%, transparent 70%)" }}
    />
  ),
});

// ─── Text Scramble Effect ─────────────────────────────────────────────────
function ScrambleText({ text, delay = 0 }: { text: string; delay?: number }) {
  const [displayed, setDisplayed] = useState("");
  const [started, setStarted] = useState(false);
  const chars = "!<>-_\\/[]{}—=+*^?#@$%&";

  useEffect(() => {
    const timer = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  useEffect(() => {
    if (!started) return;
    let frame = 0;
    const totalFrames = 30;
    const id = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      const revealed = Math.floor(progress * text.length);
      setDisplayed(
        text.split("").map((char, i) => {
          if (char === " ") return " ";
          if (i < revealed) return char;
          return chars[Math.floor(Math.random() * chars.length)];
        }).join("")
      );
      if (frame >= totalFrames) clearInterval(id);
    }, 40);
    return () => clearInterval(id);
  }, [started, text]);

  return <span>{displayed || text.replace(/[^ ]/g, "_")}</span>;
}

// ─── Rotating Roles ───────────────────────────────────────────────────────
function RotatingRole({ roles }: { roles: string[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % roles.length);
    }, 2800);
    return () => clearInterval(id);
  }, [roles.length]);

  return (
    <div className="relative h-8 overflow-hidden flex items-center">
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ y: 32, opacity: 0 }}
          animate={{ y: 0,  opacity: 1 }}
          exit={{ y: -32,   opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] as const }}
          className="absolute font-mono text-sm md:text-base"
          style={{ color: "var(--accent-light)" }}
        >
          {roles[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

// ─── Social Link ──────────────────────────────────────────────────────────
function SocialLink({ href, icon: Icon, label }: { href: string; icon: React.ComponentType<{ size?: number }>; label: string }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="w-10 h-10 rounded-xl flex items-center justify-center border transition-all duration-200"
      style={{ borderColor: "var(--border-base)", color: "var(--text-secondary)" }}
      whileHover={{
        scale: 1.1,
        borderColor: "var(--accent)",
        color: "var(--text-primary)",
        boxShadow: "0 0 20px var(--accent-glow)",
        backgroundColor: "var(--accent-subtle)",
      }}
      whileTap={{ scale: 0.95 }}
    >
      <Icon size={18} />
    </motion.a>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────
export default function Hero() {
  const [scrollY, setScrollY] = useState(0);
  const [hasLoaded, setHasLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHasLoaded(true), 200);
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.4 } },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const } },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "#03020D" }}
    >
      {/* Three.js canvas */}
      <div
        className="absolute inset-0"
        style={{ opacity: 1 - scrollY * 0.002 }}
      >
        <HeroScene scrollY={scrollY} />
      </div>

      {/* Aurora gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 90% 60% at 50% -10%, rgba(123,92,250,0.20) 0%, transparent 65%)," +
            "radial-gradient(ellipse 60% 50% at 80% 20%, rgba(59,130,246,0.12) 0%, transparent 60%)," +
            "radial-gradient(ellipse 50% 80% at 20% 80%, rgba(123,92,250,0.08) 0%, transparent 60%)",
        }}
      />

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
        style={{
          background: "linear-gradient(to top, var(--bg-void) 0%, transparent 100%)",
        }}
      />

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={hasLoaded ? "visible" : "hidden"}
        className="relative z-10 container flex flex-col items-center text-center"
        style={{ paddingTop: "var(--nav-h)" }}
      >
        {/* Available badge */}
        <motion.div variants={itemVariants} className="mb-6">
          <div className="badge-available">
            <Sparkles size={12} />
            Available for AI & Full-Stack Opportunities
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={itemVariants}
          className="font-bold leading-[0.95] tracking-tight mb-4"
          style={{
            fontSize: "clamp(3rem, 8vw, 7.5rem)",
            fontFamily: "'Inter', sans-serif",
          }}
        >
          <span className="text-gradient">
            <ScrambleText text="Aman" delay={400} />
          </span>{" "}
          <span
            className="text-gradient-accent"
            style={{ letterSpacing: "-0.02em" }}
          >
            <ScrambleText text="Chauhan" delay={600} />
          </span>
        </motion.h1>

        {/* Headline */}
        <motion.h2
          variants={itemVariants}
          className="text-lg sm:text-xl md:text-2xl font-semibold mb-4 text-gradient max-w-2xl"
        >
          {SITE_CONFIG.headline}
        </motion.h2>

        {/* Tagline / Roles */}
        <motion.div variants={itemVariants} className="mb-4">
          <RotatingRole roles={SITE_CONFIG.roles} />
        </motion.div>

        {/* Bio */}
        <motion.p
          variants={itemVariants}
          className="max-w-2xl text-base md:text-lg mb-8 leading-relaxed"
          style={{ color: "var(--text-secondary)" }}
        >
          {SITE_CONFIG.shortBio}
        </motion.p>

        {/* CTAs */}
        <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center gap-4 mb-10">
          <MagneticButton
            href="#projects"
            variant="primary"
            onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
          >
            Explore My Work
            <ArrowDown size={16} />
          </MagneticButton>

          <a
            href={SITE_CONFIG.resume}
            download="Aman_Chauhan_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost flex items-center gap-2 text-sm px-6 py-3 rounded-full"
          >
            <Download size={16} />
            Download Resume
          </a>
        </motion.div>

        {/* Socials */}
        <motion.div variants={itemVariants} className="flex items-center gap-3">
          <SocialLink href={SITE_CONFIG.github}   icon={Github}   label="GitHub Profile" />
          <SocialLink href={SITE_CONFIG.linkedin} icon={Linkedin} label="LinkedIn Profile" />
          <SocialLink href={`mailto:${SITE_CONFIG.email}`} icon={Mail} label="Email Contact" />
          <SocialLink href={SITE_CONFIG.twitter}  icon={Twitter}  label="X (Twitter) Profile" />
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          variants={itemVariants}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs font-mono tracking-widest" style={{ color: "var(--text-muted)" }}>
            SCROLL
          </span>
          <motion.div
            className="w-px h-12"
            style={{ background: "linear-gradient(to bottom, var(--accent), transparent)" }}
            animate={{ scaleY: [1, 0.5, 1], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </motion.div>

      {/* Parallax: move content up on scroll */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ y: scrollY * 0.3 }}
      />
    </section>
  );
}
