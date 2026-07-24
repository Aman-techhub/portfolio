"use client";
import { useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface MatrixModeProps {
  active: boolean;
  onExit: () => void;
}

const CHARS = "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ<>{}[]!@#$%^&*";

function MatrixCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const fontSize = 14;
    const cols = Math.floor(canvas.width / fontSize);
    const drops: number[] = Array(cols).fill(1);

    const draw = () => {
      ctx.fillStyle = "rgba(3,2,13,0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `${fontSize}px 'JetBrains Mono', monospace`;

      for (let i = 0; i < drops.length; i++) {
        const char = CHARS[Math.floor(Math.random() * CHARS.length)];
        const y = drops[i] * fontSize;

        // Head of column — bright white
        if (drops[i] * fontSize < canvas.height * 0.1 + Math.random() * 20) {
          ctx.fillStyle = "#FFFFFF";
        } else if (Math.random() < 0.05) {
          ctx.fillStyle = "#7B5CFA";
        } else {
          const alpha = Math.max(0.1, 1 - (drops[i] / (canvas.height / fontSize)) * 0.8);
          ctx.fillStyle = `rgba(123,92,250,${alpha})`;
        }

        ctx.fillText(char, i * fontSize, y);

        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 45);

    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0" />;
}

export function MatrixMode({ active, onExit }: MatrixModeProps) {
  useEffect(() => {
    if (!active) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onExit();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [active, onExit]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[600] overflow-hidden cursor-pointer"
          style={{ background: "var(--bg-void)" }}
          onClick={onExit}
        >
          <MatrixCanvas />

          {/* Overlay text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
              className="text-center"
            >
              <p className="font-mono text-sm mb-4" style={{ color: "rgba(123,92,250,0.7)" }}>
                Wake up, Aman...
              </p>
              <h2
                className="font-bold mb-2"
                style={{
                  fontSize: "clamp(2rem, 6vw, 5rem)",
                  color: "#7B5CFA",
                  textShadow: "0 0 40px rgba(123,92,250,0.8)",
                  fontFamily: "'JetBrains Mono', monospace",
                }}
              >
                THE MATRIX
              </h2>
              <p className="font-mono text-sm" style={{ color: "rgba(123,92,250,0.5)" }}>
                HAS YOU
              </p>
              <p className="font-mono text-xs mt-8" style={{ color: "rgba(123,92,250,0.3)" }}>
                Click or press ESC to exit
              </p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── Konami Code Handler ──────────────────────────────────────────────────
const KONAMI = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];

export function useKonamiCode(onSuccess: () => void) {
  const progress = useRef<string[]>([]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      progress.current.push(e.key);
      if (progress.current.length > KONAMI.length) {
        progress.current.shift();
      }
      if (progress.current.join(",") === KONAMI.join(",")) {
        progress.current = [];
        onSuccess();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onSuccess]);
}
