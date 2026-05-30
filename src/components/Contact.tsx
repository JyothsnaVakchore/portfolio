"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Mail, Phone, MapPin, Send, CheckCircle2, Copy, Check } from "lucide-react";

const GithubIcon = ({ size = 16 }: { size?: number }) => (
  <svg className="shrink-0" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 16, className = "" }: { size?: number; className?: string }) => (
  <svg className={`shrink-0 ${className}`} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);


const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  subject: z.string().min(3, "Subject must be at least 3 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function Contact() {
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(type);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    // Simulate API request to backend/web3forms
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setSubmitSuccess(true);
    reset();
    setTimeout(() => setSubmitSuccess(false), 5000);
  };

  return (
    <section id="contact" className="py-24 bg-gray-950/60 relative border-b border-gray-900 tech-grid">
      <div className="absolute inset-0 bg-gradient-to-b from-cyber-dark to-gray-950 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Get In <span className="text-azure">Touch</span>
          </h2>
          <div className="h-1 w-20 bg-azure mx-auto my-4 rounded-full" />
          <p className="text-gray-400">
            Have a vacancy, a project idea, or simply want to chat? Reach out via the form below or use my contact information. I will get back to you within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left contact info */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="glass-panel p-6 sm:p-8 rounded-xl border border-azure/20 shadow-xl h-full flex flex-col justify-between">
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-white leading-tight">Contact Information</h3>
                  <p className="text-xs text-gray-500 font-mono mt-0.5">Direct communication channels</p>
                </div>

                <div className="space-y-5">
                  {/* Email */}
                  <div className="flex items-center justify-between p-4 rounded-lg bg-black/45 border border-gray-900/80 group hover:border-azure/20 transition-all duration-300">
                    <div className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-lg bg-azure/10 border border-azure/30 flex items-center justify-center text-azure">
                        <Mail size={18} />
                      </div>
                      <div>
                        <div className="text-[10px] text-gray-500 font-mono uppercase tracking-wide">Email Me</div>
                        <a href="mailto:jyothsnavakchore@gmail.com" className="text-sm font-semibold text-white hover:text-azure transition-colors break-all">
                          jyothsnavakchore@gmail.com
                        </a>
                      </div>
                    </div>
                    <button
                      onClick={() => copyToClipboard("jyothsnavakchore@gmail.com", "email")}
                      className="p-2 rounded text-gray-400 hover:text-white hover:bg-gray-900 transition-colors"
                      aria-label="Copy Email"
                    >
                      {copiedText === "email" ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                    </button>
                  </div>

                  {/* Phone */}
                  <div className="flex items-center justify-between p-4 rounded-lg bg-black/45 border border-gray-900/80 group hover:border-azure/20 transition-all duration-300">
                    <div className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-lg bg-azure/10 border border-azure/30 flex items-center justify-center text-azure">
                        <Phone size={18} />
                      </div>
                      <div>
                        <div className="text-[10px] text-gray-500 font-mono uppercase tracking-wide">Call Me</div>
                        <a href="tel:+919494579951" className="text-sm font-semibold text-white hover:text-azure transition-colors">
                          +91 9494579951
                        </a>
                      </div>
                    </div>
                    <button
                      onClick={() => copyToClipboard("+91 9494579951", "phone")}
                      className="p-2 rounded text-gray-400 hover:text-white hover:bg-gray-900 transition-colors"
                      aria-label="Copy Phone"
                    >
                      {copiedText === "phone" ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                    </button>
                  </div>

                  {/* Location */}
                  <div className="flex items-center gap-3.5 p-4 rounded-lg bg-black/45 border border-gray-900/80 group hover:border-azure/20 transition-all duration-300">
                    <div className="w-10 h-10 rounded-lg bg-azure/10 border border-azure/30 flex items-center justify-center text-azure">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <div className="text-[10px] text-gray-500 font-mono uppercase tracking-wide">Location</div>
                      <div className="text-sm font-semibold text-white">Bangalore, Karnataka, India</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="mt-8 border-t border-gray-850 pt-5">
                <div className="text-xs font-mono font-bold text-gray-500 uppercase tracking-wider mb-3">
                  Find me on professional networks
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    className="flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-gray-300 border border-gray-800 rounded-lg hover:border-azure/40 hover:text-white hover:bg-azure/5 transition-all duration-300"
                  >
                    <LinkedinIcon size={14} className="text-azure" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href="https://github.com"
                    target="_blank"
                    className="flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-gray-300 border border-gray-800 rounded-lg hover:border-azure/40 hover:text-white hover:bg-azure/5 transition-all duration-300"
                  >
                    <GithubIcon size={14} />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right validated contact form */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-6 sm:p-8 rounded-xl border border-azure/20 shadow-xl h-full relative overflow-hidden">
              <div className="absolute top-0 right-0 p-3 bg-azure/5 border-l border-b border-azure/10 text-[10px] text-azure font-mono uppercase tracking-wider rounded-bl-lg">
                Secure Mail Server
              </div>

              <h3 className="text-xl font-bold text-white mb-6">Send A Message</h3>

              {submitSuccess ? (
                <div className="h-64 flex flex-col items-center justify-center text-center gap-3 animate-fade-in">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500 flex items-center justify-center text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.3)] animate-bounce">
                    <CheckCircle2 size={28} />
                  </div>
                  <h4 className="text-lg font-bold text-white">Transmission Successful!</h4>
                  <p className="text-sm text-gray-400 max-w-sm">
                    Thank you. Your message has been routed to my personal terminal successfully. I will reach out shortly!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                  {/* Name and Email side-by-side on desktop */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label htmlFor="name" className="text-xs font-mono text-gray-400 uppercase tracking-wide">
                        Your Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        {...register("name")}
                        className={`w-full bg-black/40 border rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-azure transition-colors placeholder-gray-700 ${
                          errors.name ? "border-rose-500" : "border-gray-800"
                        }`}
                        placeholder="e.g. John Doe"
                      />
                      {errors.name && <p className="text-xs font-mono text-rose-500 mt-0.5">{errors.name.message}</p>}
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="email" className="text-xs font-mono text-gray-400 uppercase tracking-wide">
                        Email Address
                      </label>
                      <input
                        id="email"
                        type="email"
                        {...register("email")}
                        className={`w-full bg-black/40 border rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-azure transition-colors placeholder-gray-700 ${
                          errors.email ? "border-rose-500" : "border-gray-800"
                        }`}
                        placeholder="e.g. recruiter@company.com"
                      />
                      {errors.email && <p className="text-xs font-mono text-rose-500 mt-0.5">{errors.email.message}</p>}
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-1">
                    <label htmlFor="subject" className="text-xs font-mono text-gray-400 uppercase tracking-wide">
                      Message Subject
                    </label>
                    <input
                      id="subject"
                      type="text"
                      {...register("subject")}
                      className={`w-full bg-black/40 border rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-azure transition-colors placeholder-gray-700 ${
                        errors.subject ? "border-rose-500" : "border-gray-800"
                      }`}
                      placeholder="e.g. Cloud Engineer Job Opportunity"
                    />
                    {errors.subject && <p className="text-xs font-mono text-rose-500 mt-0.5">{errors.subject.message}</p>}
                  </div>

                  {/* Message */}
                  <div className="space-y-1">
                    <label htmlFor="message" className="text-xs font-mono text-gray-400 uppercase tracking-wide">
                      Message Content
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      {...register("message")}
                      className={`w-full bg-black/40 border rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-azure transition-colors placeholder-gray-700 resize-none ${
                        errors.message ? "border-rose-500" : "border-gray-800"
                      }`}
                      placeholder="Type details regarding the opening or message..."
                    />
                    {errors.message && <p className="text-xs font-mono text-rose-500 mt-0.5">{errors.message.message}</p>}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`inline-flex items-center justify-center gap-2 w-full px-5 py-3 text-sm font-semibold uppercase tracking-wider text-white bg-azure rounded-lg hover:bg-azure-hover transition-all shadow-[0_0_12px_rgba(0,120,212,0.2)] ${
                      isSubmitting ? "bg-azure/50 cursor-not-allowed text-gray-300" : ""
                    }`}
                  >
                    {isSubmitting ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send size={15} />
                        <span>Transmit Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
