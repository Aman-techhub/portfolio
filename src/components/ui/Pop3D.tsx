"use client";
import { motion } from "framer-motion";
import { ReactNode } from "react";

interface Pop3DProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
}

export default function Pop3D({ children, delay = 0, className = "", style = {} }: Pop3DProps) {
  return (
    <div style={{ perspective: "1200px" }}>
      <motion.div
        initial={{ opacity: 0, y: 55, rotateX: 10, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] }}
        className={className}
        style={{ transformStyle: "preserve-3d", ...style }}
      >
        {children}
      </motion.div>
    </div>
  );
}
