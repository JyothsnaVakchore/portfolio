"use client";

import { Award, BookOpen, Calendar, MapPin, CheckSquare, Layers, ShieldCheck } from "lucide-react";

export default function Certifications() {
  const devopsPillars = [
    "Microsoft Azure Administrator & Services",
    "Docker Containerization & Multi-Container Builds",
    "Kubernetes Orchestration & Stateful Clusters (AKS)",
    "Infrastructure as Code (Terraform Provisioning)",
    "Continuous Integration / Continuous Deployment (Azure DevOps)",
    "Observability & Monitoring (Prometheus & Grafana Setup)",
    "Web Server reverse-proxy load balancing (Nginx, Tomcat)"
  ];

  return (
    <section className="py-24 bg-cyber-dark relative border-b border-gray-900 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-azure/5 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Education & <span className="text-azure">Credentials</span>
          </h2>
          <div className="h-1 w-20 bg-azure mx-auto my-4 rounded-full" />
          <p className="text-gray-400">
            A reflection of my academic foundation in systems engineering and my dedicated specialization in cloud orchestration.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Masters DevOps Certificate Card */}
          <div className="lg:col-span-8">
            <div className="glass-panel p-6 sm:p-8 rounded-xl border border-azure/20 shadow-xl h-full flex flex-col justify-between relative overflow-hidden group">
              {/* Top border neon line */}
              <div className="absolute top-0 left-0 w-full h-[2.5px] bg-azure shadow-[0_0_10px_#0078d4]" />

              <div className="space-y-6">
                {/* Header info */}
                <div className="flex flex-col sm:flex-row justify-between items-start gap-4 border-b border-gray-800 pb-5">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-azure/10 border border-azure/30 flex items-center justify-center text-azure shadow-[0_0_10px_rgba(0,120,212,0.15)] group-hover:scale-105 transition-transform duration-300">
                      <Award size={24} className="animate-pulse" />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-azure transition-colors">
                        Masters in Cloud DevOps
                      </h3>
                      <p className="text-xs text-gray-400 font-mono mt-0.5">Specialization Course Completion Credentials</p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1 text-xs font-mono text-gray-400 sm:text-right shrink-0">
                    <div className="flex items-center sm:justify-end gap-1.5 text-azure">
                      <Calendar size={13} />
                      <span>May 2025 – Sep 2025</span>
                    </div>
                    <div className="flex items-center sm:justify-end gap-1.5 mt-0.5">
                      <MapPin size={13} />
                      <span>Tirupati, India</span>
                    </div>
                  </div>
                </div>

                {/* Focus description */}
                <p className="text-sm text-gray-300 leading-relaxed">
                  An intensive hands-on syllabus centered around real-world deployment challenges, systems reliability engineering, GitOps principles, container orchestration, and multi-tenant cloud architectures.
                </p>

                {/* Core focus pillars checkbox */}
                <div>
                  <div className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider mb-3">
                    Modules & Hands-on Labs Completed
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-sm text-gray-300">
                    {devopsPillars.map((pillar, i) => (
                      <div key={i} className="flex items-start gap-2.5">
                        <CheckSquare size={14} className="text-azure mt-0.5 shrink-0" />
                        <span className="leading-tight">{pillar}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Verified badge */}
              <div className="mt-8 pt-4 border-t border-gray-850 flex items-center gap-2 text-xs font-mono text-emerald-400">
                <ShieldCheck size={14} />
                <span>Verified Cloud DevOps Mastery Syllabus Complete</span>
              </div>
            </div>
          </div>

          {/* Right B.Tech Education Card */}
          <div className="lg:col-span-4">
            <div className="glass-panel p-6 sm:p-8 rounded-xl border border-gray-800/80 shadow-xl h-full flex flex-col justify-between group hover:border-azure/20 transition-all duration-300 relative overflow-hidden">
              <div className="space-y-6">
                {/* Header info */}
                <div className="flex items-center gap-4 border-b border-gray-800 pb-5">
                  <div className="w-12 h-12 rounded-lg bg-gray-900 border border-gray-800 flex items-center justify-center text-azure shadow-md group-hover:scale-105 transition-transform duration-300">
                    <BookOpen size={24} />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-azure transition-colors">
                      Bachelor of Technology (B.Tech)
                    </h3>
                    <p className="text-xs text-gray-400 font-mono mt-0.5">Electronics & Communication Eng.</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="text-[10px] text-gray-500 uppercase tracking-wide font-mono">Institution</div>
                    <div className="text-sm font-semibold text-white leading-relaxed mt-0.5">
                      Sri Venkateswara College of Engineering
                    </div>
                    <div className="text-xs text-gray-400 mt-0.5 flex items-center gap-1">
                      <MapPin size={11} className="text-azure" />
                      <span>Tirupati, India</span>
                    </div>
                  </div>

                  <div>
                    <div className="text-[10px] text-gray-500 uppercase tracking-wide font-mono">Graduation Year</div>
                    <div className="text-sm font-semibold text-azure leading-relaxed mt-0.5 flex items-center gap-1.5 font-mono">
                      <Calendar size={13} />
                      <span>Class of 2018</span>
                    </div>
                  </div>

                  <div>
                    <div className="text-[10px] text-gray-500 uppercase tracking-wide font-mono">Key Core Assets</div>
                    <div className="text-xs text-gray-400 leading-relaxed mt-1 flex flex-wrap gap-1.5">
                      <span className="px-2 py-0.5 rounded bg-gray-900 border border-gray-800">Problem Solving</span>
                      <span className="px-2 py-0.5 rounded bg-gray-900 border border-gray-800">Quantitative Ability</span>
                      <span className="px-2 py-0.5 rounded bg-gray-900 border border-gray-800">Signal Systems</span>
                      <span className="px-2 py-0.5 rounded bg-gray-900 border border-gray-800">Networks</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom design elements */}
              <div className="mt-8 pt-4 border-t border-gray-850 text-xs text-gray-500 font-mono">
                Academic Base: Tirupati
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
