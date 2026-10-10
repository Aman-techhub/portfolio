"use client";
import { useEffect, useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Hash, Download, Mail, Zap } from "lucide-react";
import { Github } from "@/components/ui/SocialIcons";
import { SITE_CONFIG, NAV_LINKS } from "@/lib/constants";

type CommandItem = {
  id: string;
  label: string;
  description?: string;
  icon: React.ReactNode;
  shortcut?: string;
  action: () => void;
  group: string;
};

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onMatrix?: () => void;
}

export default function CommandPalette({ open, onClose, onMatrix }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    onClose();
  };

  const commands: CommandItem[] = [
    // Navigation
    ...NAV_LINKS.map((link) => ({
      id: `nav-${link.href}`,
      label: `Go to ${link.label}`,
      icon: <Hash size={14} />,
      action: () => scrollTo(link.href),
      group: "Navigate",
    })),
    // Actions
    {
      id: "resume",
      label: "Download Resume",
      description: "Get Aman's latest CV",
      icon: <Download size={14} />,
      shortcut: "⌘R",
      action: () => { window.open(SITE_CONFIG.resume, "_blank"); onClose(); },
      group: "Actions",
    },
    {
      id: "email",
      label: "Send Email",
      description: SITE_CONFIG.email,
      icon: <Mail size={14} />,
      shortcut: "⌘E",
      action: () => { window.location.assign(`mailto:${SITE_CONFIG.email}`); onClose(); },
      group: "Actions",
    },
    {
      id: "github",
      label: "Open GitHub",
      icon: <Github size={14} />,
      action: () => { window.open(SITE_CONFIG.github, "_blank"); onClose(); },
      group: "Actions",
    },
    // Easter eggs
    {
      id: "matrix",
      label: "Activate Matrix Mode",
      description: "Wake up, Neo...",
      icon: <Zap size={14} />,
      shortcut: "💊",
      action: () => { onMatrix?.(); onClose(); },
      group: "Secrets",
    },
  ];

  const filtered = commands.filter(
    (c) =>
      c.label.toLowerCase().includes(query.toLowerCase()) ||
      c.description?.toLowerCase().includes(query.toLowerCase())
  );

  const groups = [...new Set(filtered.map((c) => c.group))];

  useEffect(() => {
    if (!open) return;
    const frame = window.requestAnimationFrame(() => {
      setSelected(0);
      setQuery("");
    });
    return () => window.cancelAnimationFrame(frame);
  }, [open]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50);
  }, [open]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!open) return;
      if (e.key === "ArrowDown") { e.preventDefault(); setSelected((s) => Math.min(s + 1, filtered.length - 1)); }
      if (e.key === "ArrowUp")   { e.preventDefault(); setSelected((s) => Math.max(s - 1, 0)); }
      if (e.key === "Enter")     { e.preventDefault(); filtered[selected]?.action(); }
      if (e.key === "Escape")    { onClose(); }
    },
    [open, filtered, selected, onClose]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  let flatIndex = 0;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[500] flex items-start justify-center pt-[15vh] px-4"
          style={{ background: "rgba(3,2,13,0.80)" }}
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: -10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="glass-heavy rounded-2xl w-full max-w-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search input */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b" style={{ borderColor: "var(--border-base)" }}>
              <Search size={16} style={{ color: "var(--text-muted)" }} />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => { setQuery(e.target.value); setSelected(0); }}
                placeholder="Type a command or search..."
                className="flex-1 bg-transparent outline-none text-sm"
                style={{ color: "var(--text-primary)" }}
              />
              <kbd className="text-xs px-2 py-1 rounded font-mono"
                style={{ background: "var(--border-faint)", border: "1px solid var(--border-base)", color: "var(--text-muted)" }}>
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-80 overflow-y-auto py-2">
              {filtered.length === 0 ? (
                <div className="px-4 py-8 text-center text-sm" style={{ color: "var(--text-muted)" }}>
                  No commands found
                </div>
              ) : (
                groups.map((group) => (
                  <div key={group}>
                    <div className="px-4 py-2 text-xs font-semibold tracking-wider uppercase"
                      style={{ color: "var(--text-muted)" }}>
                      {group}
                    </div>
                    {filtered.filter((c) => c.group === group).map((cmd) => {
                      const isSelected = flatIndex === selected;
                      const currentIndex = flatIndex++;
                      return (
                        <motion.button
                          key={cmd.id}
                          onClick={cmd.action}
                          onMouseEnter={() => setSelected(currentIndex)}
                          className="w-full flex items-center gap-3 px-4 py-2.5 text-left transition-all duration-150"
                          style={{
                            background: isSelected ? "var(--accent-subtle)" : "transparent",
                            color: isSelected ? "var(--text-primary)" : "var(--text-secondary)",
                          }}
                        >
                          <span style={{ color: isSelected ? "var(--accent)" : "var(--text-muted)" }}>
                            {cmd.icon}
                          </span>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium">{cmd.label}</div>
                            {cmd.description && (
                              <div className="text-xs truncate" style={{ color: "var(--text-muted)" }}>
                                {cmd.description}
                              </div>
                            )}
                          </div>
                          {cmd.shortcut && (
                            <kbd className="text-xs px-2 py-0.5 rounded font-mono shrink-0"
                              style={{ background: "var(--border-faint)", border: "1px solid var(--border-base)", color: "var(--text-muted)" }}>
                              {cmd.shortcut}
                            </kbd>
                          )}
                          {isSelected && (
                            <div className="text-xs font-mono shrink-0" style={{ color: "var(--accent)" }}>↵</div>
                          )}
                        </motion.button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="px-4 py-2.5 border-t flex items-center gap-4 text-xs"
              style={{ borderColor: "var(--border-faint)", color: "var(--text-muted)" }}>
              <span><kbd className="font-mono">↑↓</kbd> navigate</span>
              <span><kbd className="font-mono">↵</kbd> select</span>
              <span><kbd className="font-mono">esc</kbd> close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
