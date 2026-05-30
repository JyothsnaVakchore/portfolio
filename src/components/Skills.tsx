"use client";

import { Cloud, Box, Cpu, GitBranch, BarChart2, Server, Terminal, Wrench } from "lucide-react";

interface SkillItem {
  name: string;
  level: number; // Percentage
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: SkillItem[];
}

export default function Skills() {
  const highlights = [
    { title: "Cloud DevOps Certified", desc: "Expertise validated in comprehensive deployment pipelines." },
    { title: "Kubernetes Practitioner", desc: "Hands-on orchestration of microservice workloads on AKS." },
    { title: "IaC Enthusiast", desc: "Automating cloud infrastructure provisioning with Terraform scripts." },
    { title: "CI/CD Automation Specialist", desc: "Optimizing code build, test, and release validation pipelines." }
  ];

  const skillCategories: SkillCategory[] = [
    {
      title: "Cloud Platforms",
      icon: <Cloud size={18} className="text-azure" />,
      skills: [
        { name: "Azure Cloud", level: 85 },
        { name: "Azure DevOps", level: 80 }
      ]
    },
    {
      title: "Containerization",
      icon: <Box size={18} className="text-azure" />,
      skills: [
        { name: "Docker", level: 90 },
        { name: "Docker Compose", level: 85 }
      ]
    },
    {
      title: "Orchestration",
      icon: <Cpu size={18} className="text-azure" />,
      skills: [
        { name: "Kubernetes", level: 85 },
        { name: "Azure AKS", level: 80 }
      ]
    },
    {
      title: "Infrastructure as Code",
      icon: <Wrench size={18} className="text-azure" />,
      skills: [
        { name: "Terraform", level: 80 }
      ]
    },
    {
      title: "Version Control",
      icon: <GitBranch size={18} className="text-azure" />,
      skills: [
        { name: "Git", level: 90 },
        { name: "GitHub", level: 90 }
      ]
    },
    {
      title: "Monitoring",
      icon: <BarChart2 size={18} className="text-azure" />,
      skills: [
        { name: "Prometheus", level: 75 },
        { name: "Grafana", level: 80 }
      ]
    },
    {
      title: "Web Servers",
      icon: <Server size={18} className="text-azure" />,
      skills: [
        { name: "Nginx", level: 80 },
        { name: "Tomcat", level: 75 }
      ]
    },
    {
      title: "Systems & Scripting",
      icon: <Terminal size={18} className="text-azure" />,
      skills: [
        { name: "Linux Operating System", level: 85 },
        { name: "Bash Scripting", level: 80 }
      ]
    },
    {
      title: "Build & Development",
      icon: <Terminal size={18} className="text-azure" />,
      skills: [
        { name: "Maven", level: 75 },
        { name: "NPM / Node.js", level: 80 },
        { name: "React.js", level: 75 }
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 bg-gray-950/60 relative border-b border-gray-900 tech-grid">
      <div className="absolute inset-0 bg-gradient-to-b from-cyber-dark to-gray-950 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Core <span className="text-azure">Technical Expertise</span>
          </h2>
          <div className="h-1 w-20 bg-azure mx-auto my-4 rounded-full" />
          <p className="text-gray-400">
            A comprehensive matrix of my operational capabilities, specializing in cloud provisioning, containerized systems, and deployment automation.
          </p>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {highlights.map((h, i) => (
            <div key={i} className="glass-panel p-5 rounded-xl flex flex-col gap-2 relative overflow-hidden group hover:border-azure/40 transition-all duration-300">
              <div className="absolute top-0 right-0 w-24 h-24 bg-azure/5 rounded-bl-full pointer-events-none group-hover:bg-azure/10 transition-colors" />
              <div className="w-8 h-8 rounded-full bg-azure/10 border border-azure/30 flex items-center justify-center text-azure font-mono text-xs font-bold shadow-[0_0_8px_rgba(0,120,212,0.1)]">
                0{i + 1}
              </div>
              <h3 className="font-semibold text-white mt-2 group-hover:text-azure transition-colors">{h.title}</h3>
              <p className="text-xs text-gray-400 leading-relaxed">{h.desc}</p>
            </div>
          ))}
        </div>

        {/* Detailed Skills Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="glass-panel p-6 rounded-xl border border-gray-800/80 hover:border-azure/20 hover:shadow-[0_0_20px_rgba(0,120,212,0.05)] transition-all duration-300">
              <div className="flex items-center gap-2.5 border-b border-gray-800/60 pb-3.5 mb-5">
                <div className="p-2 rounded bg-azure/10 border border-azure/20">
                  {category.icon}
                </div>
                <h3 className="font-bold text-white text-base tracking-wide">{category.title}</h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-gray-300 font-semibold">{skill.name}</span>
                      <span className="text-azure">{skill.level}%</span>
                    </div>
                    {/* Animated Progress Gauge */}
                    <div className="h-2 w-full bg-gray-900 rounded-full overflow-hidden border border-gray-800">
                      <div
                        className="h-full bg-azure rounded-full shadow-[0_0_8px_#0078d4] transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
