"use client";

import { useState } from "react";
import { GitBranch, Box, Cpu, Terminal, Wrench, ShieldCheck, Heart } from "lucide-react";

interface TimelineItem {
  title: string;
  desc: string;
}

interface ExpertisePillar {
  key: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  highlights: TimelineItem[];
}

export default function Expertise() {
  const [activeTab, setActiveTab] = useState<string>("kubernetes");

  const pillars: ExpertisePillar[] = [
    {
      key: "kubernetes",
      title: "Kubernetes Orchestration",
      subtitle: "Production Scaling & Service Delivery",
      icon: <Cpu size={18} />,
      highlights: [
        { title: "Pod Orchestration & Architecture", desc: "Managed applications using Pods, StatefulSets, Deployments, and DaemonSets." },
        { title: "Elastic Autoscaling (HPA)", desc: "Applied Horizontal Pod Autoscalers (HPA) for dynamic scaling based on CPU/Memory usage metrics." },
        { title: "Advanced Ingress Controller", desc: "Configured Kubernetes Ingress for external access using SSL/TLS secure certificates." },
        { title: "Secrets & Sensitive Configuration", desc: "Managed secure configurations using kubeconfig and handled database passwords using Kubernetes Secrets." },
        { title: "Secure Networking Policies", desc: "Enforced custom Network Policies to restrict pod-to-pod communications for maximum environment safety." }
      ]
    },
    {
      key: "cicd",
      title: "CI/CD & Azure Pipelines",
      subtitle: "Automated Deployments & Quality Gates",
      icon: <Terminal size={18} />,
      highlights: [
        { title: "Multi-Stage YAML Pipelines", desc: "Defined complex YAML pipelines covering secure build, test, and release stages across environments." },
        { title: "Azure DevOps & Repos Integration", desc: "Integrated Azure Pipelines seamlessly with GitHub and Azure Repos for source-controlled workflows." },
        { title: "Approval Gates & Quality Gates", desc: "Implemented strict approval gates, triggers, and artifact stages to restrict premature releases." },
        { title: "Release Rollback Strategies", desc: "Applied manual approvals for production pushes and configured quick-rollback triggers for pipeline safety." },
        { title: "Build Logs & Diagnostics", desc: "Successfully debugged intricate build logs and deployment exceptions within active Azure DevOps environments." }
      ]
    },
    {
      key: "docker",
      title: "Containerization & Security",
      subtitle: "Optimized Docker Images & Compositions",
      icon: <Box size={18} />,
      highlights: [
        { title: "Optimized Multi-Stage Dockerfiles", desc: "Wrote optimized Dockerfiles to significantly reduce image sizes and boost pipeline build times." },
        { title: "Multi-Container Docker Compose", desc: "Utilized Docker Compose stacks to run and validate multi-container application dependencies locally." },
        { title: "Repeatable Container Deployments", desc: "Built robust Docker images containerizing web apps and databases for identical testing and staging rollouts." },
        { title: "CI Pipeline Integration", desc: "Integrated container image builds into automated CI/CD pipelines for seamless delivery workflows." }
      ]
    },
    {
      key: "terraform",
      title: "Infrastructure as Code",
      subtitle: "Cloud Automation & Resource Provisioning",
      icon: <Wrench size={18} />,
      highlights: [
        { title: "Azure Resource Provisioning", desc: "Authored robust Terraform scripts to provision resources (VNETs, AKS, Subnets, ACR) dynamically in Microsoft Azure." },
        { title: "Lifecycle Management Orchestration", desc: "Executed standard terraform init, plan, apply, and destroy steps for clean environment lifecycles." },
        { title: "IaC Automation & Safety", desc: "Structured state locks and backend configurations to ensure safe infrastructure revisions." }
      ]
    },
    {
      key: "git",
      title: "Git & Version Control",
      subtitle: "Secure Collaborations & Branching",
      icon: <GitBranch size={18} />,
      highlights: [
        { title: "Branching Strategy (GitFlow)", desc: "Implemented structured branching policies mapping feature, develop, staging, and hotfix release structures." },
        { title: "Secure Peer PR Code Reviews", desc: "Collaborated with development groups through detailed GitHub pull requests and inline diagnostics comments." },
        { title: "Git Integrity (Rebase & Cherry-Pick)", desc: "Preserved clean commit history configurations using git rebase, revert, and selective cherry-pick triggers." },
        { title: "Pre-Commit Hooks Automation", desc: "Configured Git hooks to enforce pre-commit checks for code quality, linting, and security audits." }
      ]
    }
  ];

  const currentPillar = pillars.find((p) => p.key === activeTab) || pillars[0];

  return (
    <section id="expertise" className="py-24 bg-gray-950/60 relative border-b border-gray-900 tech-grid">
      <div className="absolute inset-0 bg-gradient-to-b from-gray-950 to-cyber-dark pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Hands-on <span className="text-azure">Operational Expertise</span>
          </h2>
          <div className="h-1 w-20 bg-azure mx-auto my-4 rounded-full" />
          <p className="text-gray-400">
            Click on each cloud and infrastructure pillar to review the exact configurations, operational practices, and safeguards I implement.
          </p>
        </div>

        {/* Tabbed Board */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Tab selection */}
          <div className="lg:col-span-4 flex flex-row lg:flex-col gap-3 overflow-x-auto lg:overflow-x-visible pb-4 lg:pb-0 scrollbar-none shrink-0">
            {pillars.map((pillar) => (
              <button
                key={pillar.key}
                onClick={() => setActiveTab(pillar.key)}
                className={`flex items-center gap-3.5 px-4.5 py-4 rounded-lg border text-left font-sans font-semibold text-sm transition-all duration-300 w-full whitespace-nowrap lg:whitespace-normal ${
                  activeTab === pillar.key
                    ? "bg-azure border-azure text-white shadow-[0_0_15px_rgba(0,120,212,0.25)]"
                    : "bg-cyber-dark/65 border-gray-800/80 text-gray-400 hover:border-gray-700/60 hover:text-white"
                }`}
              >
                <div
                  className={`p-2 rounded shrink-0 ${
                    activeTab === pillar.key ? "bg-white/15 text-white" : "bg-azure/10 text-azure"
                  }`}
                >
                  {pillar.icon}
                </div>
                <div>
                  <h4 className="leading-tight text-sm sm:text-base">{pillar.title}</h4>
                  <p
                    className={`text-[10px] font-mono mt-0.5 tracking-wide ${
                      activeTab === pillar.key ? "text-white/80" : "text-gray-500"
                    }`}
                  >
                    {pillar.subtitle}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Right Details timeline */}
          <div className="lg:col-span-8">
            <div className="glass-panel p-6 sm:p-8 rounded-xl border border-azure/20 shadow-xl h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 border-b border-gray-800 pb-4 mb-6">
                  <ShieldCheck size={18} className="text-azure" />
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-white leading-tight">
                      {currentPillar.title}
                    </h3>
                    <p className="text-xs text-azure font-mono uppercase tracking-wider mt-0.5">
                      Operational Workflow Highlights
                    </p>
                  </div>
                </div>

                {/* Timeline highlights */}
                <div className="space-y-6 relative before:absolute before:top-2 before:bottom-2 before:left-[11px] before:w-[1.5px] before:bg-gray-800">
                  {currentPillar.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex gap-4 relative">
                      {/* Timeline dot */}
                      <div className="w-6 h-6 rounded-full bg-cyber-dark border-2 border-azure flex items-center justify-center text-[10px] text-azure font-bold font-mono z-10 shrink-0 shadow-[0_0_8px_#0078d4]">
                        {idx + 1}
                      </div>

                      <div className="space-y-1">
                        <h4 className="font-semibold text-white text-sm sm:text-base leading-tight">
                          {highlight.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                          {highlight.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footnote badge */}
              <div className="mt-8 pt-4 border-t border-gray-850 flex items-center justify-between text-xs text-gray-500 font-mono">
                <span className="flex items-center gap-1">
                  <Heart size={11} className="text-rose-500 fill-rose-500 animate-pulse" />
                  Reliability Focus
                </span>
                <span>Config: 100% Declarative YAML</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
