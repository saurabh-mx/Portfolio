"use client";

import { allSkillsList, skillCategories } from "@/data/skills-data";

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 py-14 px-4 sm:px-6 max-w-5xl mx-auto">
      <div className="border-t border-white/10 pt-14">
        <div className="flex items-center justify-between gap-4 mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Skills
          </h2>
          <div className="flex items-center gap-2 text-xs font-mono text-zinc-300 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="font-semibold text-white">{allSkillsList.length} Skills</span>
          </div>
        </div>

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
      </div>
    </section>
  );
}
