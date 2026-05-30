"use client";

import { useState } from "react";
import { Terminal, Globe, Layers, ShieldAlert, GitPullRequest, ArrowRight, Cpu, Server, Database } from "lucide-react";

const GithubIcon = ({ size = 16 }: { size?: number }) => (
  <svg className="shrink-0" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);


interface ArchNode {
  title: string;
  role: string;
  config: string;
  benefits: string[];
}

export default function Projects() {
  const [activeArchPart, setActiveArchPart] = useState<string>("ingress");

  const architectureDetails: Record<string, ArchNode> = {
    ingress: {
      title: "Nginx Ingress Controller",
      role: "Secure Routing & Load Balancing",
      config: "k8s/ingress.yaml",
      benefits: [
        "Handles SSL/TLS certificate termination seamlessly",
        "Routes incoming HTTPS traffic to appropriate frontend and backend services",
        "Acts as a highly available, reverse proxy load-balancer"
      ]
    },
    frontend: {
      title: "React.js Frontend Tier",
      role: "Stateless UI Deployment",
      config: "k8s/frontend-deployment.yaml",
      benefits: [
        "Containerized using optimized multi-stage Docker build (Alpine base)",
        "Runs on multiple replicated Pods for load resilience",
        "Configured with readiness and liveness probes for self-healing"
      ]
    },
    backend: {
      title: "Node.js API Services",
      role: "Business Logic & Middleware",
      config: "k8s/backend-deployment.yaml",
      benefits: [
        "Express API containerized and scaled dynamically",
        "Accesses environment configurations securely via Kubernetes Secrets",
        "Communicates internally over isolated ClusterIP network services"
      ]
    },
    database: {
      title: "MongoDB StatefulSet",
      role: "Persistent Storage & Database Replica",
      config: "k8s/mongodb-statefulset.yaml",
      benefits: [
        "Configured with Persistent Volume Claims (PVC) mapping to Azure Disks",
        "StatefulSet architecture guarantees unique network identities",
        "Ensures zero data loss during pod re-scheduling or scaling operations"
      ]
    },
    hpa: {
      title: "Horizontal Pod Autoscaler (HPA)",
      role: "Dynamic Elastic Scaling",
      config: "k8s/hpa-rules.yaml",
      benefits: [
        "Monitors CPU and Memory utilization across all pods in real-time",
        "Scales pods up automatically from 2 to 10 instances under peak load",
        "Scales back down automatically to optimize Azure cloud expenditures"
      ]
    }
  };

  return (
    <section id="projects" className="py-24 bg-cyber-dark relative border-b border-gray-900 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-azure/5 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Featured <span className="text-azure">Cloud Deployments</span>
          </h2>
          <div className="h-1 w-20 bg-azure mx-auto my-4 rounded-full" />
          <p className="text-gray-400">
            A deep-dive walkthrough of my principal technical release, demonstrating complete multi-tier systems orchestration on production cloud infrastructures.
          </p>
        </div>

        {/* Project Card */}
        <div className="glass-panel p-6 sm:p-8 rounded-xl border border-azure/20 shadow-2xl relative overflow-hidden mb-12">
          {/* Top highlight indicator */}
          <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-azure via-cyan-400 to-azure shadow-[0_0_12px_#0078d4]" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Project Details */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              <div>
                <span className="px-2.5 py-1 rounded bg-azure/10 border border-azure/25 text-azure font-mono text-[10px] uppercase font-bold tracking-wider">
                  Azure AKS Production Release
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-white mt-2.5">
                  Three-Tier Web Application Orchestrated on Kubernetes
                </h3>
              </div>

              <p className="text-sm text-gray-400 leading-relaxed">
                Authored optimized Docker configurations to containerize a full-stack React.js client interface, Node.js API services, and MongoDB databases. Built robust YAML deployment specifications and provisioned fully managed Azure AKS clusters using custom Terraform automation files.
              </p>

              {/* Specs Grid */}
              <div className="grid grid-cols-2 gap-4 font-mono text-xs text-gray-300">
                <div className="flex gap-2">
                  <span className="text-azure font-bold">✓</span>
                  <span>AKS Kubernetes</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-azure font-bold">✓</span>
                  <span>Azure ACR Registry</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-azure font-bold">✓</span>
                  <span>Terraform IaC</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-azure font-bold">✓</span>
                  <span>GitHub Actions CI/CD</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-azure font-bold">✓</span>
                  <span>Docker Containers</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-azure font-bold">✓</span>
                  <span>Prometheus Mon.</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4 mt-2">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-azure rounded-md hover:bg-azure-hover transition-all shadow-[0_0_10px_rgba(0,120,212,0.2)]"
                >
                  <Globe size={14} />
                  <span>Request Live Demo</span>
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-gray-300 border border-gray-700 hover:bg-white/5 rounded-md transition-all"
                >
                  <GithubIcon size={14} />
                  <span>GitHub Repository</span>
                </a>
              </div>
            </div>

            {/* Interactive Architecture Board */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="bg-black/55 rounded-xl border border-gray-800 p-5 shadow-inner">
                <div className="text-center text-xs font-mono text-gray-500 mb-4 uppercase tracking-wider">
                  Interactive Systems Architecture (Click nodes to inspect config)
                </div>

                {/* SVG Rendered Board */}
                <div className="w-full h-64 relative flex items-center justify-center bg-terminal/45 border border-gray-900 rounded-lg p-4 select-none">
                  <svg className="w-full h-full" viewBox="0 0 600 300" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* SVG Connector Lines */}
                    {/* Ingress to Frontend */}
                    <path d="M100 150 H180" stroke="#0078d4" strokeWidth="2" strokeDasharray="5,5" className="animate-connect" />
                    {/* Frontend to Backend */}
                    <path d="M280 100 H320" stroke="#0078d4" strokeWidth="2" />
                    <path d="M280 200 H320" stroke="#0078d4" strokeWidth="2" />
                    {/* Backend to DB */}
                    <path d="M420 150 H480" stroke="#0078d4" strokeWidth="2" />

                    {/* HPA Monitor links */}
                    <path d="M230 100 V40 H370 V150" stroke="rgba(0, 120, 212, 0.2)" strokeWidth="1.5" />

                    {/* Nodes clickable hitboxes */}
                    {/* Node 1: Ingress */}
                    <g onClick={() => setActiveArchPart("ingress")} className="cursor-pointer group">
                      <rect x="20" y="110" width="80" height="80" rx="10" fill={activeArchPart === "ingress" ? "rgba(0, 120, 212, 0.25)" : "rgba(13, 18, 30, 0.7)"} stroke={activeArchPart === "ingress" ? "#0078d4" : "rgba(0, 120, 212, 0.3)"} strokeWidth="2" className="transition-all duration-300" />
                      <text x="60" y="145" textAnchor="middle" fill="#fff" className="font-semibold text-xs">INGRESS</text>
                      <text x="60" y="165" textAnchor="middle" fill="#0078d4" className="font-mono text-[9px]">Proxy Controller</text>
                    </g>

                    {/* Node 2: Frontend Replication */}
                    <g onClick={() => setActiveArchPart("frontend")} className="cursor-pointer group">
                      <rect x="180" y="60" width="100" height="180" rx="10" fill={activeArchPart === "frontend" ? "rgba(0, 120, 212, 0.25)" : "rgba(13, 18, 30, 0.7)"} stroke={activeArchPart === "frontend" ? "#0078d4" : "rgba(0, 120, 212, 0.3)"} strokeWidth="2" className="transition-all duration-300" />
                      <text x="230" y="110" textAnchor="middle" fill="#fff" className="font-semibold text-xs">FRONTEND</text>
                      <rect x="195" y="130" width="70" height="30" rx="4" fill="rgba(0, 120, 212, 0.15)" stroke="#0078d4" strokeWidth="1" />
                      <text x="230" y="148" textAnchor="middle" fill="#0078d4" className="font-mono text-[9px]">React Pod (x3)</text>
                      <text x="230" y="210" textAnchor="middle" fill="rgba(255,255,255,0.4)" className="font-mono text-[8px]">Client Layer</text>
                    </g>

                    {/* Node 3: Backend API Replication */}
                    <g onClick={() => setActiveArchPart("backend")} className="cursor-pointer group">
                      <rect x="320" y="60" width="100" height="180" rx="10" fill={activeArchPart === "backend" ? "rgba(0, 120, 212, 0.25)" : "rgba(13, 18, 30, 0.7)"} stroke={activeArchPart === "backend" ? "#0078d4" : "rgba(0, 120, 212, 0.3)"} strokeWidth="2" className="transition-all duration-300" />
                      <text x="370" y="110" textAnchor="middle" fill="#fff" className="font-semibold text-xs">BACKEND API</text>
                      <rect x="335" y="130" width="70" height="30" rx="4" fill="rgba(0, 120, 212, 0.15)" stroke="#0078d4" strokeWidth="1" />
                      <text x="370" y="148" textAnchor="middle" fill="#0078d4" className="font-mono text-[9px]">Node.js Pod (x3)</text>
                      <text x="370" y="210" textAnchor="middle" fill="rgba(255,255,255,0.4)" className="font-mono text-[8px]">Express Router</text>
                    </g>

                    {/* Node 4: Stateful database */}
                    <g onClick={() => setActiveArchPart("database")} className="cursor-pointer group">
                      <rect x="480" y="110" width="100" height="80" rx="10" fill={activeArchPart === "database" ? "rgba(0, 120, 212, 0.25)" : "rgba(13, 18, 30, 0.7)"} stroke={activeArchPart === "database" ? "#0078d4" : "rgba(0, 120, 212, 0.3)"} strokeWidth="2" className="transition-all duration-300" />
                      <text x="530" y="145" textAnchor="middle" fill="#fff" className="font-semibold text-xs">MONGODB</text>
                      <text x="530" y="165" textAnchor="middle" fill="#0078d4" className="font-mono text-[9px]">Stateful Set (PVC)</text>
                    </g>

                    {/* Node 5: Autoscaling controller */}
                    <g onClick={() => setActiveArchPart("hpa")} className="cursor-pointer group">
                      <rect x="220" y="15" width="150" height="30" rx="6" fill={activeArchPart === "hpa" ? "rgba(0, 120, 212, 0.25)" : "rgba(13, 18, 30, 0.7)"} stroke={activeArchPart === "hpa" ? "#0078d4" : "rgba(0, 120, 212, 0.2)"} strokeWidth="1.5" className="transition-all duration-300" />
                      <text x="295" y="34" textAnchor="middle" fill="#fff" className="font-mono text-[10px]">Autoscaling (HPA Controller)</text>
                    </g>
                  </svg>
                </div>
              </div>

              {/* Dynamic Architecture Inspector Panel */}
              <div className="glass-panel p-5 rounded-xl border-l-4 border-l-azure border-azure/20">
                <div className="flex items-center gap-2 mb-3">
                  {activeArchPart === "ingress" && <Globe size={18} className="text-azure" />}
                  {activeArchPart === "frontend" && <Layers size={18} className="text-azure" />}
                  {activeArchPart === "backend" && <Cpu size={18} className="text-azure" />}
                  {activeArchPart === "database" && <Database size={18} className="text-azure" />}
                  {activeArchPart === "hpa" && <Server size={18} className="text-azure" />}

                  <div>
                    <h4 className="font-bold text-white leading-tight">
                      {architectureDetails[activeArchPart].title}
                    </h4>
                    <p className="text-[10px] text-azure font-mono uppercase tracking-wider mt-0.5">
                      {architectureDetails[activeArchPart].role}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="text-[10px] text-gray-500 uppercase tracking-wide font-mono">Target K8s Manifest</div>
                    <div className="bg-black/40 p-2 rounded font-mono text-[10px] text-emerald-400 mt-1 select-all border border-gray-900">
                      $ cat {architectureDetails[activeArchPart].config}
                    </div>
                  </div>

                  <ul className="space-y-1.5">
                    {architectureDetails[activeArchPart].benefits.map((b, i) => (
                      <li key={i} className="text-xs text-gray-300 flex items-start gap-1.5">
                        <span className="text-azure mt-0.5">➔</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
