"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Globe, LayoutGrid } from "lucide-react";
import SkillsGlobe from "@/components/SkillsGlobe";
import { allSkillsList, skillCategories } from "@/data/skills-data";

export default function Skills() {
  const [viewMode, setViewMode] = useState<"grid" | "globe">("grid");

  return (
    <section
      id="skills"
      className={`scroll-mt-24 py-14 px-4 sm:px-6 mx-auto transition-[max-width] duration-300 ${
        viewMode === "globe" ? "max-w-6xl" : "max-w-5xl"
      }`}
    >
      <div className="border-t border-white/10 pt-14">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Skills
          </h2>

          <div className="flex items-center gap-3">
            {/* Count Badge */}
            <div className="inline-flex items-center gap-2 text-xs font-mono text-zinc-200 bg-slate-950/70 px-3.5 py-2 rounded-full border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="font-semibold text-white">{allSkillsList.length} Skills</span>
            </div>

            {/* Redesigned Segmented Grid / Globe Toggle */}
            <div
              className="relative inline-flex items-center gap-1 p-1 rounded-2xl bg-slate-950/80 border border-white/12 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_10px_28px_-10px_rgba(0,0,0,0.75)]"
              role="group"
              aria-label="Skills view mode"
            >
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                aria-pressed={viewMode === "grid"}
                className={`group relative inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 text-xs font-semibold tracking-wide rounded-xl transition-colors cursor-pointer select-none ${
                  viewMode === "grid" ? "text-white" : "text-zinc-400 hover:text-white"
                }`}
              >
                {viewMode === "grid" && (
                  <motion.span
                    layoutId="skillsViewPill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 shadow-[0_0_20px_rgba(99,102,241,0.45),inset_0_1px_0_rgba(255,255,255,0.3)]"
                  />
                )}
                <LayoutGrid
                  className={`relative z-10 w-3.5 h-3.5 transition-colors ${
                    viewMode === "grid" ? "text-white" : "text-zinc-400 group-hover:text-indigo-300"
                  }`}
                />
                <span className="relative z-10">Grid</span>
              </button>

              <button
                type="button"
                onClick={() => setViewMode("globe")}
                aria-pressed={viewMode === "globe"}
                className={`group relative inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 text-xs font-semibold tracking-wide rounded-xl transition-colors cursor-pointer select-none ${
                  viewMode === "globe" ? "text-white" : "text-zinc-400 hover:text-white"
                }`}
              >
                {viewMode === "globe" && (
                  <motion.span
                    layoutId="skillsViewPill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 shadow-[0_0_20px_rgba(56,189,248,0.45),inset_0_1px_0_rgba(255,255,255,0.3)]"
                  />
                )}
                <Globe
                  className={`relative z-10 w-3.5 h-3.5 transition-colors ${
                    viewMode === "globe"
                      ? "text-white animate-[spin_10s_linear_infinite]"
                      : "text-zinc-400 group-hover:text-cyan-300"
                  }`}
                />
                <span className="relative z-10">Globe</span>
              </button>
            </div>
          </div>
        </div>

        {viewMode === "globe" ? (
          <SkillsGlobe />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {skillCategories.map((category) => {
              const items = allSkillsList.filter((s) => s.category === category);
              return (
                <div
                  key={category}
                  className="glass-panel rounded-2xl p-5 border border-white/10"
                >
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-3.5">
                    {category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill) => {
                      const Icon = skill.icon;
                      return (
                        <span
                          key={skill.id}
                          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-medium text-zinc-200 hover:border-white/25 hover:text-white transition-colors"
                        >
                          <Icon className="w-3.5 h-3.5 flex-shrink-0" size={14} />
                          <span>{skill.name}</span>
                        </span>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
