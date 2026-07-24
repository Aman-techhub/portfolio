"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function HarryPotterBg() {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; size: number; duration: number; delay: number; color: string }>>([]);

  useEffect(() => {
    // Generate vibrant magical embers and spell sparks
    const colors = [
      "rgba(245, 158, 11, 0.8)",  // Golden Snitch Gold
      "rgba(168, 85, 247, 0.75)", // Spell Violet
      "rgba(59, 130, 246, 0.7)",  // Lumos Blue
      "rgba(236, 72, 153, 0.7)",  // Spell Pink
    ];

    const p = Array.from({ length: 36 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 3.5 + 1.5,
      duration: Math.random() * 9 + 10,
      delay: Math.random() * 7,
      color: colors[i % colors.length],
    }));
    setParticles(p);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden select-none" aria-hidden="true">
      {/* ─── Magical Spell Auras ───────────────────────────────────────── */}
      {/* Golden Snitch Amber Glow */}
      <motion.div
        className="absolute top-[-5%] right-[5%] w-[550px] h-[550px] rounded-full blur-[120px] opacity-[0.16]"
        style={{ background: "radial-gradient(circle, #F59E0B 0%, #D97706 50%, transparent 80%)" }}
        animate={{
          x: [0, -50, 30, 0],
          y: [0, 60, -40, 0],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Mystical Spellbook Violet Glow */}
      <motion.div
        className="absolute bottom-[-5%] left-[5%] w-[600px] h-[600px] rounded-full blur-[140px] opacity-[0.15]"
        style={{ background: "radial-gradient(circle, #7B5CFA 0%, #3B82F6 50%, transparent 80%)" }}
        animate={{
          x: [0, 60, -40, 0],
          y: [0, -50, 40, 0],
          scale: [1, 1.15, 0.95, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* ─── Deathly Hallows Translucent Symbol ───────────────────────── */}
      <motion.div
        className="absolute top-[12%] left-[4%] opacity-[0.22]"
        animate={{ y: [0, -12, 0], rotate: [0, 2, -2, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg width="220" height="220" viewBox="0 0 100 100" fill="none" className="drop-shadow-[0_0_12px_rgba(245,158,11,0.4)]">
          {/* Triangle (Invisibility Cloak) */}
          <polygon points="50,8 92,82 8,82" stroke="#F59E0B" strokeWidth="1.8" />
          {/* Circle (Resurrection Stone) */}
          <circle cx="50" cy="57" r="25" stroke="#F59E0B" strokeWidth="1.6" />
          {/* Line (Elder Wand) */}
          <line x1="50" y1="8" x2="50" y2="82" stroke="#F59E0B" strokeWidth="2.2" />
        </svg>
      </motion.div>

      {/* ─── Animated Floating Golden Snitch ──────────────────────────── */}
      <motion.div
        className="absolute top-[28%] right-[8%] opacity-[0.32]"
        animate={{
          x: [0, -35, 20, -15, 0],
          y: [0, 25, -20, 15, 0],
          rotate: [0, -5, 8, -3, 0],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg width="180" height="90" viewBox="0 0 200 100" fill="none" className="drop-shadow-[0_0_15px_rgba(255,215,0,0.6)]">
          {/* Snitch Sphere */}
          <circle cx="100" cy="50" r="13" fill="url(#snitchGold)" stroke="#FFD700" strokeWidth="1.5" />
          
          {/* Left Wing (Fluttering) */}
          <motion.path
            d="M 87 50 C 55 15, 15 20, 5 48 C 25 42, 60 38, 87 50 Z"
            fill="rgba(255, 215, 0, 0.25)"
            stroke="#FFD700"
            strokeWidth="1.2"
            animate={{ d: [
              "M 87 50 C 55 15, 15 20, 5 48 C 25 42, 60 38, 87 50 Z",
              "M 87 50 C 55 35, 15 40, 5 58 C 25 52, 60 48, 87 50 Z",
              "M 87 50 C 55 15, 15 20, 5 48 C 25 42, 60 38, 87 50 Z"
            ] }}
            transition={{ duration: 0.25, repeat: Infinity, ease: "linear" }}
          />
          
          {/* Right Wing (Fluttering) */}
          <motion.path
            d="M 113 50 C 145 15, 185 20, 195 48 C 175 42, 140 38, 113 50 Z"
            fill="rgba(255, 215, 0, 0.25)"
            stroke="#FFD700"
            strokeWidth="1.2"
            animate={{ d: [
              "M 113 50 C 145 15, 185 20, 195 48 C 175 42, 140 38, 113 50 Z",
              "M 113 50 C 145 35, 185 40, 195 58 C 175 52, 140 48, 113 50 Z",
              "M 113 50 C 145 15, 185 20, 195 48 C 175 42, 140 38, 113 50 Z"
            ] }}
            transition={{ duration: 0.25, repeat: Infinity, ease: "linear" }}
          />

          <defs>
            <radialGradient id="snitchGold" cx="30%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFF2A1" />
              <stop offset="60%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#B45309" />
            </radialGradient>
          </defs>
        </svg>
      </motion.div>

      {/* ─── Magical Wand & Spell Runes Geometry (Mid Page) ───────────── */}
      <div className="absolute top-[65%] left-[2%] opacity-[0.18]">
        <svg width="180" height="180" viewBox="0 0 100 100" fill="none" stroke="#7B5CFA" strokeWidth="1.2" className="drop-shadow-[0_0_10px_rgba(123,92,250,0.5)]">
          <circle cx="50" cy="50" r="40" strokeDasharray="3 3" />
          <polygon points="50,10 85,70 15,70" />
          <line x1="10" y1="50" x2="90" y2="50" />
          <line x1="50" y1="10" x2="50" y2="90" />
        </svg>
      </div>

      {/* ─── Floating Lumos & Spell Embers ────────────────────────────── */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            background: p.color,
            boxShadow: `0 0 10px ${p.color}`,
          }}
          initial={{ y: "105vh", opacity: 0 }}
          animate={{
            y: "-10vh",
            opacity: [0, 0.85, 0.85, 0],
            x: [0, Math.sin(p.id) * 35, Math.cos(p.id) * 35, 0],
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
