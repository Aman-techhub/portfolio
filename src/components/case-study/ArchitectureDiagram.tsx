"use client";

import { motion } from "framer-motion";
import {
  Database,
  Globe,
  Lock,
  Server,
  Smartphone,
  Cpu,
  type LucideIcon,
} from "lucide-react";

interface ArchitectureDiagramProps {
  architecture: {
    nodes: {
      id: string;
      label: string;
      subtext: string;
      category: "client" | "api" | "auth" | "db" | "ai" | "service";
    }[];
    connections: { from: string; to: string; label: string }[];
    explanation: string;
  };
  color: string;
}

const nodeIcons: Record<string, LucideIcon> = {
  client: Smartphone,
  api: Server,
  auth: Lock,
  db: Database,
  ai: Cpu,
  service: Globe,
};

const nodeWidth = 228;
const nodeHeight = 72;
const canvasWidth = 760;
const centerX = canvasWidth / 2;

function getLayout(nodes: ArchitectureDiagramProps["architecture"]["nodes"]) {
  const bottomNodes = nodes.filter((node) => ["db", "ai", "service"].includes(node.category));
  const positions: Record<string, { x: number; y: number }> = {};
  const primary = nodes.filter((node) => !bottomNodes.includes(node));
  const primaryY = [34, 142, 250];

  primary.forEach((node, index) => {
    positions[node.id] = {
      x: centerX - nodeWidth / 2,
      y: primaryY[Math.min(index, primaryY.length - 1)],
    };
  });

  const bottomGap = 24;
  const bottomWidth = bottomNodes.length * nodeWidth + Math.max(0, bottomNodes.length - 1) * bottomGap;
  bottomNodes.forEach((node, index) => {
    positions[node.id] = {
      x: centerX - bottomWidth / 2 + index * (nodeWidth + bottomGap),
      y: 390,
    };
  });

  return { positions, height: bottomNodes.length ? 500 : 340 };
}

function compactLabel(label: string) {
  return label
    .replace(/^\d+\.\s*/, "")
    .replace("HTTP Request + ******", "HTTP request")
    .replace("Authorized Context", "Authorized context")
    .replace("Evaluate Candidate Response", "Evaluate response")
    .replace("Return Structured Evaluation", "Return evaluation")
    .replace("Save Scorecard Document", "Save scorecard")
    .replace("Return Scorecard JSON to Client", "Return scorecard");
}

export default function ArchitectureDiagram({ architecture, color }: ArchitectureDiagramProps) {
  const { positions, height } = getLayout(architecture.nodes);

  return (
    <div className="card p-6 md:p-8 rounded-3xl relative">
      <div className="relative z-10">
        <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
          <Server size={20} style={{ color }} />
          <span>System Architecture & Component Topology</span>
        </h3>
        <p className="text-sm mb-7 leading-relaxed max-w-3xl" style={{ color: "var(--text-secondary)" }}>
          {architecture.explanation}
        </p>

        <div className="architecture-canvas rounded-2xl border" style={{ borderColor: "var(--border-faint)", background: "rgba(3,2,13,0.58)" }}>
          <svg
            viewBox={`0 0 ${canvasWidth} ${height}`}
            role="img"
            aria-label="Connected system architecture diagram"
            className="architecture-svg"
          >
            <defs>
              <marker id="architecture-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M0,0 L8,4 L0,8 Z" fill={color} />
              </marker>
            </defs>

            <text x="24" y="24" className="architecture-layer-label">APPLICATION FLOW</text>
            <text x="24" y="380" className="architecture-layer-label">PERSISTENCE & EXTERNAL SERVICES</text>

            {architecture.connections.map((connection, index) => {
              const from = positions[connection.from];
              const to = positions[connection.to];
              if (!from || !to) return null;

              const fromCenter = { x: from.x + nodeWidth / 2, y: from.y + nodeHeight / 2 };
              const toCenter = { x: to.x + nodeWidth / 2, y: to.y + nodeHeight / 2 };
              const isDown = to.y > from.y;
              const start = isDown
                ? { x: fromCenter.x, y: from.y + nodeHeight }
                : { x: from.x + nodeWidth, y: fromCenter.y };
              const end = isDown
                ? { x: toCenter.x, y: to.y }
                : { x: to.x + nodeWidth, y: toCenter.y };
              const isBranch = Math.abs(start.x - end.x) > 4 || !isDown;
              const path = isDown
                ? `M ${start.x} ${start.y} C ${start.x} ${(start.y + end.y) / 2}, ${end.x} ${(start.y + end.y) / 2}, ${end.x} ${end.y}`
                : `M ${start.x} ${start.y} C ${canvasWidth - 70} ${start.y}, ${canvasWidth - 70} ${end.y}, ${end.x} ${end.y}`;
              const labelX = (start.x + end.x) / 2 + (isBranch ? 0 : 10);
              const labelY = (start.y + end.y) / 2 + (index % 2 === 0 ? -8 : 14);

              return (
                <g key={`${connection.from}-${connection.to}-${index}`}>
                  <path
                    d={path}
                    fill="none"
                    stroke={color}
                    strokeOpacity="0.72"
                    strokeWidth="2"
                    strokeDasharray={isDown ? undefined : "6 5"}
                    markerEnd="url(#architecture-arrow)"
                  />
                  <text x={labelX} y={labelY} textAnchor={isBranch ? "middle" : "start"} className="architecture-edge-label">
                    {compactLabel(connection.label)}
                  </text>
                </g>
              );
            })}

            {architecture.nodes.map((node, index) => {
              const position = positions[node.id];
              const Icon = nodeIcons[node.category] ?? Server;
              return (
                <motion.g key={node.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.08 }}>
                  <rect x={position.x} y={position.y} width={nodeWidth} height={nodeHeight} rx="14" fill="rgba(15,14,36,0.98)" stroke={color} strokeOpacity="0.55" />
                  <circle cx={position.x + 25} cy={position.y + 25} r="14" fill={`${color}22`} stroke={color} strokeOpacity="0.5" />
                  <foreignObject x={position.x + 15} y={position.y + 15} width="20" height="20">
                    <Icon size={18} color={color} />
                  </foreignObject>
                  <text x={position.x + 48} y={position.y + 27} className="architecture-node-title">{node.label}</text>
                  <text x={position.x + 15} y={position.y + 54} className="architecture-node-subtext">{node.subtext}</text>
                </motion.g>
              );
            })}
          </svg>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] font-mono" style={{ color: "var(--text-muted)" }}>
          <span className="inline-flex items-center gap-2">
            <span className="architecture-legend-line" style={{ background: color }} />
            Request / execution path
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="architecture-legend-line architecture-legend-line-dashed" style={{ background: color }} />
            Return path
          </span>
        </div>
      </div>
    </div>
  );
}
