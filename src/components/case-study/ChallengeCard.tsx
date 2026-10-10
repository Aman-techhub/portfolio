"use client";
import { motion } from "framer-motion";
import { AlertTriangle, ShieldCheck, Wrench, CheckCircle2 } from "lucide-react";
import { ChallengeItem } from "@/lib/case-studies";

interface ChallengeCardProps {
  challenge: ChallengeItem;
  index: number;
  color: string;
}

export default function ChallengeCard({ challenge, index, color }: ChallengeCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="card p-6 rounded-2xl relative overflow-hidden flex flex-col justify-between"
    >
      <div>
        {/* Title */}
        <div className="flex items-center gap-2.5 mb-4">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center font-mono font-bold text-xs shrink-0"
            style={{ background: `${color}20`, color, border: `1px solid ${color}40` }}
          >
            0{index + 1}
          </div>
          <h4 className="font-bold text-base md:text-lg" style={{ color: "var(--text-primary)" }}>
            {challenge.title}
          </h4>
        </div>

        {/* Breakdown grid */}
        <div className="space-y-3.5 text-xs md:text-sm">
          {/* Problem */}
          <div className="p-3.5 rounded-xl border" style={{ background: "rgba(239,68,68,0.05)", borderColor: "rgba(239,68,68,0.2)" }}>
            <div className="flex items-center gap-1.5 font-semibold font-mono text-xs uppercase mb-1" style={{ color: "#F87171" }}>
              <AlertTriangle size={14} />
              <span>The Problem</span>
            </div>
            <p style={{ color: "var(--text-secondary)" }}>{challenge.problem}</p>
          </div>

          {/* Impact */}
          <div className="p-3.5 rounded-xl border" style={{ background: "rgba(245,158,11,0.05)", borderColor: "rgba(245,158,11,0.2)" }}>
            <div className="flex items-center gap-1.5 font-semibold font-mono text-xs uppercase mb-1" style={{ color: "#FBBF24" }}>
              <ShieldCheck size={14} />
              <span>Why It Mattered</span>
            </div>
            <p style={{ color: "var(--text-secondary)" }}>{challenge.whyItMattered}</p>
          </div>

          {/* Solution */}
          <div className="p-3.5 rounded-xl border" style={{ background: "rgba(123,92,250,0.05)", borderColor: "rgba(123,92,250,0.2)" }}>
            <div className="flex items-center gap-1.5 font-semibold font-mono text-xs uppercase mb-1" style={{ color: "var(--accent-light)" }}>
              <Wrench size={14} />
              <span>Implemented Engineering Solution</span>
            </div>
            <p style={{ color: "var(--text-secondary)" }}>{challenge.solution}</p>
          </div>
        </div>
      </div>

      {/* Result */}
      <div className="mt-4 pt-3 border-t flex items-center gap-2 text-xs font-mono" style={{ borderColor: "var(--border-faint)", color: "#34D399" }}>
        <CheckCircle2 size={15} />
        <span><strong className="font-semibold text-white">Result:</strong> {challenge.result}</span>
      </div>
    </motion.div>
  );
}
