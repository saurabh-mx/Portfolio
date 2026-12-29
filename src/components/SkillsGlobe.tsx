"use client";

import { useEffect, useRef, useState } from "react";
import { ExternalLink, FolderGit2, Pause, Play, RotateCcw } from "lucide-react";
import { GithubIcon } from "@/components/SocialIcons";
import { portfolioData, Project } from "@/data/portfolio-data";
import { allSkillsList, skillCategories, SkillItem } from "@/data/skills-data";

interface SkillProjectRef {
  projectId: string;
  usage: string;
}

const SKILL_ONE_LINER: Record<string, string> = {
  react: "Component-driven UIs with hooks and reactive state.",
  nextjs: "App Router, Server Components, and hybrid SSR/SSG.",
  typescript: "End-to-end static type safety across client and server.",
  javascript: "Modern ES6+, async workflows, and browser APIs.",
  tailwind: "Utility-first responsive layouts and dark glass styling.",
  vite: "Fast HMR dev server and optimized production bundles.",
  nodejs: "Event-driven REST APIs and real-time backend servers.",
  express: "Modular HTTP routing, middleware, and auth APIs.",
  postgresql: "Normalized relational schemas with ACID integrity.",
  prisma: "Type-safe ORM modeling and automated DB migrations.",
  supabase: "Hosted Postgres, auth, real-time sync, and RLS security.",
  socketio: "Low-latency bidirectional WebSocket event channels.",
  html5: "Semantic, accessible markup and SEO-ready structure.",
  css3: "Flexbox/Grid layouts, animations, and 3D transforms.",
  python: "Algorithms, data parsing, and automation scripts.",
  sql: "Relational queries, joins, indexing, and constraints.",
  restapi: "Clean JSON endpoints with validation and HTTP standards.",
  jwt: "Stateless token auth with bcrypt password hashing.",
  git: "Branch workflows, version history, and Vercel CI/CD.",
  responsive: "Mobile-first, adaptive interfaces across screen sizes.",
};

const SKILL_PROJECTS: Record<string, SkillProjectRef[]> = {
  react: [
    { projectId: "upi-stream-overlay", usage: "Streamer dashboard and live OBS overlay widgets." },
    { projectId: "hr-management-portal", usage: "Drag-and-drop pipelines and employee views." },
    { projectId: "race-bidding", usage: "Live race-bidding UI and analytics charts." },
  ],
  nextjs: [
    { projectId: "race-bidding", usage: "Next.js 16 App Router live bidding platform." },
    { projectId: "laxman-phool-bhandar", usage: "Responsive service catalog and event showcase." },
  ],
  typescript: [
    { projectId: "hr-management-portal", usage: "Typed employee state, forms, and Supabase queries." },
    { projectId: "race-bidding", usage: "Strongly typed odds data and bidding flows." },
    { projectId: "laxman-phool-bhandar", usage: "Typed catalog entries and booking inquiries." },
  ],
  javascript: [
    { projectId: "upi-stream-overlay", usage: "Real-time Socket.IO event handlers and timers." },
    { projectId: "hr-management-portal", usage: "CSV parsing and dynamic QR/badge export logic." },
  ],
  tailwind: [
    { projectId: "upi-stream-overlay", usage: "Tailwind CSS v4 dashboard and transparent OBS themes." },
    { projectId: "hr-management-portal", usage: "Responsive HR portal panels and Radix UI styling." },
    { projectId: "race-bidding", usage: "Live video and odds card layouts." },
    { projectId: "laxman-phool-bhandar", usage: "Mobile-first floral gallery and pricing cards." },
  ],
  vite: [
    { projectId: "upi-stream-overlay", usage: "Fast React 19 client bundling and HMR dev server." },
    { projectId: "hr-management-portal", usage: "Optimized SPA build pipeline for Vercel." },
  ],
  nodejs: [
    { projectId: "upi-stream-overlay", usage: "Express 5 backend API and Socket.IO event server." },
  ],
  express: [
    { projectId: "upi-stream-overlay", usage: "Workspace-scoped RBAC routes and auth middleware." },
  ],
  postgresql: [
    { projectId: "upi-stream-overlay", usage: "Relational storage managed via Drizzle ORM." },
    { projectId: "hr-management-portal", usage: "Supabase Postgres employee directory tables." },
    { projectId: "race-bidding", usage: "Persistent race odds and bidding records." },
  ],
  supabase: [
    { projectId: "hr-management-portal", usage: "SSR auth backend and employee directory storage." },
    { projectId: "race-bidding", usage: "Real-time state sync for live race bidding." },
    { projectId: "laxman-phool-bhandar", usage: "Inquiry database protected by Row-Level Security." },
  ],
  socketio: [
    { projectId: "upi-stream-overlay", usage: "Sub-second donation, timer, and leaderboard sync." },
  ],
  html5: [
    { projectId: "upi-stream-overlay", usage: "Embeddable OBS browser-source widget markup." },
    { projectId: "laxman-phool-bhandar", usage: "Semantic catalog and event gallery pages." },
  ],
  css3: [
    { projectId: "upi-stream-overlay", usage: "Animated progress bars and overlay styling." },
    { projectId: "laxman-phool-bhandar", usage: "Responsive gallery grids and transitions." },
  ],
  sql: [
    { projectId: "upi-stream-overlay", usage: "Donations, goals, and workspace relational queries." },
    { projectId: "hr-management-portal", usage: "Structured employee and department records." },
    { projectId: "laxman-phool-bhandar", usage: "Booking table schemas and RLS policies." },
  ],
  restapi: [
    { projectId: "upi-stream-overlay", usage: "Moderator, goal, and stream asset endpoints." },
    { projectId: "hr-management-portal", usage: "CRUD data syncing with TanStack Query cache." },
    { projectId: "laxman-phool-bhandar", usage: "WhatsApp inquiry and booking submission flow." },
  ],
  jwt: [
    { projectId: "upi-stream-overlay", usage: "JWT tokens and bcrypt hashing for workspace RBAC." },
  ],
  git: [
    { projectId: "upi-stream-overlay", usage: "Source control and automated Vercel deployment." },
    { projectId: "hr-management-portal", usage: "Feature workflow and CI/CD hosting on GitHub." },
    { projectId: "race-bidding", usage: "Versioned repository with live Vercel deploys." },
    { projectId: "laxman-phool-bhandar", usage: "Managed repository and continuous deployment." },
  ],
  responsive: [
    { projectId: "hr-management-portal", usage: "Adaptive dashboard and employee cards on mobile." },
    { projectId: "laxman-phool-bhandar", usage: "Mobile-first event showcase and booking flow." },
    { projectId: "race-bidding", usage: "Responsive video player and odds charts." },
  ],
};

const PROJECTS_BY_ID: Record<string, Project> = Object.fromEntries(
  portfolioData.projects.map((p) => [p.id, p])
);

interface SpherePoint {
  x: number;
  y: number;
  z: number;
}

interface OrbitConfig {
  id: number;
  radiusScale: number;
  speed: number;
  cosInc: number;
  sinInc: number;
  cosRoll: number;
  sinRoll: number;
  color: string;
  categories: string[];
}

const makeOrbit = (
  id: number,
  radiusScale: number,
  speed: number,
  incDeg: number,
  rollDeg: number,
  color: string,
  categories: string[]
): OrbitConfig => {
  const inc = (incDeg * Math.PI) / 180;
  const roll = (rollDeg * Math.PI) / 180;
  return {
    id,
    radiusScale,
    speed,
    cosInc: Math.cos(inc),
    sinInc: Math.sin(inc),
    cosRoll: Math.cos(roll),
    sinRoll: Math.sin(roll),
    color,
    categories,
  };
};

// 3 concentric tilted planetary rings orbiting the center "WEB" core
const ORBITS: OrbitConfig[] = [
  makeOrbit(0, 0.54, 0.0085, 5, -4, "#38BDF8", ["Frontend Development"]),
  makeOrbit(1, 0.77, 0.0054, -4, 5, "#818CF8", ["Programming Languages", "API & Web Architecture"]),
  makeOrbit(2, 1.0, 0.0036, 4, -3, "#34D399", ["Backend & Databases"]),
];

function getOrbitIndexForCategory(category: string): number {
  const found = ORBITS.find((o) => o.categories.includes(category));
  return found ? found.id : 1;
}

interface PlanetPlacement {
  orbitIndex: number;
  baseAngle: number;
}

const PLANET_PLACEMENTS: PlanetPlacement[] = (() => {
  const groups: number[][] = [[], [], []];
  allSkillsList.forEach((skill, idx) => {
    groups[getOrbitIndexForCategory(skill.category)].push(idx);
  });

  const placements: PlanetPlacement[] = new Array(allSkillsList.length);
  groups.forEach((indices, orbitIndex) => {
    const count = indices.length || 1;
    const phaseShift = orbitIndex * 0.65;
    indices.forEach((skillIdx, pos) => {
      placements[skillIdx] = {
        orbitIndex,
        baseAngle: phaseShift + (pos / count) * Math.PI * 2,
      };
    });
  });
  return placements;
})();

function sampleOrbitPoint(orbit: OrbitConfig, theta: number): SpherePoint {
  const bx = Math.cos(theta) * orbit.radiusScale;
  const bz = Math.sin(theta) * orbit.radiusScale;
  const y1 = -bz * orbit.sinInc;
  const z1 = bz * orbit.cosInc;
  const x2 = bx * orbit.cosRoll - y1 * orbit.sinRoll;
  const y2 = bx * orbit.sinRoll + y1 * orbit.cosRoll;
  return { x: x2, y: y2, z: z1 };
}

// Deterministic background starfield motes
const STARS = Array.from({ length: 42 }, (_, i) => {
  const a = ((i * 73 + 19) % 100) / 100;
  const b = ((i * 41 + 37) % 100) / 100;
  const r = 0.7 + (i % 3) * 0.45;
  const phase = (i * 1.37) % (Math.PI * 2);
  return { x: a, y: b, r, phase };
});

// Precompute short labels so orbiting badges remain compact and airy
const SHORT_LABELS: Record<string, string> = {
  responsive: "Responsive UI",
  jwt: "JWT Auth",
  prisma: "Prisma",
  tailwind: "Tailwind",
  typescript: "TypeScript",
  javascript: "JavaScript",
  postgresql: "PostgreSQL",
  git: "Git & GitHub",
};

const CATEGORY_SHORT: Record<string, string> = {
  All: "All",
  "Frontend Development": "Frontend",
  "Programming Languages": "Languages",
  "Backend & Databases": "Backend",
  "API & Web Architecture": "API & UI",
};

function projectPoint(
  x: number,
  y: number,
  z: number,
  cosY: number,
  sinY: number,
  cosX: number,
  sinX: number,
  radius: number,
  cx: number,
  cy: number
) {
  const x1 = x * cosY - z * sinY;
  const z1 = x * sinY + z * cosY;
  const y2 = y * cosX - z1 * sinX;
  const z2 = y * sinX + z1 * cosX;
  const perspective = 1.85 / (2.55 - z2 * 0.72);
  return {
    sx: cx + x1 * radius * perspective,
    sy: cy + y2 * radius * perspective,
    tx: x1 * radius * perspective,
    ty: y2 * radius * perspective,
    z2,
    depth: (z2 + 1) * 0.5,
  };
}

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return `rgba(129, 140, 248, ${alpha})`;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export default function SkillsGlobe() {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nodeRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [activeSkill, setActiveSkill] = useState<SkillItem>(allSkillsList[0]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [isPaused, setIsPaused] = useState<boolean>(false);

  const uiRef = useRef({
    activeId: allSkillsList[0].id,
    activeCategory: allSkillsList[0].category as string,
    activeColor: allSkillsList[0].brandColor,
    filterCategory: "All",
    paused: false,
  });

  useEffect(() => {
    uiRef.current.activeId = activeSkill.id;
    uiRef.current.activeCategory = activeSkill.category;
    uiRef.current.activeColor = activeSkill.brandColor;
  }, [activeSkill]);

  useEffect(() => {
    uiRef.current.filterCategory = selectedCategory;
  }, [selectedCategory]);

  useEffect(() => {
    uiRef.current.paused = isPaused;
  }, [isPaused]);

  const rotationRef = useRef({
    angleX: 0.56,
    angleY: -0.18,
    vx: 0,
    vy: 0,
    time: 0,
    orbitAngles: [0, 0, 0],
    radius: 196,
    size: 460,
    isPointerDown: false,
    isDragging: false,
    hasDragged: false,
    isHovered: false,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
    targetAngleX: null as number | null,
    targetAngleY: null as number | null,
  });

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const updateSize = () => {
      const width = stage.clientWidth;
      if (!width) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      rotationRef.current.size = width;
      rotationRef.current.radius = Math.min(186, Math.max(108, width * 0.395));
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(width * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(stage);

    const drawOrbitRing = (
      orbit: OrbitConfig,
      cosY: number,
      sinY: number,
      cosX: number,
      sinX: number,
      radius: number,
      cx: number,
      cy: number,
      highlighted: boolean,
      dimmed: boolean
    ) => {
      const steps = 96;
      const frontAlpha = highlighted ? 0.58 : dimmed ? 0.08 : 0.28;
      const backAlpha = highlighted ? 0.22 : dimmed ? 0.03 : 0.1;
      const lineWidth = highlighted ? 1.5 : 1;
      const frontColor = hexToRgba(orbit.color, frontAlpha);
      const backColor = hexToRgba(orbit.color, backAlpha);

      let prev = sampleOrbitPoint(orbit, 0);
      let pp = projectPoint(prev.x, prev.y, prev.z, cosY, sinY, cosX, sinX, radius, cx, cy);
      ctx.lineWidth = lineWidth;

      for (let s = 1; s <= steps; s++) {
        const t = (s / steps) * Math.PI * 2;
        const curr = sampleOrbitPoint(orbit, t);
        const cp = projectPoint(curr.x, curr.y, curr.z, cosY, sinY, cosX, sinX, radius, cx, cy);
        const avgZ = (pp.z2 + cp.z2) * 0.5;
        ctx.beginPath();
        ctx.moveTo(pp.sx, pp.sy);
        ctx.lineTo(cp.sx, cp.sy);
        ctx.strokeStyle = avgZ >= 0 ? frontColor : backColor;
        ctx.stroke();
        prev = curr;
        pp = cp;
      }
    };

    const renderFrame = () => {
      const { angleX, angleY, radius, size, orbitAngles, time } = rotationRef.current;
      const { activeId, activeCategory, activeColor, filterCategory } = uiRef.current;
      const cx = size * 0.5;
      const cy = size * 0.5;
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      ctx.clearRect(0, 0, size, size);

      // Subtle twinkling starfield backdrop
      for (const star of STARS) {
        const alpha = 0.14 + 0.16 * (0.5 + 0.5 * Math.sin(time * 0.03 + star.phase));
        ctx.fillStyle = `rgba(226, 232, 240, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(star.x * size, star.y * size, star.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Soft cosmic corona halo radiating from center "WEB" sun
      const coronaGrad = ctx.createRadialGradient(cx, cy, radius * 0.08, cx, cy, radius * 0.92);
      coronaGrad.addColorStop(0, "rgba(56, 189, 248, 0.24)");
      coronaGrad.addColorStop(0.28, "rgba(99, 102, 241, 0.16)");
      coronaGrad.addColorStop(0.6, "rgba(168, 85, 247, 0.05)");
      coronaGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = coronaGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 0.92, 0, Math.PI * 2);
      ctx.fill();

      // Determine highlighted orbit
      const activeOrbitIndex = getOrbitIndexForCategory(activeCategory);
      const filterOrbitIndex =
        filterCategory === "All" ? null : getOrbitIndexForCategory(filterCategory);

      // Draw all 3 concentric 3D planetary orbital tracks
      for (const orbit of ORBITS) {
        const isHighlighted =
          filterOrbitIndex !== null
            ? orbit.id === filterOrbitIndex
            : orbit.id === activeOrbitIndex;
        const isDimmed = filterOrbitIndex !== null && orbit.id !== filterOrbitIndex;
        drawOrbitRing(
          orbit,
          cosY,
          sinY,
          cosX,
          sinX,
          radius,
          cx,
          cy,
          isHighlighted,
          isDimmed
        );
      }

      // Project every skill planet along its own orbit
      const projected = allSkillsList.map((_, i) => {
        const { orbitIndex, baseAngle } = PLANET_PLACEMENTS[i];
        const orbit = ORBITS[orbitIndex];
        const theta = baseAngle + orbitAngles[orbitIndex];
        const pt3 = sampleOrbitPoint(orbit, theta);
        return projectPoint(pt3.x, pt3.y, pt3.z, cosY, sinY, cosX, sinX, radius, cx, cy);
      });

      // Subtle glowing tether beam from center "WEB" Sun to the selected skill planet
      let activeIndex = 0;
      for (let i = 0; i < allSkillsList.length; i++) {
        if (allSkillsList[i].id === activeId) {
          activeIndex = i;
          break;
        }
      }
      const ap = projected[activeIndex];
      const beamGrad = ctx.createLinearGradient(cx, cy, ap.sx, ap.sy);
      beamGrad.addColorStop(0, "rgba(186, 230, 253, 0.55)");
      beamGrad.addColorStop(1, hexToRgba(activeColor, 0.72));
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(ap.sx, ap.sy);
      ctx.strokeStyle = beamGrad;
      ctx.lineWidth = 1.4;
      ctx.setLineDash([4, 4]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Update DOM skill planet nodes (zero React re-renders)
      for (let i = 0; i < projected.length; i++) {
        const el = nodeRefs.current[i];
        if (!el) continue;

        const skill = allSkillsList[i];
        const pt = projected[i];
        const matchesFilter =
          filterCategory === "All" || skill.category === filterCategory;
        const isActive = skill.id === activeId;

        const scale = isActive
          ? 0.96 + pt.depth * 0.24
          : 0.66 + pt.depth * 0.4;

        let opacity = 0.38 + pt.depth * 0.62;
        if (!matchesFilter) {
          opacity *= 0.22;
        } else if (isActive) {
          opacity = 1;
        }

        el.style.transform = `translate3d(${pt.tx.toFixed(1)}px, ${pt.ty.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        // Back planets pass behind WEB Sun (zIndex 50); front planets pass in front
        const baseZ = pt.z2 >= 0 ? 55 + Math.round(pt.depth * 40) : 10 + Math.round(pt.depth * 35);
        el.style.zIndex = String(isActive ? 120 : baseZ);
      }
    };

    renderFrame();

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(48, now - lastTime) / 16.667;
      lastTime = now;

      const state = rotationRef.current;

      if (state.targetAngleX !== null && state.targetAngleY !== null) {
        const dx = state.targetAngleX - state.angleX;
        const dy = state.targetAngleY - state.angleY;
        const lerp = 1 - Math.pow(0.86, dt);
        state.angleX += dx * lerp;
        state.angleY += dy * lerp;
        if (Math.abs(dx) < 0.002 && Math.abs(dy) < 0.002) {
          state.angleX = state.targetAngleX;
          state.angleY = state.targetAngleY;
          state.targetAngleX = null;
          state.targetAngleY = null;
        }
      } else if (!state.isDragging) {
        if (Math.abs(state.vx) > 0.0001 || Math.abs(state.vy) > 0.0001) {
          state.angleY += state.vx * dt;
          state.angleX = Math.max(0.16, Math.min(1.34, state.angleX + state.vy * dt));
          const decay = Math.pow(0.93, dt);
          state.vx *= decay;
          state.vy *= decay;
        }
      }

      if (!state.isHovered && !state.isDragging && !uiRef.current.paused && !prefersReducedMotion) {
        state.time += dt;
        for (let o = 0; o < ORBITS.length; o++) {
          state.orbitAngles[o] += ORBITS[o].speed * dt;
        }
      }

      renderFrame();
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = rotationRef.current;
    state.isPointerDown = true;
    state.isDragging = false;
    state.hasDragged = false;
    state.targetAngleX = null;
    state.targetAngleY = null;
    state.startX = e.clientX;
    state.startY = e.clientY;
    state.lastX = e.clientX;
    state.lastY = e.clientY;
    state.vx = 0;
    state.vy = 0;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = rotationRef.current;
    if (!state.isPointerDown) return;

    if (!state.isDragging) {
      const dist = Math.hypot(e.clientX - state.startX, e.clientY - state.startY);
      if (dist < 4) return;
      state.isDragging = true;
      state.hasDragged = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }

    const dx = e.clientX - state.lastX;
    const dy = e.clientY - state.lastY;
    state.lastX = e.clientX;
    state.lastY = e.clientY;

    const rx = dx * 0.007;
    const ry = -dy * 0.007;
    state.angleY += rx;
    state.angleX = Math.max(0.16, Math.min(1.34, state.angleX + ry));
    state.vx = rx;
    state.vy = ry;
  };

  const handlePointerEnd = () => {
    rotationRef.current.isPointerDown = false;
    rotationRef.current.isDragging = false;
  };

  const handleResetView = () => {
    rotationRef.current.vx = 0;
    rotationRef.current.vy = 0;
    rotationRef.current.targetAngleX = 0.56;
    rotationRef.current.targetAngleY = -0.18;
    setSelectedCategory("All");
    setIsPaused(false);
  };

  const handleCategoryClick = (cat: string) => {
    setSelectedCategory(cat);
    if (cat !== "All") {
      const firstMatch = allSkillsList.find((s) => s.category === cat);
      if (firstMatch) setActiveSkill(firstMatch);
    }
  };

  const ActiveIcon = activeSkill.icon;
  const filterOptions = ["All", ...skillCategories];
  const oneLineDescription = SKILL_ONE_LINER[activeSkill.id] || activeSkill.description;
  const relatedProjects = (SKILL_PROJECTS[activeSkill.id] || [])
    .map((ref) => ({
      project: PROJECTS_BY_ID[ref.projectId],
      usage: ref.usage,
    }))
    .filter((entry): entry is { project: Project; usage: string } => Boolean(entry.project));

  return (
    <div className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/75 via-slate-950/85 to-[#080c18]/90 backdrop-blur-xl shadow-[0_24px_60px_-20px_rgba(0,0,0,0.75)] overflow-hidden">
      {/* Subtle Top Gradient Accent Hairline */}
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 p-5 sm:p-7">
        {/* Left: 3D Globe Stage */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <div
            ref={stageRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            onPointerEnter={() => {
              rotationRef.current.isHovered = true;
            }}
            onPointerLeave={() => {
              rotationRef.current.isHovered = false;
              rotationRef.current.isPointerDown = false;
              rotationRef.current.isDragging = false;
            }}
            className="relative w-full max-w-[460px] aspect-square cursor-grab active:cursor-grabbing select-none touch-none"
            aria-label="Interactive 3D solar system of web skills orbiting the center WEB core. Drag to tilt and select a skill."
          >
            {/* High-DPI 3D Canvas Orbital Rings, Starfield & Sun-to-Planet Beam */}
            <canvas
              ref={canvasRef}
              className="absolute inset-0 w-full h-full pointer-events-none"
            />

            {/* Center "WEB" Solar Core */}
            <button
              type="button"
              onClick={() => {
                if (rotationRef.current.hasDragged) return;
                setSelectedCategory("All");
              }}
              aria-label="WEB core — click to highlight all orbits"
              style={{ zIndex: 50 }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 sm:w-[74px] sm:h-[74px] rounded-full bg-gradient-to-br from-indigo-500/45 via-purple-600/40 to-cyan-400/45 border border-cyan-300/60 backdrop-blur-md flex items-center justify-center cursor-pointer shadow-[0_0_36px_rgba(99,102,241,0.55),0_0_70px_rgba(56,189,248,0.28),inset_0_0_20px_rgba(186,230,253,0.28)] hover:scale-105 transition-transform"
            >
              <span className="absolute -inset-1.5 rounded-full border border-cyan-300/25 animate-pulse pointer-events-none" />
              <span className="text-xs sm:text-sm font-black tracking-[0.2em] pl-[0.2em] text-white drop-shadow-[0_0_10px_rgba(56,189,248,0.85)]">
                WEB
              </span>
            </button>

            {/* Orbiting Compact Icon Orbs */}
            {allSkillsList.map((skill, idx) => {
              const Icon = skill.icon;
              const isSelected = activeSkill.id === skill.id;
              const label = SHORT_LABELS[skill.id] || skill.name;

              return (
                <button
                  key={skill.id}
                  type="button"
                  ref={(el) => {
                    nodeRefs.current[idx] = el;
                  }}
                  onClick={() => {
                    if (rotationRef.current.hasDragged) return;
                    setActiveSkill(skill);
                  }}
                  onFocus={() => setActiveSkill(skill)}
                  aria-label={`${skill.name} (${skill.category})`}
                  aria-pressed={isSelected}
                  style={{
                    transform: "translate3d(0, 0, 0) translate(-50%, -50%) scale(1)",
                  }}
                  className="absolute left-1/2 top-1/2 flex flex-col items-center gap-1 cursor-pointer group focus:outline-none will-change-transform"
                >
                  <span
                    style={{
                      borderColor: isSelected
                        ? skill.brandColor
                        : "rgba(255, 255, 255, 0.16)",
                      boxShadow: isSelected
                        ? `0 0 22px ${skill.glowColor}, inset 0 0 10px ${skill.glowColor}`
                        : "0 4px 12px rgba(0, 0, 0, 0.45)",
                      backgroundColor: isSelected
                        ? "rgba(15, 23, 42, 0.96)"
                        : "rgba(10, 14, 26, 0.88)",
                    }}
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border flex items-center justify-center transition-colors group-hover:border-white/50"
                  >
                    <Icon className="w-[18px] h-[18px] sm:w-5 sm:h-5" size={20} />
                  </span>

                  <span
                    style={{
                      borderColor: isSelected
                        ? hexToRgba(skill.brandColor, 0.65)
                        : "rgba(255, 255, 255, 0.08)",
                    }}
                    className={`px-1.5 py-[1px] rounded-md border text-[9.5px] sm:text-[10px] font-medium leading-tight whitespace-nowrap backdrop-blur-md transition-colors ${
                      isSelected
                        ? "bg-slate-900/95 text-white"
                        : "bg-slate-950/75 text-zinc-300 group-hover:text-white"
                    }`}
                  >
                    {label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Minimal Playback Controls Under Globe */}
          <div className="mt-2 flex items-center gap-2 text-[11px] font-mono text-zinc-400">
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/10 border border-white/10 text-zinc-300 hover:text-white transition-colors cursor-pointer"
              aria-label={isPaused ? "Resume rotation" : "Pause rotation"}
            >
              {isPaused ? (
                <>
                  <Play className="w-3 h-3 text-emerald-400" />
                  <span>Play</span>
                </>
              ) : (
                <>
                  <Pause className="w-3 h-3 text-cyan-400" />
                  <span>Pause</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleResetView}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/10 border border-white/10 text-zinc-300 hover:text-white transition-colors cursor-pointer"
              aria-label="Reset globe view"
            >
              <RotateCcw className="w-3 h-3 text-indigo-400" />
              <span>Reset</span>
            </button>

            <span className="hidden sm:inline text-zinc-500 pl-1">Drag to spin</span>
          </div>
        </div>

        {/* Right: Focused Skill Details & Category Highlight */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          {/* Category Highlight Selector */}
          <div>
            <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 mb-2">
              Highlight Orbit
            </p>
            <div className="flex flex-wrap gap-1.5">
              {filterOptions.map((cat) => {
                const isCatActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategoryClick(cat)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-all cursor-pointer ${
                      isCatActive
                        ? "bg-gradient-to-r from-indigo-500/25 to-cyan-500/20 text-white border-cyan-400/50 shadow-[0_0_12px_rgba(56,189,248,0.2)]"
                        : "bg-white/[0.03] text-zinc-400 border-white/10 hover:text-white hover:border-white/20"
                    }`}
                  >
                    {CATEGORY_SHORT[cat] || cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Skill Card */}
          <div
            style={{
              borderColor: hexToRgba(activeSkill.brandColor, 0.45),
              boxShadow: `0 0 32px -12px ${activeSkill.glowColor}`,
            }}
            className="rounded-2xl border bg-slate-950/75 p-5 space-y-4 transition-all"
          >
            {/* Skill Header + 1-Line Description */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-3.5">
                <div
                  style={{
                    borderColor: hexToRgba(activeSkill.brandColor, 0.65),
                    boxShadow: `0 0 20px ${activeSkill.glowColor}`,
                  }}
                  className="w-11 h-11 rounded-2xl bg-slate-900 border flex items-center justify-center flex-shrink-0"
                >
                  <ActiveIcon className="w-6 h-6" size={24} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-lg font-bold text-white leading-tight">
                    {activeSkill.name}
                  </h3>
                  <p className="text-[11px] font-mono text-zinc-400 mt-0.5 truncate">
                    {activeSkill.category}
                  </p>
                </div>
              </div>

              <p className="text-xs text-zinc-300 leading-snug">
                {oneLineDescription}
              </p>
            </div>

            {/* Related Projects Used */}
            <div className="pt-3 border-t border-white/10 space-y-2.5">
              <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-indigo-400">
                <FolderGit2 className="w-3.5 h-3.5" />
                <span>Related Projects</span>
              </div>

              {relatedProjects.length > 0 ? (
                <div className="space-y-2">
                  {relatedProjects.map(({ project, usage }) => (
                    <div
                      key={project.id}
                      className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-white truncate">
                          {project.title}
                        </span>
                        <div className="flex items-center gap-1.5 flex-shrink-0">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[10px] font-mono text-cyan-400 hover:text-cyan-300 transition-colors"
                              aria-label={`Open ${project.title} live demo`}
                            >
                              <span>Live</span>
                              <ExternalLink className="w-2.5 h-2.5" />
                            </a>
                          )}
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-zinc-400 hover:text-white transition-colors"
                              aria-label={`View ${project.title} source code on GitHub`}
                              title="Source Code"
                            >
                              <GithubIcon className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      </div>
                      <p className="text-[11px] text-zinc-400 mt-1 leading-snug">
                        {usage}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10">
                  <p className="text-[11px] text-zinc-300 leading-snug">
                    {activeSkill.appliedProjects}
                  </p>
                </div>
              )}
            </div>
          </div>

          <p className="text-[11px] text-zinc-500">
            Click any orbiting skill around <span className="text-zinc-300 font-semibold">WEB</span> to inspect its related projects.
          </p>
        </div>
      </div>
    </div>
  );
}
