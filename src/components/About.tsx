"use client";

import { useState } from "react";
import { ArrowRight, Layers, Radio, ShieldCheck, CheckCircle2 } from "lucide-react";
import { BorderBeam } from "@/components/BorderBeam";

const proofPoints = [
  { value: "4+ Shipped", label: "Live production apps" },
  { value: "End-to-End", label: "UI, APIs & PostgreSQL" },
  { value: "Real-Time", label: "Socket.IO & live sync" },
  { value: "VT Certified", label: "KodeZen • B.Tech '27" },
];

const valuePillars = [
  {
    icon: Layers,
    eyebrow: "Frontend That Converts",
    title: "Fast, Sharp Interfaces",
    desc: "Mobile-first Next.js, React 19, and Tailwind apps that feel snappy on every device and turn visitors into users.",
    accent: "#38BDF8",
  },
  {
    icon: Radio,
    eyebrow: "Real-Time Reliability",
    title: "Live Data, Zero Lag",
    desc: "Instant stream overlays, live bidding updates, and synced dashboards built with Socket.IO and Supabase.",
    accent: "#A855F7",
  },
  {
    icon: ShieldCheck,
    eyebrow: "Production Security",
    title: "Clean, Trustworthy Backends",
    desc: "Structured REST APIs, PostgreSQL schemas, Supabase Row-Level Security, and JWT + bcrypt auth ready for real users.",
    accent: "#3ECF8E",
  },
];

export default function About() {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section id="about" className="scroll-mt-24 py-14 px-4 sm:px-6 max-w-5xl mx-auto">
      <div className="border-t border-white/10 pt-14 space-y-8">
        {/* Top Eyebrow + Hiring Status */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-indigo-400">
            About Me
          </span>
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[11px] font-medium text-emerald-300">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
            </span>
            Available for Full-Time Roles & Freelance
          </span>
        </div>

        {/* Catchy Pitch Headline & Value Proposition */}
        <div className="max-w-3xl">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-[1.15]">
            I turn ideas into fast,{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-300 to-cyan-400 bg-clip-text text-transparent">
              shippable web products.
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
            Whether you&apos;re hiring a full-stack engineer who owns features end-to-end or launching a product for your business, I handle the entire build—from database design and secure APIs to responsive, polished UIs deployed live.
          </p>
        </div>

        {/* Clean Hairline Proof Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-5 border-y border-white/10">
          {proofPoints.map((item) => (
            <div key={item.value} className="space-y-0.5">
              <p className="text-base sm:text-lg font-bold text-white tracking-tight">
                {item.value}
              </p>
              <p className="text-xs text-zinc-400">{item.label}</p>
            </div>
          ))}
        </div>

        {/* 3 Outcome-Focused Cards (with BorderBeam highlight) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {valuePillars.map((item, idx) => {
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
                    size={130}
                    duration={3.5}
                    colorFrom={item.accent}
                    colorTo="#FFFFFF"
                    borderWidth={1.5}
                    borderRadius={16}
                  />
                )}
                <div className="flex items-center justify-between gap-2 mb-3.5">
                  <div
                    className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0"
                    style={{ color: item.accent }}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span
                    className="text-[10px] font-mono uppercase tracking-wider font-semibold"
                    style={{ color: item.accent }}
                  >
                    {item.eyebrow}
                  </span>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-[13px] text-zinc-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Crisp Client & Hiring Callout Bar */}
        <div className="glass-panel rounded-2xl px-5 py-4 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-sm text-zinc-200">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <span>
              Looking for a developer who ships clean code without hand-holding?
            </span>
          </div>

          <div className="flex items-center gap-2.5 flex-shrink-0">
            <a
              href="#projects"
              className="px-4 py-2 rounded-xl glass-pill text-xs font-medium text-zinc-200 hover:text-white hover:bg-white/10 transition-colors"
            >
              See Live Work
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-xs font-semibold shadow-lg shadow-indigo-500/20 hover:opacity-95 transition-opacity"
            >
              <span>Let&apos;s Talk</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
