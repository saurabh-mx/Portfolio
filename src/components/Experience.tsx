"use client";

import { useState } from "react";
import { GraduationCap, Award, Eye, ShieldCheck } from "lucide-react";
import CertificateModal from "@/components/CertificateModal";
import { portfolioData } from "@/data/portfolio-data";

export default function Experience() {
  const [certModalOpen, setCertModalOpen] = useState(false);
  const { education, certification } = portfolioData.personal;

  return (
    <section id="experience" className="scroll-mt-24 py-14 px-4 sm:px-6 max-w-5xl mx-auto">
      <div className="border-t border-white/10 pt-14">
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-8">
          Education & Certification
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Education */}
          <div className="glass-panel rounded-2xl p-6 border border-white/10 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-400">
                  <GraduationCap className="w-4 h-4" />
                  <span>Education</span>
                </div>
                <span className="text-xs font-mono text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-0.5 rounded-full">
                  {education.expectedDate}
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-white pt-1">
                {education.degree}
              </h3>
              <p className="text-sm text-zinc-400">{education.institution}</p>
            </div>
          </div>

          {/* Vocational Certification */}
          <div className="glass-panel rounded-2xl p-6 border border-white/10 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400">
                  <Award className="w-4 h-4" />
                  <span>Certification</span>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-400">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Verified
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-white pt-1">
                {certification.title}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400">
                {certification.issuer} • {certification.duration} • Issued {certification.issueDate}
              </p>
              <p className="text-xs font-mono text-zinc-300">
                SID: <span className="text-white font-semibold">{certification.sid}</span>
              </p>
            </div>

            <button
              onClick={() => setCertModalOpen(true)}
              className="self-start inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600/20 hover:bg-indigo-600 text-indigo-300 hover:text-white border border-indigo-500/30 text-xs font-medium transition-colors cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>View Certificate</span>
            </button>
          </div>
        </div>
      </div>

      <CertificateModal
        isOpen={certModalOpen}
        onClose={() => setCertModalOpen(false)}
        imageUrl={certification.certificateUrl}
        title={certification.title}
        sid={certification.sid}
        issuer={certification.issuer}
        date={certification.issueDate}
      />
    </section>
  );
}
