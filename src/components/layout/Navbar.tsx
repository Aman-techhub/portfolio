"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { Menu, X, Terminal } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";

interface NavbarProps {
  onOpenCommand?: () => void;
}

export default function Navbar({ onOpenCommand }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track active section via IntersectionObserver
  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (pathname !== "/") window.location.assign(`/${href}`);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className={`fixed top-0 left-0 right-0 z-[200] transition-all duration-500 ${
          scrolled ? "glass border-b" : "border-transparent"
        }`}
        style={{
          borderColor: scrolled ? "var(--border-base)" : "transparent",
          background: scrolled ? "rgba(10,9,26,0.85)" : "transparent",
          backdropFilter: scrolled ? "blur(24px) saturate(180%)" : "none",
        }}
      >
        <div className="container flex items-center justify-between h-[72px]">
          {/* Logo */}
          <motion.a
            href="/"
            aria-label="Aman Chauhan home"
            className="flex items-center gap-3 group"
            whileHover={{ scale: 1.02 }}
          >
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold relative"
              style={{
                background: "linear-gradient(135deg, var(--accent), var(--blue))",
                boxShadow: "0 0 20px var(--accent-glow)",
              }}
            >
              AC
              <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ boxShadow: "0 0 30px var(--accent-glow)" }} />
            </div>
            <span className="font-semibold text-sm tracking-wide" style={{ color: "var(--text-primary)" }}>
              Aman Chauhan
            </span>
          </motion.a>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link, i) => (
              <motion.li
                key={link.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <button
                  onClick={() => scrollTo(link.href)}
                  className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 relative group"
                  style={{
                    color: activeSection === link.href ? "var(--text-primary)" : "var(--text-secondary)",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-primary)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = activeSection === link.href ? "var(--text-primary)" : "var(--text-secondary)")}
                >
                  {link.label}
                  <span
                    className="absolute bottom-1 left-1/2 -translate-x-1/2 h-px transition-all duration-300"
                    style={{
                      background: "var(--accent)",
                      width: activeSection === link.href ? "16px" : "0px",
                    }}
                  />
                </button>
              </motion.li>
            ))}
          </ul>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            {/* Cmd K */}
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              onClick={onOpenCommand}
              className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono transition-all duration-200 border"
              style={{
                color: "var(--text-muted)",
                borderColor: "var(--border-faint)",
                background: "rgba(123,92,250,0.05)",
              }}
              whileHover={{ borderColor: "var(--accent)", color: "var(--text-secondary)" }}
            >
              <Terminal size={12} />
              <span>⌘K</span>
            </motion.button>

            {/* Availability badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7 }}
              className="hidden sm:block badge-available text-xs"
            >
              Open to work
            </motion.div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden p-2 rounded-lg"
              style={{ color: "var(--text-primary)" }}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[199] flex flex-col items-center justify-center glass-heavy"
          >
            <ul className="flex flex-col items-center gap-6">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-3xl font-semibold text-gradient hover:scale-105 transition-transform"
                  >
                    {link.label}
                  </button>
                </motion.li>
              ))}
            </ul>
            <div className="mt-10 badge-available">Open to internships & full-time</div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
