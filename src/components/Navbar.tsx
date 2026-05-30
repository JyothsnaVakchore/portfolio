"use client";

import { useState, useEffect } from "react";
import { Menu, X, Terminal, Cpu } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      // Background blur trigger
      setScrolled(window.scrollY > 20);

      // Scroll progress percentage calculation
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Pipeline", href: "#pipeline" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Expertise", href: "#expertise" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-cyber-dark/85 backdrop-blur-md border-b border-azure/20 py-3 shadow-lg"
          : "bg-transparent py-5 border-b border-transparent"
      }`}
    >
      {/* Scroll Progress Indicator */}
      <div
        className="absolute bottom-0 left-0 h-[2px] bg-azure shadow-[0_0_8px_#0078d4] transition-all duration-100 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">
          {/* Logo / Brand */}
          <div className="flex items-center gap-2.5">
            <div className="relative flex items-center justify-center w-9 h-9 rounded-lg bg-azure/10 border border-azure/30 text-azure shadow-[0_0_10px_rgba(0,120,212,0.2)]">
              <Terminal size={18} className="animate-pulse" />
              <Cpu size={10} className="absolute bottom-1 right-1 text-emerald-400" />
            </div>
            <span className="text-lg font-bold tracking-tight text-white flex items-center gap-1.5 font-mono">
              jyothsna<span className="text-azure font-sans">.devops</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-300 hover:text-azure transition-colors duration-200 text-sm font-medium tracking-wide hover:shadow-[0_0_10px_rgba(0,120,212,0.1)]"
                >
                  {link.name}
                </a>
              ))}
            </div>
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold tracking-wider uppercase text-white bg-azure border border-azure/40 rounded-md hover:bg-azure-hover hover:border-azure shadow-[0_0_15px_rgba(0,120,212,0.25)] transition-all duration-200"
            >
              Contact Me
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-azure/10 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-azure transition-colors duration-200"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Responsive Drawer */}
      <div
        className={`md:hidden absolute left-0 right-0 bg-cyber-dark/95 border-b border-azure/20 backdrop-blur-lg transition-all duration-300 ease-in-out overflow-hidden ${
          isOpen ? "max-h-96 opacity-100 py-4 shadow-xl" : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="px-4 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-azure/10 transition-all duration-200"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="block text-center w-full px-4 py-2.5 text-sm font-semibold tracking-wider uppercase text-white bg-azure hover:bg-azure-hover rounded-md shadow-md transition-all duration-200"
          >
            Contact Me
          </a>
        </div>
      </div>
    </nav>
  );
}
