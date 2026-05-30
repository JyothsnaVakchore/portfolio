"use client";

import { useState, useEffect } from "react";
import { Play, CheckCircle2, AlertCircle, Terminal, Cloud, ShieldCheck, GitBranch, Settings, Box, BarChart4, Server } from "lucide-react";

interface PipelineStage {
  id: number;
  name: string;
  sub: string;
  icon: React.ReactNode;
  status: "idle" | "running" | "success";
  cmd: string;
  details: string[];
}

export default function PipelineSimulator() {
  const [isRunning, setIsRunning] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1);
  const [selectedStage, setSelectedStage] = useState<number>(0);
  const [logMessages, setLogMessages] = useState<string[]>(["Simulator idle. Click 'Execute Pipeline' to begin."]);

  const initialStages: PipelineStage[] = [
    {
      id: 0,
      name: "Developer Commit",
      sub: "Git Push Trigger",
      icon: <GitBranch size={20} />,
      status: "idle",
      cmd: "git commit -m 'feat: deploy three-tier app' && git push origin main",
      details: [
        "Repository: portfolio-three-tier",
        "Branch Strategy: GitFlow / Feature branching",
        "Commit hash: a9f8e4b (main)",
        "Webhook triggered: GitHub push event"
      ]
    },
    {
      id: 1,
      name: "GitHub Repository",
      sub: "Version Control",
      icon: <Settings size={20} />,
      status: "idle",
      cmd: "gh repo view --web",
      details: [
        "Branch protection policies verified",
        "Pull Request reviews completed & signed",
        "Pre-commit hooks verified linting/formatting",
        "Secure tokens and credentials audited"
      ]
    },
    {
      id: 2,
      name: "Azure YAML Pipeline",
      sub: "CI Automation",
      icon: <Terminal size={20} />,
      status: "idle",
      cmd: "az pipelines build queue --definition-name app-ci",
      details: [
        "Agent Pool: Hosted Ubuntu-latest",
        "Running Maven/NPM unit tests...",
        "Executing static code analysis (SonarQube)...",
        "Build Artifact generated successfully"
      ]
    },
    {
      id: 3,
      name: "Docker Build",
      sub: "Containerization",
      icon: <Box size={20} />,
      status: "idle",
      cmd: "docker build -t jyothsna.azurecr.io/app:v1.0 .",
      details: [
        "Dockerfile loaded: Multi-stage build optimization",
        "Linting Dockerfile with Hadolint: 0 warnings",
        "Image size reduced: Alpine base layer utilized",
        "Vulnerability scan (Trivy): 0 critical alerts"
      ]
    },
    {
      id: 4,
      name: "Azure ACR Registry",
      sub: "Image Publishing",
      icon: <Server size={20} />,
      status: "idle",
      cmd: "docker push jyothsna.azurecr.io/app:v1.0",
      details: [
        "Authenticating with Service Principal credentials...",
        "Pushing layer: node:18-alpine (cached)",
        "Pushing custom application layers...",
        "ACR digest: sha256:7bde18a3ea23ef8 (Tagged: v1.0)"
      ]
    },
    {
      id: 5,
      name: "Kubernetes AKS",
      sub: "AKS Orchestration",
      icon: <Cloud size={20} />,
      status: "idle",
      cmd: "kubectl apply -f k8s/deployment.yaml -f k8s/ingress.yaml",
      details: [
        "Verifying AKS namespace: production",
        "Triggering Rolling Update (Zero Downtime)...",
        "Replicas configured: Horizontal Pod Autoscaler (HPA)",
        "Ingress controller: Routing SSL/TLS certs"
      ]
    },
    {
      id: 6,
      name: "Prometheus & Grafana",
      sub: "Observability Setup",
      icon: <BarChart4 size={20} />,
      status: "idle",
      cmd: "kubectl get svc prometheus-grafana-mon",
      details: [
        "Scrape targets loaded: Node, Pod, and AKS metrics",
        "Grafana Dashboards updated: active requests status",
        "Alertmanager rules loaded: CPU/Memory exhaustion warnings",
        "Observability Status: Healthy (100% Pod readiness)"
      ]
    }
  ];

  const [stages, setStages] = useState<PipelineStage[]>(initialStages);

  const runSimulation = async () => {
    if (isRunning) return;
    setIsRunning(true);
    setCurrentStep(0);
    setStages(initialStages.map((s) => ({ ...s, status: "idle" })));
    setLogMessages(["[START] Initiating automated DevOps pipeline deployment..."]);

    const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

    for (let i = 0; i < initialStages.length; i++) {
      setCurrentStep(i);
      setSelectedStage(i);
      setStages((prev) =>
        prev.map((s, idx) => (idx === i ? { ...s, status: "running" } : s))
      );

      // Construct live logs
      const current = initialStages[i];
      setLogMessages((prev) => [
        ...prev,
        `[${current.name}] Active: Running terminal instruction...`,
        `$ ${current.cmd}`
      ]);

      await delay(1200);

      // Write mock inner logs
      current.details.forEach((detail, dIdx) => {
        setTimeout(() => {
          setLogMessages((prev) => [...prev, `  ➔ ${detail}`]);
        }, dIdx * 250);
      });

      await delay(1000);

      setStages((prev) =>
        prev.map((s, idx) => (idx === i ? { ...s, status: "success" } : s))
      );
      setLogMessages((prev) => [...prev, `[${current.name}] SUCCESS: Completed stage.`, ""]);
    }

    setLogMessages((prev) => [
      ...prev,
      "[SUCCESS] GitOps deployment flow fully executed. All microservices healthy on AKS cluster!",
      "Metrics stream established successfully."
    ]);
    setIsRunning(false);
  };

  return (
    <section id="pipeline" className="py-24 bg-cyber-dark relative border-b border-gray-900 overflow-hidden">
      {/* Visual glowing layout grid */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-azure/5 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            DevOps <span className="text-azure">Workflow Visualization</span>
          </h2>
          <div className="h-1 w-20 bg-azure mx-auto my-4 rounded-full" />
          <p className="text-gray-400">
            Click 'Execute Pipeline' to see standard code modifications run through a simulated zero-downtime, continuous deployment ecosystem using Azure pipelines and AKS.
          </p>
        </div>

        {/* Action button */}
        <div className="flex justify-center mb-12">
          <button
            onClick={runSimulation}
            disabled={isRunning}
            className={`inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg font-semibold font-mono text-sm tracking-wider uppercase transition-all duration-300 border ${
              isRunning
                ? "bg-azure/20 border-azure/30 text-azure-hover cursor-not-allowed animate-pulse"
                : "bg-azure border-azure/40 text-white hover:bg-azure-hover hover:border-azure shadow-[0_0_20px_rgba(0,120,212,0.3)] hover:shadow-[0_0_30px_rgba(0,120,212,0.6)]"
            }`}
          >
            <Play size={16} fill="currentColor" />
            <span>{isRunning ? "Running GitOps Pipeline..." : "Execute CI/CD Pipeline"}</span>
          </button>
        </div>

        {/* Simulation Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Flow Board */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            <div className="glass-panel p-6 rounded-xl flex flex-col gap-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-3 bg-azure/5 border-l border-b border-azure/10 text-[10px] text-azure font-mono uppercase tracking-wider rounded-bl-lg">
                Pipeline Board
              </div>

              {/* Steps Layout */}
              <div className="flex flex-col gap-4 relative">
                {stages.map((stage, idx) => (
                  <div
                    key={stage.id}
                    onClick={() => !isRunning && setSelectedStage(idx)}
                    className={`flex items-center justify-between p-4 rounded-lg border transition-all duration-300 cursor-pointer ${
                      selectedStage === idx
                        ? "bg-azure/10 border-azure shadow-[0_0_15px_rgba(0,120,212,0.15)]"
                        : "bg-gray-950/40 border-gray-800/80 hover:border-gray-700/60"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      {/* Step Circle */}
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-300 ${
                          stage.status === "success"
                            ? "bg-emerald-500/10 border-emerald-500 text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.2)]"
                            : stage.status === "running"
                            ? "bg-azure/10 border-azure text-azure animate-pulse shadow-[0_0_10px_rgba(0,120,212,0.3)]"
                            : selectedStage === idx
                            ? "bg-azure/5 border-azure/40 text-azure"
                            : "bg-gray-900 border-gray-800 text-gray-400"
                        }`}
                      >
                        {stage.status === "success" ? <CheckCircle2 size={18} /> : stage.icon}
                      </div>

                      <div>
                        <h3 className="font-semibold text-sm sm:text-base text-white">{stage.name}</h3>
                        <p className="text-xs text-gray-400 mt-0.5">{stage.sub}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {/* Dynamic status indicators */}
                      <span
                        className={`px-2 py-0.5 rounded font-mono text-[10px] tracking-wider uppercase border ${
                          stage.status === "success"
                            ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                            : stage.status === "running"
                            ? "bg-azure/10 border-azure/20 text-azure animate-pulse"
                            : "bg-gray-900 border-gray-800 text-gray-500"
                        }`}
                      >
                        {stage.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Shell Details Inspector */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {/* Inspector */}
            <div className="glass-panel p-5 rounded-xl flex-1 flex flex-col justify-between border-azure/20">
              <div>
                <div className="flex items-center gap-2 border-b border-gray-800 pb-3 mb-4">
                  <ShieldCheck size={16} className="text-azure animate-pulse" />
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-gray-300">
                    Configuration Inspector
                  </span>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="text-xs text-gray-500 uppercase tracking-wide font-mono">Active Stage</div>
                    <div className="text-lg font-bold text-white mt-0.5">{stages[selectedStage].name}</div>
                    <div className="text-xs text-azure font-mono mt-0.5">{stages[selectedStage].sub}</div>
                  </div>

                  <div>
                    <div className="text-xs text-gray-500 uppercase tracking-wide font-mono">Automated Shell CMD</div>
                    <div className="bg-black/60 p-2.5 rounded border border-gray-800/80 font-mono text-[11px] text-emerald-400 break-all select-all mt-1">
                      $ {stages[selectedStage].cmd}
                    </div>
                  </div>

                  <div>
                    <div className="text-xs text-gray-500 uppercase tracking-wide font-mono mb-1.5">Action Metrics & Logs</div>
                    <ul className="space-y-1.5">
                      {stages[selectedStage].details.map((d, i) => (
                        <li key={i} className="text-xs text-gray-300 flex items-start gap-1.5">
                          <span className="text-azure mt-0.5">➔</span>
                          <span className="leading-relaxed">{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Bottom indicators */}
              <div className="bg-azure/5 border border-azure/15 rounded-lg p-3 mt-6 text-xs text-gray-400 font-mono flex items-start gap-2.5">
                <AlertCircle size={14} className="text-azure mt-0.5 shrink-0" />
                <span className="leading-normal">
                  All deployment scripts are completely modularized and stored in Jyothsna's GitHub workspace.
                </span>
              </div>
            </div>

            {/* Console Log Monitor */}
            <div className="rounded-xl border border-gray-800 bg-black/90 p-4 h-48 flex flex-col justify-between shadow-inner">
              <div className="flex items-center justify-between border-b border-gray-800 pb-2 mb-2">
                <div className="flex items-center gap-1.5 text-azure">
                  <Terminal size={12} className="animate-pulse" />
                  <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-gray-400">
                    CI/CD Console Stream
                  </span>
                </div>
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              </div>
              <div className="flex-1 overflow-y-auto font-mono text-[10px] leading-relaxed text-gray-300 space-y-1 scrollbar-thin">
                {logMessages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={
                      msg.startsWith("[START]") || msg.startsWith("[SUCCESS]")
                        ? "text-azure font-semibold"
                        : msg.startsWith("$")
                        ? "text-emerald-400"
                        : msg.startsWith("  ➔")
                        ? "text-gray-400"
                        : "text-gray-300"
                    }
                  >
                    {msg}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
