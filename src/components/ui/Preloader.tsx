"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"loading" | "done">("loading");
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    let current = 0;
    intervalRef.current = setInterval(() => {
      const increment = Math.random() * 12 + 3;
      current = Math.min(current + increment, 98);
      setProgress(Math.floor(current));
      if (current >= 98) {
        clearInterval(intervalRef.current!);
        setTimeout(() => {
          setProgress(100);
          setTimeout(() => {
            setPhase("done");
            setTimeout(onComplete, 700);
          }, 500);
        }, 400);
      }
    }, 80);
    return () => clearInterval(intervalRef.current!);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase === "loading" && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[9998] flex flex-col items-center justify-center"
          style={{ background: "var(--bg-void)" }}
        >
          {/* Logo mark */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
            className="mb-12 relative"
          >
            <div className="w-16 h-16 relative">
              {/* Outer ring */}
              <motion.div
                className="absolute inset-0 rounded-full border-2"
                style={{ borderColor: "var(--accent)" }}
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              />
              {/* Inner ring */}
              <motion.div
                className="absolute inset-2 rounded-full border"
                style={{ borderColor: "rgba(123,92,250,0.4)" }}
                animate={{ rotate: -360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              />
              {/* Center dot */}
              <div
                className="absolute inset-0 flex items-center justify-center text-lg font-bold"
                style={{ color: "var(--accent)" }}
              >
                AC
              </div>
              {/* Glow */}
              <div
                className="absolute inset-0 rounded-full"
                style={{ boxShadow: "0 0 30px var(--accent-glow)", animation: "glow-pulse 2s ease-in-out infinite" }}
              />
            </div>
          </motion.div>

          {/* Name */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-sm font-mono mb-8"
            style={{ color: "var(--text-secondary)", letterSpacing: "0.15em" }}
          >
            AMAN CHAUHAN
          </motion.p>

          {/* Progress bar */}
          <div className="w-48 h-px relative" style={{ background: "rgba(123,92,250,0.15)" }}>
            <motion.div
              className="h-full absolute left-0 top-0"
              style={{
                background: "linear-gradient(90deg, var(--accent), var(--blue))",
                width: `${progress}%`,
                boxShadow: "0 0 10px var(--accent-glow)",
              }}
              transition={{ duration: 0.1, ease: "linear" }}
            />
          </div>

          {/* Counter */}
          <motion.span
            className="mt-3 font-mono text-xs tabular-nums"
            style={{ color: "var(--text-muted)" }}
          >
            {progress}%
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
