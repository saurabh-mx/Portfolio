"use client";

import { useState } from "react";
import { Mail, MapPin, Send, CheckCircle2, Copy, Check } from "lucide-react";
import { GithubIcon } from "@/components/SocialIcons";
import { portfolioData } from "@/data/portfolio-data";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "success">("idle");
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored if clipboard is unavailable
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    window.location.href = `mailto:${portfolioData.personal.email}?subject=${subject}&body=${body}`;
    setStatus("success");
  };

  return (
    <section id="contact" className="scroll-mt-24 py-14 px-4 sm:px-6 max-w-5xl mx-auto">
      <div className="border-t border-white/10 pt-14">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Contact
          </h2>
          <p className="mt-2 text-sm text-zinc-400">
            Open to full-stack roles, internships, and freelance projects.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Essential Info */}
          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center justify-between gap-3 p-4 rounded-2xl glass-panel border border-white/10">
              <a
                href={`mailto:${portfolioData.personal.email}`}
                className="flex items-center gap-3 min-w-0 group"
              >
                <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 flex-shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] text-zinc-400">Email</p>
                  <p className="text-sm font-medium text-white truncate group-hover:text-indigo-300 transition-colors">
                    {portfolioData.personal.email}
                  </p>
                </div>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="p-2 rounded-lg glass-pill text-zinc-400 hover:text-white transition-colors cursor-pointer flex-shrink-0"
                title="Copy email"
                aria-label="Copy email address"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            <a
              href={portfolioData.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-4 rounded-2xl glass-panel border border-white/10 hover:border-white/25 transition-colors group"
            >
              <div className="p-2 rounded-xl bg-white/5 text-white flex-shrink-0">
                <GithubIcon className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] text-zinc-400">GitHub</p>
                <p className="text-sm font-medium text-white group-hover:text-indigo-300 transition-colors">
                  {portfolioData.personal.githubDisplay}
                </p>
              </div>
            </a>

            <div className="flex items-center gap-3 p-4 rounded-2xl glass-panel border border-white/10">
              <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400 flex-shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] text-zinc-400">Location</p>
                <p className="text-sm font-medium text-white">
                  {portfolioData.personal.location}
                </p>
              </div>
            </div>
          </div>

          {/* Direct Email Form */}
          <div className="lg:col-span-7 glass-panel rounded-2xl p-6 border border-white/10">
            {status === "success" ? (
              <div className="py-8 flex flex-col items-center text-center space-y-3">
                <CheckCircle2 className="w-9 h-9 text-emerald-400" />
                <h3 className="text-base font-semibold text-white">Email app opened</h3>
                <p className="text-xs text-zinc-400 max-w-sm">
                  Your message is ready to send to {portfolioData.personal.email}.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="px-4 py-2 rounded-xl glass-pill text-xs font-medium text-zinc-300 hover:text-white cursor-pointer"
                >
                  Write Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <input
                    type="text"
                    required
                    aria-label="Your Name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-indigo-500"
                  />
                  <input
                    type="email"
                    required
                    aria-label="Your Email"
                    placeholder="Your email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <textarea
                  rows={4}
                  required
                  aria-label="Message"
                  placeholder="Write your message..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-indigo-500 resize-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  <span>Send Message</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
