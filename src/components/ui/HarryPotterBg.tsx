"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function HarryPotterBg() {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; size: number; duration: number; delay: number }>>([]);

  useEffect(() => {
    // Generate subtle magical embers
    const p = Array.from({ length: 28 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 10 + 12,
      delay: Math.random() * 8,
    }));
    setParticles(p);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden select-none" aria-hidden="true">
      {/* ─── Translucent Magical Aura Glows ───────────────────────────── */}
      {/* Golden Snitch Aura */}
      <motion.div
        className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full blur-[140px] opacity-[0.09]"
        style={{ background: "radial-gradient(circle, #F59E0B 0%, #D97706 50%, transparent 80%)" }}
        animate={{
          x: [0, -40, 20, 0],
          y: [0, 50, -30, 0],
          scale: [1, 1.15, 0.95, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Mystical Spellbook Ambient */}
      <motion.div
        className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] rounded-full blur-[160px] opacity-[0.08]"
        style={{ background: "radial-gradient(circle, #7B5CFA 0%, #3B82F6 50%, transparent 80%)" }}
        animate={{
          x: [0, 50, -30, 0],
          y: [0, -40, 30, 0],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* ─── Translucent Harry Potter Geometry Watermark ──────────────── */}
      {/* Deathly Hallows & Constellation Symbol */}
      <div className="absolute top-[15%] left-[5%] opacity-[0.035] transition-opacity duration-1000">
        <svg width="240" height="240" viewBox="0 0 100 100" fill="none" stroke="#F59E0B" strokeWidth="0.8">
          {/* Triangle (Invisibility Cloak) */}
          <polygon points="50,10 90,80 10,80" />
          {/* Circle (Resurrection Stone) */}
          <circle cx="50" cy="56.6" r="23.3" />
          {/* Line (Elder Wand) */}
          <line x1="50" y1="10" x2="50" y2="80" />
        </svg>
      </div>

      {/* Golden Snitch Subtle Outline */}
      <div className="absolute bottom-[20%] right-[6%] opacity-[0.04]">
        <svg width="200" height="100" viewBox="0 0 200 100" fill="none" stroke="#F59E0B" strokeWidth="1">
          {/* Snitch Core */}
          <circle cx="100" cy="50" r="12" />
          {/* Left Wing */}
          <path d="M 88 50 C 60 20, 20 25, 10 50 C 30 45, 65 40, 88 50 Z" />
          {/* Right Wing */}
          <path d="M 112 50 C 140 20, 180 25, 190 50 C 170 45, 135 40, 112 50 Z" />
        </svg>
      </div>

      {/* ─── Floating Magical Embers / Sparks ─────────────────────────── */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            background: p.id % 2 === 0 ? "rgba(245, 158, 11, 0.45)" : "rgba(168, 85, 247, 0.4)",
            boxShadow: p.id % 2 === 0 ? "0 0 8px rgba(245, 158, 11, 0.6)" : "0 0 8px rgba(168, 85, 247, 0.6)",
          }}
          initial={{ y: "105vh", opacity: 0 }}
          animate={{
            y: "-10vh",
            opacity: [0, 0.6, 0.6, 0],
            x: [0, Math.sin(p.id) * 30, Math.cos(p.id) * 30, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
