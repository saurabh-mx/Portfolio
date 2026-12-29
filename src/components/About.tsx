"use client";

import { useState } from "react";
import { Layers, Radio, Database } from "lucide-react";
import { BorderBeam } from "@/components/BorderBeam";
import { portfolioData } from "@/data/portfolio-data";

const focusAreas = [
  {
    icon: Layers,
    title: "Frontend Architecture",
    desc: "Fast, accessible interfaces with Next.js, React 19, TypeScript, and Tailwind CSS.",
    accent: "#38BDF8",
  },
  {
    icon: Radio,
    title: "Real-Time Systems",
    desc: "Low-latency WebSocket pipelines with Socket.IO and Supabase live sync.",
    accent: "#A855F7",
  },
  {
    icon: Database,
    title: "Backend & Security",
    desc: "REST APIs, PostgreSQL, Prisma ORM, Supabase RLS, and JWT authentication.",
    accent: "#3ECF8E",
  },
];

export default function About() {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section id="about" className="scroll-mt-24 py-14 px-4 sm:px-6 max-w-5xl mx-auto">
      <div className="border-t border-white/10 pt-14">
        <div className="max-w-3xl mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            About
          </h2>
          <p className="mt-3 text-sm sm:text-base text-zinc-300 leading-relaxed">
            {portfolioData.personal.bio}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {focusAreas.map((item, idx) => {
            const Icon = item.icon;
            const isActive = activeIndex === idx;
            return (
              <div
                key={item.title}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                style={{
                  borderColor: isActive ? item.accent : "rgba(255, 255, 255, 0.08)",
                }}
                className="relative overflow-hidden glass-panel rounded-2xl p-5 border transition-colors cursor-pointer"
              >
                {isActive && (
                  <BorderBeam
                    size={120}
                    duration={3.5}
                    colorFrom={item.accent}
                    colorTo="#FFFFFF"
                    borderWidth={1.5}
                    borderRadius={16}
                  />
                )}
                <div
                  className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-3"
                  style={{ color: item.accent }}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                <p className="mt-1.5 text-xs text-zinc-400 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
