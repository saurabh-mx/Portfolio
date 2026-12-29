"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Globe, LayoutGrid } from "lucide-react";
import SkillsGlobe from "@/components/SkillsGlobe";
import { allSkillsList, skillCategories } from "@/data/skills-data";

export default function Skills() {
  const [viewMode, setViewMode] = useState<"grid" | "globe">("grid");

  return (
    <section id="skills" className="scroll-mt-24 py-14 px-4 sm:px-6 max-w-5xl mx-auto">
      <div className="border-t border-white/10 pt-14">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Skills
          </h2>

          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-2 text-xs font-mono text-zinc-300 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="font-semibold text-white">{allSkillsList.length} Skills</span>
            </div>

            {/* Grid / Globe View Toggle */}
            <div
              className="flex items-center gap-1 p-1 rounded-xl glass-panel border border-white/10"
              role="group"
              aria-label="Skills view mode"
            >
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                aria-pressed={viewMode === "grid"}
                className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                  viewMode === "grid" ? "text-white" : "text-zinc-400 hover:text-white"
                }`}
              >
                {viewMode === "grid" && (
                  <motion.div
                    layoutId="skillsViewPill"
                    className="absolute inset-0 rounded-lg bg-indigo-600 -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Grid</span>
              </button>

              <button
                type="button"
                onClick={() => setViewMode("globe")}
                aria-pressed={viewMode === "globe"}
                className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                  viewMode === "globe" ? "text-white" : "text-zinc-400 hover:text-white"
                }`}
              >
                {viewMode === "globe" && (
                  <motion.div
                    layoutId="skillsViewPill"
                    className="absolute inset-0 rounded-lg bg-indigo-600 -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <Globe className="w-3.5 h-3.5" />
                <span>Globe</span>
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
