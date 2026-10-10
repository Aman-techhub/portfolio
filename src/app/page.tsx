"use client";
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Toaster } from "sonner";

// Layout
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/layout/SmoothScroll";

// UI
import Preloader from "@/components/ui/Preloader";
import CustomCursor from "@/components/ui/CustomCursor";
import HarryPotterBg from "@/components/ui/HarryPotterBg";

// Sections
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Timeline from "@/components/sections/Timeline";
import Achievements from "@/components/sections/Achievements";
import Contact from "@/components/sections/Contact";

// Features
import CommandPalette from "@/components/features/CommandPalette";
import AIAssistant from "@/components/features/AIAssistant";
import { MatrixMode, useKonamiCode } from "@/components/features/EasterEggs";
import { useAchievementSystem, unlock } from "@/components/features/AchievementSystem";

// Page transition variants
const pageVariants = {
  initial: { opacity: 0 },
  enter: { opacity: 1, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } },
  exit: { opacity: 0, transition: { duration: 0.3 } },
};

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [commandOpen, setCommandOpen] = useState(false);
  const [matrixActive, setMatrixActive] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setIsMobile(window.innerWidth < 768);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  // Achievement system (auto-tracks interactions)
  useAchievementSystem();

  // Konami code → Matrix mode
  const activateMatrix = useCallback(() => {
    unlock("konami");
    setMatrixActive(true);
  }, []);
  useKonamiCode(activateMatrix);

  // Ctrl+K → Command palette
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setCommandOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  // Matrix from command palette
  const handleMatrix = useCallback(() => {
    unlock("matrix");
    setMatrixActive(true);
  }, []);

  return (
    <>
      {/* Preloader */}
      <AnimatePresence>
        {loading && (
          <Preloader onComplete={() => setLoading(false)} />
        )}
      </AnimatePresence>

      {/* Main content — shown after preloader */}
      {!loading && (
        <SmoothScroll>
          <motion.div
            variants={pageVariants}
            initial="initial"
            animate="enter"
            className="relative min-h-screen"
            style={{ background: "var(--bg-void)" }}
          >
            {/* Custom cursor — desktop only */}
            {!isMobile && <CustomCursor />}

            {/* Harry Potter Translucent Magical Background Overlay */}
            <HarryPotterBg />

            {/* Global ambient glow layers */}
            <div
              className="fixed inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse 100% 40% at 50% 0%, rgba(123,92,250,0.06) 0%, transparent 60%)",
                zIndex: 0,
              }}
            />

            {/* Navigation */}
            <Navbar onOpenCommand={() => setCommandOpen(true)} />

            {/* ── SECTIONS ───────────────────────────── */}
            <main id="main-content">
              {/* Skip to content link for a11y */}
              <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 px-4 py-2 rounded-lg text-sm font-medium"
                style={{ background: "var(--accent)", color: "#fff" }}
              >
                Skip to content
              </a>

              <Hero />
              <About />
              <Skills />
              <Projects />
              <Timeline />
              <Achievements />
              <Contact />
            </main>

            <Footer />

            {/* ── FLOATING FEATURES ───────────────────── */}
            {/* AI Assistant chatbot */}
            <AIAssistant />

            {/* Command palette */}
            <CommandPalette
              open={commandOpen}
              onClose={() => setCommandOpen(false)}
              onMatrix={handleMatrix}
            />

            {/* Matrix Easter egg */}
            <MatrixMode
              active={matrixActive}
              onExit={() => setMatrixActive(false)}
            />

            {/* Sonner toast notifications (achievements) */}
            <Toaster
              position="bottom-right"
              toastOptions={{
                style: {
                  background: "transparent",
                  border: "none",
                  boxShadow: "none",
                  padding: 0,
                },
              }}
            />
          </motion.div>
        </SmoothScroll>
      )}
    </>
  );
}
