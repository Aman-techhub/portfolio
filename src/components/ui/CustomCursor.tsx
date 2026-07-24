"use client";
import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 300, mass: 0.5 };
  const smoothX = useSpring(cursorX, springConfig);
  const smoothY = useSpring(cursorY, springConfig);

  const isHovering = useRef(false);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    document.body.classList.add("custom-cursor");

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 20);
      cursorY.set(e.clientY - 20);
      dotX.set(e.clientX - 4);
      dotY.set(e.clientY - 4);
    };

    const onEnterLink = () => {
      if (!ringRef.current) return;
      ringRef.current.style.transform = "scale(1.8)";
      ringRef.current.style.borderColor = "var(--accent)";
      ringRef.current.style.background = "rgba(123,92,250,0.1)";
    };
    const onLeaveLink = () => {
      if (!ringRef.current) return;
      ringRef.current.style.transform = "scale(1)";
      ringRef.current.style.borderColor = "rgba(255,255,255,0.5)";
      ringRef.current.style.background = "transparent";
    };

    const addListeners = () => {
      document.querySelectorAll("a, button, [data-cursor]").forEach((el) => {
        el.addEventListener("mouseenter", onEnterLink);
        el.addEventListener("mouseleave", onLeaveLink);
      });
    };

    window.addEventListener("mousemove", moveCursor, { passive: true });
    addListeners();

    const observer = new MutationObserver(addListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.body.classList.remove("custom-cursor");
      observer.disconnect();
    };
  }, [cursorX, cursorY, dotX, dotY]);

  return (
    <>
      {/* Ring */}
      <motion.div
        ref={ringRef}
        style={{
          position: "fixed",
          left: smoothX,
          top: smoothY,
          width: 40,
          height: 40,
          borderRadius: "50%",
          border: "1.5px solid rgba(255,255,255,0.5)",
          pointerEvents: "none",
          zIndex: 99999,
          transition: "transform 0.3s cubic-bezier(0.34,1.56,0.64,1), border-color 0.2s, background 0.2s",
          mixBlendMode: "difference",
        }}
      />
      {/* Dot */}
      <motion.div
        style={{
          position: "fixed",
          left: dotX,
          top: dotY,
          width: 8,
          height: 8,
          borderRadius: "50%",
          background: "var(--accent)",
          pointerEvents: "none",
          zIndex: 99999,
          boxShadow: "0 0 10px var(--accent-glow)",
        }}
      />
    </>
  );
}
