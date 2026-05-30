"use client";

import { useState, useRef, useEffect } from "react";
import { Terminal as TerminalIcon, Download, ArrowRight, Play, Server, Layers, Cpu, Cloud } from "lucide-react";

interface CommandOutput {
  command: string;
  response: React.ReactNode;
}

export default function Hero() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<CommandOutput[]>([]);
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Command History auto-scroll
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  // Focus terminal input
  const focusInput = () => {
    inputRef.current?.focus();
  };

  // Focus terminal input on load
  useEffect(() => {
    focusInput();
  }, []);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;

    let response: React.ReactNode = "";

    switch (cmd) {
      case "help":
        response = (
          <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-gray-300 font-mono mt-1">
            <div><span className="text-azure font-bold">about</span> - Who is Jyothsna?</div>
            <div><span className="text-azure font-bold">skills</span> - Cloud & DevOps skills</div>
            <div><span className="text-azure font-bold">projects</span> - View featured projects</div>
            <div><span className="text-azure font-bold">deploy</span> - Run simulated GitOps pipeline</div>
            <div><span className="text-azure font-bold">contact</span> - Contact details</div>
            <div><span className="text-azure font-bold">neofetch</span> - System configuration details</div>
            <div><span className="text-azure font-bold">clear</span> - Clear the terminal screen</div>
          </div>
        );
        break;
      case "about":
        response = (
          <p className="text-gray-300 font-mono leading-relaxed mt-1">
            Dedicated Cloud & DevOps engineer. Passionate about containerization (Docker, Kubernetes),
            Infrastructure as Code (Terraform), CI/CD pipeline automation (Azure DevOps, GitHub Actions),
            and creating highly available, auto-scaled infrastructures in Microsoft Azure.
          </p>
        );
        break;
      case "skills":
        response = (
          <div className="space-y-1.5 text-gray-300 font-mono mt-1">
            <div>🚀 <span className="text-white font-bold">Cloud & DevOps:</span> Azure Cloud, Azure DevOps, Git, GitHub</div>
            <div>📦 <span className="text-white font-bold">Containers:</span> Docker, Docker Compose, Kubernetes, Azure AKS</div>
            <div>⚙️ <span className="text-white font-bold">IaC & Automation:</span> Terraform, Bash Scripting</div>
            <div>📈 <span className="text-white font-bold">Monitoring & Web:</span> Prometheus, Grafana, Nginx, Tomcat</div>
            <div>🛠️ <span className="text-white font-bold">Build Tools:</span> Maven, NPM, Node.js, React</div>
          </div>
        );
        break;
      case "projects":
        response = (
          <div className="space-y-2 font-mono text-gray-300 mt-1">
            <div className="text-azure font-bold font-semibold">Project: Full Stack App on Azure AKS</div>
            <p className="text-xs leading-relaxed text-gray-400">
              Containerized a three-tier web application (React, Node, MongoDB) using Docker. Provisioned
              an Azure Kubernetes Service (AKS) cluster using Terraform and automated deployments via GitHub Actions.
            </p>
            <div className="flex gap-4 text-xs mt-1">
              <span className="text-emerald-400">● Dockerized</span>
              <span className="text-emerald-400">● Kubernetes Orchestration</span>
              <span className="text-emerald-400">● GitOps CI/CD</span>
            </div>
          </div>
        );
        break;
      case "contact":
        response = (
          <div className="space-y-1 text-gray-300 font-mono mt-1">
            <div>📧 Email: <a href="mailto:jyothsnavakchore@gmail.com" className="text-azure underline">jyothsnavakchore@gmail.com</a></div>
            <div>📞 Phone: <span className="text-white">+91 9494579951</span></div>
            <div>📍 Location: <span className="text-white">Bangalore, India</span></div>
            <div>💼 LinkedIn: <a href="https://linkedin.com" target="_blank" className="text-azure hover:underline">linkedin.com/in/jyothsna-vakchore</a></div>
            <div>🐙 GitHub: <a href="https://github.com" target="_blank" className="text-azure hover:underline">github.com/jyothsna-vakchore</a></div>
          </div>
        );
        break;
      case "neofetch":
        response = (
          <div className="flex flex-col sm:flex-row gap-6 font-mono mt-1">
            <pre className="text-azure text-[10px] leading-tight select-none">
{`   ████████████████████
   ████████████████████
   ████████████████████
   ██████     █████████
   █████       ████████
   ████         ███████
   ███           ██████
   ██             █████
   █               ████
                  █████
                 ██████`}
            </pre>
            <div className="space-y-1 text-xs text-gray-300">
              <div><span className="text-azure font-bold">jyothsna</span>@<span className="text-emerald-400">aks-devops-host</span></div>
              <div>-------------------------</div>
              <div><span className="text-azure font-bold">OS:</span> Ubuntu 24.04 LTS (WSL2 Kernel)</div>
              <div><span className="text-azure font-bold">Host:</span> Azure AKS Cluster v1.28.3</div>
              <div><span className="text-azure font-bold">Kernel:</span> 6.8.0-microsoft-standard</div>
              <div><span className="text-azure font-bold">Uptime:</span> 12 days, 4 hours, 5 mins</div>
              <div><span className="text-azure font-bold">Shell:</span> bash 5.2.21</div>
              <div><span className="text-azure font-bold">Container Engine:</span> Docker v24.0.7</div>
              <div><span className="text-azure font-bold">Orchestrator:</span> Kubernetes (kubectl v1.28)</div>
              <div><span className="text-azure font-bold">CPU:</span> AMD EPYC 7763 (Azure VM Core)</div>
              <div><span className="text-azure font-bold">Memory:</span> 12.4 GiB / 16.0 GiB (AKS Nodes)</div>
            </div>
          </div>
        );
        break;
      case "clear":
        setHistory([]);
        setInput("");
        return;
      case "deploy":
        // Simulated Pipeline rollout inside the terminal
        setHistory((prev) => [...prev, { command: input, response: <div className="text-gray-400 font-mono">Initializing deployment pipeline...</div> }]);
        setInput("");
        let stage = 0;
        const stages = [
          { text: "🔍 Running lint checks and static code validation...", status: "SUCCESS" },
          { text: "🐳 Running multi-stage Docker build for React frontend...", status: "SUCCESS" },
          { text: "🐳 Running Docker build for Node.js API backend...", status: "SUCCESS" },
          { text: "🚀 Pushing container images to Azure Container Registry (ACR)...", status: "SUCCESS" },
          { text: "🌐 Verifying current AKS Cluster connectivity and kubectl contexts...", status: "SUCCESS" },
          { text: "📄 Applying Kubernetes deployment configurations (Deployments, Services, Ingress)...", status: "SUCCESS" },
          { text: "🔄 Executing HPA autoscaling policies and secrets injection...", status: "SUCCESS" },
          { text: "🚀 AKS Deployment successfully applied! Check active ingress controller.", status: "DONE" }
        ];

        const interval = setInterval(() => {
          if (stage < stages.length) {
            const current = stages[stage];
            setHistory((prev) => [
              ...prev,
              {
                command: "",
                response: (
                  <div className="font-mono text-xs flex gap-2">
                    <span className={current.status === "DONE" ? "text-emerald-400" : "text-azure"}>
                      {current.status === "DONE" ? "[✓]" : "[➜]"}
                    </span>
                    <span className="text-gray-300">{current.text}</span>
                  </div>
                ),
              },
            ]);
            stage++;
          } else {
            clearInterval(interval);
            setHistory((prev) => [
              ...prev,
              {
                command: "",
                response: (
                  <div className="font-mono text-emerald-400 text-xs mt-1 border-t border-emerald-500/20 pt-1">
                    🎉 SUCCESS: Application is running at: http://aks-ingress.jyothsna.devops
                  </div>
                ),
              },
            ]);
          }
        }, 800);
        return;
      default:
        response = <span className="text-rose-500 font-mono">Command not found: "{cmd}". Type "help" for a list of commands.</span>;
    }

    setHistory((prev) => [...prev, { command: input, response }]);
    setInput("");
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden tech-grid">
      {/* Dynamic Digital Overlay Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-gray-950/90 to-cyber-dark z-0" />

      {/* Floating glowing light bulbs */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-azure/5 rounded-full filter blur-[100px] animate-pulse-glow pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-azure/5 rounded-full filter blur-[100px] animate-pulse-glow pointer-events-none" style={{ animationDelay: "1s" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Headline Details */}
        <div className="lg:col-span-6 flex flex-col gap-6 text-center lg:text-left">
          {/* Badge */}
          <div className="self-center lg:self-start inline-flex items-center gap-2 px-3 py-1 rounded-full bg-azure/10 border border-azure/20 text-azure text-xs font-semibold tracking-wide shadow-[0_0_12px_rgba(0,120,212,0.1)]">
            <Cloud size={14} className="animate-pulse" />
            <span>Masters in Cloud DevOps</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-tight">
            Jyothsna <br className="hidden sm:inline" />
            <span className="text-azure bg-clip-text">Vakchore</span>
          </h1>

          <h2 className="text-xl sm:text-2xl font-semibold font-mono text-gray-300">
            Cloud & DevOps Engineer
          </h2>

          <p className="text-base sm:text-lg text-gray-400 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Building scalable cloud infrastructure, containerizing critical workloads, automating CI/CD pipelines,
            and delivering robust observability setups. Focus on reliability, scale, and high availability.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center mt-2">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 font-semibold text-white bg-azure rounded-lg hover:bg-azure-hover transition-all duration-200 shadow-[0_0_15px_rgba(0,120,212,0.3)] hover:shadow-[0_0_20px_rgba(0,120,212,0.5)]"
            >
              <span>View Projects</span>
              <ArrowRight size={16} />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 font-semibold text-gray-300 border border-gray-700 rounded-lg hover:bg-white/5 hover:text-white transition-all duration-200"
            >
              <span>Contact Me</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 font-semibold text-emerald-400 border border-emerald-500/20 bg-emerald-500/5 hover:bg-emerald-500/10 rounded-lg transition-all duration-200"
            >
              <Download size={16} />
              <span>Get Resume</span>
            </a>
          </div>

          {/* Micro Stats Grid */}
          <div className="grid grid-cols-3 gap-4 border-t border-gray-800 pt-8 mt-4 max-w-md mx-auto lg:mx-0">
            <div className="text-center lg:text-left">
              <div className="text-2xl font-bold text-white flex items-center justify-center lg:justify-start gap-1">
                <Layers size={16} className="text-azure" />
                <span>Docker</span>
              </div>
              <div className="text-xs text-gray-500 font-mono mt-1">Multi-stage build</div>
            </div>
            <div className="text-center lg:text-left">
              <div className="text-2xl font-bold text-white flex items-center justify-center lg:justify-start gap-1">
                <Server size={16} className="text-azure" />
                <span>AKS</span>
              </div>
              <div className="text-xs text-gray-500 font-mono mt-1">K8s Deployment</div>
            </div>
            <div className="text-center lg:text-left">
              <div className="text-2xl font-bold text-white flex items-center justify-center lg:justify-start gap-1">
                <Cpu size={16} className="text-azure" />
                <span>IaC</span>
              </div>
              <div className="text-xs text-gray-500 font-mono mt-1">Terraform scripts</div>
            </div>
          </div>
        </div>

        {/* Right Shell Terminal */}
        <div className="lg:col-span-6 w-full max-w-xl mx-auto">
          <div
            onClick={focusInput}
            className="w-full rounded-xl overflow-hidden border border-azure/20 bg-terminal/90 shadow-[0_15px_35px_rgba(0,0,0,0.6)] backdrop-blur-md cursor-text"
          >
            {/* Top Shell bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-cyber-dark border-b border-azure/10">
              <div className="flex items-center gap-2">
                <TerminalIcon size={14} className="text-azure" />
                <span className="text-xs font-mono text-gray-400">jyothsna@aks-devops:~</span>
              </div>
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              </div>
            </div>

            {/* Scrollable console block */}
            <div className="p-5 h-80 overflow-y-auto font-mono text-sm leading-relaxed space-y-3 scrollbar-thin">
              <div className="text-gray-400 text-xs">
                Welcome to Jyothsna Vakchore's Cloud & DevOps Portfolio Terminal.<br />
                Type <span className="text-azure font-bold">help</span> to view available interactive commands.
              </div>

              {/* Prints output history */}
              {history.map((h, i) => (
                <div key={i} className="space-y-1">
                  {h.command && (
                    <div className="flex items-center gap-1 text-emerald-400">
                      <span>$</span>
                      <span>{h.command}</span>
                    </div>
                  )}
                  <div>{h.response}</div>
                </div>
              ))}

              <div ref={terminalEndRef} />
            </div>

            {/* Input CLI bar */}
            <form onSubmit={handleCommand} className="flex items-center gap-2 px-5 py-3.5 bg-cyber-dark/45 border-t border-azure/10 font-mono">
              <span className="text-emerald-400 font-bold">$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type 'help' and press Enter..."
                className="flex-1 bg-transparent text-gray-200 border-none outline-none focus:ring-0 p-0 text-sm placeholder-gray-600"
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck="false"
              />
              <button
                type="submit"
                className="p-1 rounded text-azure hover:bg-azure/10 transition-colors"
                aria-label="Send command"
              >
                <Play size={12} fill="currentColor" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
