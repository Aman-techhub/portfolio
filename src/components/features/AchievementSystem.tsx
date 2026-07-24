"use client";
import { useEffect, useCallback } from "react";
import { toast } from "sonner";
import { ACHIEVEMENT_DEFS } from "@/lib/constants";

const STORAGE_KEY = "ac_achievements";

function getUnlocked(): Set<string> {
  if (typeof window === "undefined") return new Set();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return new Set(raw ? JSON.parse(raw) : []);
  } catch {
    return new Set();
  }
}

function saveUnlocked(set: Set<string>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...set]));
}

export function unlock(id: string) {
  const unlocked = getUnlocked();
  if (unlocked.has(id)) return; // Already unlocked

  const def = ACHIEVEMENT_DEFS.find((a) => a.id === id);
  if (!def) return;

  unlocked.add(id);
  saveUnlocked(unlocked);

  // Show toast
  toast.custom(
    () => (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          padding: "12px 16px",
          background: "rgba(15,14,36,0.95)",
          border: "1px solid rgba(123,92,250,0.3)",
          borderRadius: "16px",
          boxShadow: "0 0 30px rgba(123,92,250,0.2)",
          backdropFilter: "blur(20px)",
          maxWidth: "320px",
          animation: "achievement-in 0.4s cubic-bezier(0.34,1.56,0.64,1)",
        }}
      >
        <div style={{ fontSize: "24px" }}>{def.icon}</div>
        <div>
          <div style={{ fontSize: "11px", fontFamily: "JetBrains Mono, monospace", color: "rgba(123,92,250,0.8)", letterSpacing: "0.1em", marginBottom: "2px" }}>
            ACHIEVEMENT UNLOCKED
          </div>
          <div style={{ fontSize: "14px", fontWeight: 600, color: "#EDE9FF" }}>{def.title}</div>
          <div style={{ fontSize: "12px", color: "#9B93CC" }}>{def.desc}</div>
        </div>
      </div>
    ),
    { duration: 3000, position: "bottom-right" }
  );
}

export function useAchievementSystem() {
  // First visit
  useEffect(() => {
    const timer = setTimeout(() => unlock("first_visit"), 2000);
    return () => clearTimeout(timer);
  }, []);

  // Cursor master — track total mouse movement
  useEffect(() => {
    let total = 0;
    const handler = (e: MouseEvent) => {
      total += Math.abs(e.movementX) + Math.abs(e.movementY);
      if (total > 1000) {
        unlock("cursor_master");
        window.removeEventListener("mousemove", handler);
      }
    };
    window.addEventListener("mousemove", handler, { passive: true });
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  // Deep diver — scroll to bottom
  useEffect(() => {
    const handler = () => {
      const scrolled = window.scrollY + window.innerHeight;
      const total = document.documentElement.scrollHeight;
      if (scrolled >= total - 100) {
        unlock("scroll_depth");
        window.removeEventListener("scroll", handler);
      }
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);
}
