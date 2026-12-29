"use client";

import { useState } from "react";
import { Mail, MapPin, Copy, Check } from "lucide-react";
import { GithubIcon } from "@/components/SocialIcons";
import { portfolioData } from "@/data/portfolio-data";

export default function Contact() {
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

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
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
            <div className="min-w-0">
              <p className="text-[11px] text-zinc-400">GitHub</p>
              <p className="text-sm font-medium text-white truncate group-hover:text-indigo-300 transition-colors">
                {portfolioData.personal.githubDisplay}
              </p>
            </div>
          </a>

          <div className="flex items-center gap-3 p-4 rounded-2xl glass-panel border border-white/10">
            <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400 flex-shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] text-zinc-400">Location</p>
              <p className="text-sm font-medium text-white truncate">
                {portfolioData.personal.location}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
