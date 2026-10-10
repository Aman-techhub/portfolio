"use client";

import { ArrowRight, Database, Globe, Server, ShieldCheck, Sparkles } from "lucide-react";

interface BackendDeploymentProps {
  backend: {
    runtime: string;
    routes: string[];
    persistence: string;
    authentication: string;
    aiProvider: string;
    frontendConfig: string;
    deploymentPath: { label: string; detail: string; kind: "client" | "api" | "data" | "external" }[];
    renderUrl?: string;
  };
  color: string;
}

const icons = {
  client: Globe,
  api: Server,
  data: Database,
  external: Sparkles,
};

export default function BackendDeployment({ backend, color }: BackendDeploymentProps) {
  return (
    <div className="card p-6 md:p-8 rounded-3xl">
      <div className="flex items-start justify-between gap-4 mb-2">
        <h2 className="text-xl md:text-2xl font-bold flex items-center gap-2">
          <Server size={22} style={{ color }} />
          <span>Backend Engineering & Deployment</span>
        </h2>
        <span className="verified-badge"><ShieldCheck size={14} /> Verified from source</span>
      </div>
      <p className="text-sm leading-relaxed max-w-3xl mb-7" style={{ color: "var(--text-secondary)" }}>
        The backend is a separate Node.js and Express application. It connects to MongoDB at startup, exposes authentication and interview routes, and delegates report generation to an external AI provider.
      </p>

      <div className="deployment-flow" aria-label="Verified deployment architecture">
        {backend.deploymentPath.slice(0, 2).map((node, index) => {
          const Icon = icons[node.kind];
          return (
            <div className="deployment-flow-item" key={node.label}>
              <div className="deployment-node" style={{ borderColor: `${color}55` }}>
                <Icon size={18} style={{ color }} />
                <strong>{node.label}</strong>
                <span>{node.detail}</span>
              </div>
              {index < backend.deploymentPath.length - 1 && <ArrowRight className="deployment-arrow" size={17} style={{ color }} aria-hidden="true" />}
            </div>
          );
        })}
        <div className="deployment-branch">
          <span className="deployment-branch-label">Backend dependencies</span>
          <div className="deployment-branch-nodes">
            {backend.deploymentPath.slice(2).map((node) => {
              const Icon = icons[node.kind];
              return (
                <div className="deployment-node" style={{ borderColor: `${color}55` }} key={node.label}>
                  <Icon size={18} style={{ color }} />
                  <strong>{node.label}</strong>
                  <span>{node.detail}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="backend-facts">
        <div>
          <h3>Application boundary</h3>
          <p>{backend.runtime}. Routes are mounted at {backend.routes.map((route, index) => <span key={route}>{index > 0 ? ", " : ""}<code>{route}</code></span>)}.</p>
        </div>
        <div>
          <h3>Persistence and AI</h3>
          <p>{backend.persistence} {backend.aiProvider}</p>
        </div>
        <div>
          <h3>Authentication</h3>
          <p>{backend.authentication}</p>
        </div>
        <div>
          <h3>Frontend and deployment configuration</h3>
          <p>{backend.frontendConfig}</p>
          {backend.renderUrl && (
            <a className="deployment-link" href={backend.renderUrl} target="_blank" rel="noopener noreferrer">
              Render service URL
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
