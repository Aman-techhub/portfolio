"use client";
import { motion, useScroll, useSpring } from "framer-motion";
import { usePathname } from "next/navigation";
import { Heart, ArrowUp } from "lucide-react";
import { Github, Linkedin, Twitter } from "@/components/ui/SocialIcons";
import { SITE_CONFIG, NAV_LINKS } from "@/lib/constants";

export default function Footer() {
  const pathname = usePathname();
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <footer
      className="relative border-t pt-16 pb-8 overflow-hidden"
      style={{
        background: "var(--bg-void)",
        borderColor: "var(--border-faint)",
      }}
    >
      {/* Top glow line */}
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, var(--accent), var(--blue), transparent)" }} />

      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold"
                style={{ background: "linear-gradient(135deg, var(--accent), var(--blue))", boxShadow: "0 0 20px var(--accent-glow)" }}
              >
                AC
              </div>
              <span className="font-semibold">Aman Chauhan</span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs" style={{ color: "var(--text-secondary)" }}>
              Full-stack developer & creative technologist. Building at the intersection of code and design.
            </p>

            {/* Social icons */}
            <div className="flex gap-3 mt-5">
              {[
                { href: SITE_CONFIG.github, icon: Github, label: "GitHub" },
                { href: SITE_CONFIG.linkedin, icon: Linkedin, label: "LinkedIn" },
                { href: SITE_CONFIG.twitter, icon: Twitter, label: "Twitter" },
              ].map(({ href, icon: Icon, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-xl flex items-center justify-center border transition-all"
                  style={{ borderColor: "var(--border-base)", color: "var(--text-muted)" }}
                  whileHover={{
                    borderColor: "var(--accent)",
                    color: "var(--text-primary)",
                    backgroundColor: "var(--accent-subtle)",
                    scale: 1.1,
                  }}
                >
                  <Icon size={15} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase mb-4"
              style={{ color: "var(--text-muted)" }}>
              Navigation
            </h4>
            <ul className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => {
                      const target = document.querySelector(link.href);
                      if (target) target.scrollIntoView({ behavior: "smooth" });
                      else if (pathname !== "/") window.location.assign(`/${link.href}`);
                    }}
                    className="text-sm transition-all duration-200 text-left"
                    style={{ color: "var(--text-secondary)" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-primary)")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-secondary)")}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase mb-4"
              style={{ color: "var(--text-muted)" }}>
              Open To
            </h4>
            {["SDE Internships", "Full-Time Roles", "Hackathon Teams", "Freelance Projects", "Open Source"].map((item) => (
              <div key={item} className="flex items-center gap-2 mb-2">
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--accent)" }} />
                <span className="text-sm" style={{ color: "var(--text-secondary)" }}>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <hr className="divider mb-6" />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            © 2025 Aman Chauhan · Built with{" "}
            <Heart size={10} className="inline" style={{ color: "var(--accent)" }} />
            {" "}using Next.js, Three.js & GSAP
          </p>

          <div className="flex items-center gap-4">
            <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
              Press{" "}
              <kbd className="px-1.5 py-0.5 rounded text-xs"
                style={{ background: "var(--border-faint)", border: "1px solid var(--border-base)" }}>
                ⌘K
              </kbd>
              {" "}for commands
            </span>

            <motion.button
              onClick={scrollToTop}
              className="relative w-9 h-9 flex items-center justify-center"
              whileHover={{ scale: 1.1 }}
              aria-label="Scroll to top"
            >
              {/* Progress ring SVG */}
              <svg className="absolute inset-0 w-9 h-9 -rotate-90" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="15" fill="none" strokeWidth="2"
                  style={{ stroke: "var(--border-base)" }} />
                <motion.circle cx="18" cy="18" r="15" fill="none" strokeWidth="2"
                  strokeLinecap="round"
                  style={{
                    stroke: "var(--accent)",
                    pathLength: progress,
                    strokeDasharray: "1 1",
                  }}
                />
              </svg>
              <div
                className="relative z-10 w-7 h-7 rounded-lg flex items-center justify-center border transition-colors"
                style={{ borderColor: "var(--border-base)", color: "var(--text-muted)" }}
              >
                <ArrowUp size={13} />
              </div>
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
}
