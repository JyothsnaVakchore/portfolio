import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PipelineSimulator from "@/components/PipelineSimulator";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Expertise from "@/components/Expertise";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      {/* Sticky Header Navigation */}
      <Navbar />

      {/* Core Landing Layout */}
      <main className="flex-grow flex flex-col">
        {/* Section 1: Hero & Terminal CLI */}
        <Hero />

        {/* Section 2: Personal Statement & About Me */}
        <section id="about" className="py-20 bg-gray-950/60 relative border-b border-gray-900 tech-grid">
          <div className="absolute inset-0 bg-gradient-to-b from-cyber-dark to-gray-950 pointer-events-none" />
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-sans uppercase tracking-wide">
              Dedicated DevOps Professional
            </h2>
            <div className="h-0.5 w-16 bg-azure mx-auto rounded-full" />
            <blockquote className="text-base sm:text-lg md:text-xl text-gray-300 font-medium leading-relaxed italic">
              "Dedicated and results-oriented Cloud DevOps professional with hands-on experience in CI/CD, Docker, Kubernetes, Terraform, Azure Cloud, and Monitoring solutions. Passionate about building scalable cloud-native applications and automating infrastructure deployment using modern DevOps practices."
            </blockquote>
          </div>
        </section>

        {/* Section 3: Interactive CI/CD Workflow */}
        <PipelineSimulator />

        {/* Section 4: Categorized Skills Grids */}
        <Skills />

        {/* Section 5: Projects & SVG Architecture Board */}
        <Projects />

        {/* Section 6: Tabbed Operational Workflows */}
        <Expertise />

        {/* Section 7: Credentials, Certificate & Education */}
        <Certifications />

        {/* Section 8: Validated Recruiter Mailer Form */}
        <Contact />
      </main>

      {/* Corporate signature & Footer */}
      <Footer />
    </>
  );
}
