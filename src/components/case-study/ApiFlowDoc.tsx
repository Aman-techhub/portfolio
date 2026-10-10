"use client";
import { useState } from "react";
import { Lock, Code, Check, Copy } from "lucide-react";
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

function CodeSnippet({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(code);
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
      >
        {copied ? <Check size={14} /> : <Copy size={14} />}
      </button>
      <pre className="p-3.5 overflow-x-auto leading-relaxed" style={{ color: "var(--text-secondary)" }}>
        <code>{code}</code>
      </pre>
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
      <p className="text-sm mb-6" style={{ color: "var(--text-secondary)" }}>
        Actual HTTP endpoints, WebSocket event channels, and data payload specifications implemented in the application.
      </p>

      <div className="space-y-6">
        {flows.map((api, idx) => {
          const style = methodColors[api.method] || methodColors.GET;
          return (
            <div
              key={idx}
              className="p-5 rounded-2xl border transition-all duration-300"
              style={{ background: "rgba(123,92,250,0.03)", borderColor: "var(--border-base)" }}
            >
              {/* Endpoint Header */}
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <span
                  className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold tracking-wider"
                  style={{ background: style.bg, color: style.text, border: `1px solid ${style.border}` }}
                >
                  {api.method}
                </span>
                <span className="font-mono text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
                  {api.endpoint}
                </span>
                {api.authRequired && (
                  <span className="ml-auto text-[11px] font-mono px-2.5 py-0.5 rounded-full flex items-center gap-1"
                    style={{ background: "rgba(245,158,11,0.15)", color: "#FBBF24", border: "1px solid rgba(245,158,11,0.3)" }}>
                    <Lock size={12} /> Auth Required
                  </span>
                )}
              </div>

              <p className="text-xs md:text-sm mb-3" style={{ color: "var(--text-secondary)" }}>
                {api.description}
              </p>

              {/* Payload blocks */}
              {api.requestBody && (
                <div>
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-wider" style={{ color: "var(--accent-light)" }}>
                    Request Payload Example:
                  </span>
                  <CodeSnippet code={api.requestBody} />
                </div>
              )}

              {api.responseSample && (
                <div>
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-wider" style={{ color: "#34D399" }}>
                    Response Payload Example:
                  </span>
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
