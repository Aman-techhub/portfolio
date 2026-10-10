"use client";

import { useState } from "react";
import { Lock, Code, Check, Copy, ArrowRight, Smartphone, Server, Cpu, Database, type LucideIcon } from "lucide-react";
import { ApiEndpointItem } from "@/lib/case-studies";

interface ApiFlowDocProps {
  flows: ApiEndpointItem[];
  color: string;
}

const methodColors: Record<string, { bg: string; text: string; border: string }> = {
  GET: { bg: "rgba(16,185,129,0.15)", text: "#34D399", border: "rgba(16,185,129,0.3)" },
  POST: { bg: "rgba(59,130,246,0.15)", text: "#60A5FA", border: "rgba(59,130,246,0.3)" },
  PUT: { bg: "rgba(245,158,11,0.15)", text: "#FBBF24", border: "rgba(245,158,11,0.3)" },
  DELETE: { bg: "rgba(239,68,68,0.15)", text: "#F87171", border: "rgba(239,68,68,0.3)" },
  SOCKET: { bg: "rgba(123,92,250,0.15)", text: "#A78BFA", border: "rgba(123,92,250,0.3)" },
};

const stages: { label: string; detail: string; icon: LucideIcon }[] = [
  { label: "Client", detail: "Request payload", icon: Smartphone },
  { label: "API route", detail: "HTTP / socket", icon: Server },
  { label: "Domain logic", detail: "Validate & process", icon: Cpu },
  { label: "Data layer", detail: "Persist / retrieve", icon: Database },
];

function CodeSnippet({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group rounded-xl overflow-hidden my-2 font-mono text-xs" style={{ background: "#050414", border: "1px solid var(--border-base)" }}>
      <button
        onClick={copy}
        className="absolute top-2 right-2 p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-all"
        style={{ background: "var(--accent-subtle)", color: copied ? "#34D399" : "var(--text-secondary)" }}
        title="Copy code"
        aria-label="Copy code sample"
      >
        {copied ? <Check size={14} /> : <Copy size={14} />}
      </button>
      <pre className="p-3.5 overflow-x-auto leading-relaxed" style={{ color: "var(--text-secondary)" }}><code>{code}</code></pre>
    </div>
  );
}

export default function ApiFlowDoc({ flows, color }: ApiFlowDocProps) {
  return (
    <div className="card p-6 md:p-8 rounded-3xl">
      <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
        <Code size={20} style={{ color }} />
        <span>Verified API & Data Flow Architecture</span>
      </h3>
      <p className="text-sm mb-7 leading-relaxed max-w-3xl" style={{ color: "var(--text-secondary)" }}>
        Actual HTTP endpoints, WebSocket event channels, and data payload specifications implemented in the application.
      </p>

      <div className="api-flow-map rounded-2xl border p-4 md:p-5 mb-8" style={{ borderColor: "var(--border-faint)", background: "rgba(3,2,13,0.5)" }}>
        <div className="text-[11px] font-mono uppercase tracking-wider mb-4" style={{ color: "var(--accent-light)" }}>Request lifecycle</div>
        <div className="api-flow-stages">
          {stages.map(({ label, detail, icon: Icon }, index) => (
            <div className="api-flow-stage-wrap" key={label}>
              <div className="api-flow-stage" style={{ borderColor: `${color}55` }}>
                <Icon size={17} style={{ color }} />
                <span className="font-semibold text-xs">{label}</span>
                <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>{detail}</span>
              </div>
              {index < stages.length - 1 && <ArrowRight className="api-flow-arrow" size={16} style={{ color }} aria-hidden="true" />}
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-7">
        {flows.map((api, idx) => {
          const style = methodColors[api.method] || methodColors.GET;
          return (
            <div key={`${api.endpoint}-${idx}`} className="p-5 md:p-6 rounded-2xl border" style={{ background: "rgba(123,92,250,0.03)", borderColor: "var(--border-base)" }}>
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <span className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold tracking-wider" style={{ background: style.bg, color: style.text, border: `1px solid ${style.border}` }}>{api.method}</span>
                <span className="font-mono text-sm font-semibold break-all" style={{ color: "var(--text-primary)" }}>{api.endpoint}</span>
                {api.authRequired && (
                  <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full flex items-center gap-1 sm:ml-auto" style={{ background: "rgba(245,158,11,0.15)", color: "#FBBF24", border: "1px solid rgba(245,158,11,0.3)" }}>
                    <Lock size={12} /> Auth Required
                  </span>
                )}
              </div>
              <p className="text-xs md:text-sm mb-4 leading-relaxed" style={{ color: "var(--text-secondary)" }}>{api.description}</p>
              {api.requestBody && (
                <div>
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-wider" style={{ color: "var(--accent-light)" }}>Request Payload Example:</span>
                  <CodeSnippet code={api.requestBody} />
                </div>
              )}
              {api.responseSample && (
                <div>
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-wider" style={{ color: "#34D399" }}>Response Payload Example:</span>
                  <CodeSnippet code={api.responseSample} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
