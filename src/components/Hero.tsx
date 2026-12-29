"use client";

import { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Download, Mail, MapPin } from "lucide-react";
import { GithubIcon } from "@/components/SocialIcons";
import { BorderBeam } from "@/components/BorderBeam";
import { portfolioData } from "@/data/portfolio-data";

interface HeroProps {
  onOpenResume: () => void;
}

export default function Hero({ onOpenResume }: HeroProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const cardRectRef = useRef<DOMRect | null>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [isCardHovered, setIsCardHovered] = useState(false);

  const springConfig = { damping: 22, stiffness: 180 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), springConfig);

  const handleMouseEnter = () => {
    setIsCardHovered(true);
    if (cardRef.current) {
      cardRectRef.current = cardRef.current.getBoundingClientRect();
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRectRef.current;
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    setIsCardHovered(false);
    cardRectRef.current = null;
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section id="hero" className="pt-16 sm:pt-24 pb-16 px-4 sm:px-6 max-w-5xl mx-auto">
      <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-10 lg:gap-12">
        {/* Left: Essential Intro & Actions */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill mb-5 text-xs font-medium text-zinc-300">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>Open to Work</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-white leading-[1.1]">
            {portfolioData.personal.name}
          </h1>

          <p className="mt-2.5 text-lg sm:text-xl font-semibold bg-gradient-to-r from-indigo-400 via-purple-300 to-cyan-400 bg-clip-text text-transparent">
            {portfolioData.personal.title}
          </p>

          <p className="mt-4 text-sm sm:text-base text-zinc-300 max-w-lg leading-relaxed">
            I build fast, production-ready web applications with React, Next.js, TypeScript, Node.js, and Supabase.
          </p>

          {/* Primary Actions */}
          <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3">
            <a
              href="#projects"
              className="group flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium text-sm shadow-lg shadow-indigo-500/20 hover:opacity-95 transition-all"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <button
              onClick={onOpenResume}
              className="flex items-center gap-2 px-5 py-3 rounded-xl glass-panel-interactive text-zinc-200 hover:text-white font-medium text-sm cursor-pointer"
            >
              <Download className="w-4 h-4 text-indigo-400" />
              <span>CV</span>
            </button>

            <a
              href="#contact"
              className="flex items-center gap-2 px-5 py-3 rounded-xl glass-pill text-zinc-300 hover:text-white font-medium text-sm hover:bg-white/10 transition-colors"
            >
              <Mail className="w-4 h-4 text-zinc-400" />
              <span>Contact</span>
            </a>
          </div>

          {/* Essential Links Only */}
          <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs text-zinc-400">
            <a
              href={portfolioData.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              aria-label="GitHub Profile"
            >
              <GithubIcon className="w-4 h-4 text-zinc-300" />
              <span>{portfolioData.personal.githubDisplay}</span>
            </a>
            <span className="text-zinc-700">•</span>
            <a
              href={`mailto:${portfolioData.personal.email}`}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-indigo-400" />
              <span>{portfolioData.personal.email}</span>
            </a>
            <span className="text-zinc-700">•</span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-indigo-400" />
              <span>{portfolioData.personal.location}</span>
            </span>
          </div>
        </motion.div>

        {/* Right: Portrait Card with Hover Glowing Border Beam */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative flex-shrink-0"
          style={{ perspective: 1000 }}
        >
          <div
            className={`absolute -inset-2.5 rounded-[32px] bg-gradient-to-tr from-indigo-500/25 via-purple-500/20 to-cyan-400/25 blur-2xl -z-10 transition-opacity duration-500 transform-gpu ${
              isCardHovered ? "opacity-80" : "opacity-50"
            }`}
          />

          <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="relative w-60 h-72 sm:w-68 sm:h-80 md:w-72 md:h-[360px] rounded-[26px] overflow-hidden glass-panel border border-white/15 p-2 shadow-2xl shadow-indigo-950/50 cursor-pointer select-none"
          >
            {isCardHovered && (
              <BorderBeam
                size={170}
                duration={3}
                colorFrom="#38BDF8"
                colorTo="#FFFFFF"
                borderWidth={2}
                borderRadius={26}
              />
            )}

            <div className="relative w-full h-full rounded-[20px] overflow-hidden bg-slate-900">
              <motion.div
                className="relative w-full h-full"
                animate={{
                  scale: isCardHovered ? 1.36 : 1.3,
                  y: "-7%",
                  x: "1.5%",
                }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image
                  src={portfolioData.personal.avatar}
                  alt={portfolioData.personal.name}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 768px) 272px, 288px"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent pointer-events-none" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
