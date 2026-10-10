"use client";
import { motion } from "framer-motion";
import { Server, Database, Cpu, Lock, Smartphone, Globe, ArrowRight } from "lucide-react";

interface ArchitectureDiagramProps {
  architecture: {
    nodes: { id: string; label: string; subtext: string; category: "client" | "api" | "auth" | "db" | "ai" | "service" }[];
    connections: { from: string; to: string; label: string }[];
    explanation: string;
  };
  color: string;
}

const nodeIcons: Record<string, any> = {
  client: Smartphone,
  api: Server,
  auth: Lock,
  db: Database,
  ai: Cpu,
  service: Globe,
};

export default function ArchitectureDiagram({ architecture, color }: ArchitectureDiagramProps) {
  return (
    <div className="card p-6 md:p-8 rounded-3xl relative overflow-hidden">
      {/* Background ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${color}25 0%, transparent 70%)`,
        }}
      />

      <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
        <Server size={20} style={{ color }} />
        <span>System Architecture & Component Topology</span>
      </h3>
      <p className="text-sm mb-8 leading-relaxed" style={{ color: "var(--text-secondary)" }}>
        {architecture.explanation}
      </p>

      {/* Nodes grid layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {architecture.nodes.map((node, i) => {
          const Icon = nodeIcons[node.category] || Server;
          return (
            <motion.div
              key={node.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-4 rounded-2xl border relative flex items-start gap-3 transition-all duration-300 hover:border-[var(--accent)]"
              style={{
                background: "rgba(123,92,250,0.04)",
                borderColor: "var(--border-base)",
              }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
                style={{
                  background: `${color}18`,
                  color: color,
                  border: `1px solid ${color}35`,
                }}
              >
                <Icon size={18} />
              </div>
              <div className="overflow-hidden">
                <div className="font-semibold text-sm truncate" style={{ color: "var(--text-primary)" }}>
                  {node.label}
                </div>
                <div className="text-xs font-mono truncate" style={{ color: "var(--text-muted)" }}>
                  {node.subtext}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Connection Flow List */}
      <div className="p-4 md:p-5 rounded-2xl border" style={{ background: "rgba(3,2,13,0.5)", borderColor: "var(--border-faint)" }}>
        <h4 className="text-xs font-mono uppercase tracking-wider mb-3" style={{ color: "var(--accent-light)" }}>
          Data Flow Execution Pipeline
        </h4>
        <div className="space-y-2.5">
          {architecture.connections.map((conn, idx) => (
            <div key={idx} className="flex items-center gap-2 text-xs md:text-sm font-mono flex-wrap">
              <span className="px-2 py-0.5 rounded font-bold" style={{ background: "rgba(123,92,250,0.15)", color: "var(--accent-light)" }}>
                {conn.from}
              </span>
              <ArrowRight size={13} style={{ color: "var(--text-muted)" }} />
              <span className="px-2 py-0.5 rounded font-bold" style={{ background: "rgba(59,130,246,0.15)", color: "#60A5FA" }}>
                {conn.to}
              </span>
              <span className="text-xs ml-auto" style={{ color: "var(--text-secondary)" }}>
                {conn.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
