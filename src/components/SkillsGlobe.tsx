"use client";

import { useEffect, useRef, useState } from "react";
import { ExternalLink, FolderGit2, RotateCcw } from "lucide-react";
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

const BASE_POINTS: SpherePoint[] = allSkillsList.map((_, i) => {
  const n = allSkillsList.length;
  const y = 1 - ((i + 0.5) / n) * 2;
  const r = Math.sqrt(Math.max(0, 1 - y * y));
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const theta = goldenAngle * i;
  return {
    x: Math.cos(theta) * r,
    y,
    z: Math.sin(theta) * r,
  };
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

const LATITUDES = [-60, -30, 0, 30, 60].map((d) => (d * Math.PI) / 180);
const LONGITUDES = [0, 30, 60, 90, 120, 150].map((d) => (d * Math.PI) / 180);

// Deterministic Fibonacci surface dot matrix for a high-tech geodesic globe look
const SURFACE_DOTS: SpherePoint[] = Array.from({ length: 190 }, (_, i) => {
  const n = 190;
  const y = 1 - ((i + 0.5) / n) * 2;
  const r = Math.sqrt(Math.max(0, 1 - y * y));
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const theta = goldenAngle * i;
  return {
    x: Math.cos(theta) * r * 0.985,
    y: y * 0.985,
    z: Math.sin(theta) * r * 0.985,
  };
});

// Subtle deterministic ambient stars around the globe
const AMBIENT_STARS = Array.from({ length: 28 }, (_, i) => ({
  x: ((i * 73 + 19) % 100) / 100,
  y: ((i * 41 + 37) % 100) / 100,
  r: 0.65 + (i % 3) * 0.4,
  phase: (i * 1.43) % (Math.PI * 2),
}));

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

  const uiRef = useRef({
    activeId: allSkillsList[0].id,
    activeCategory: allSkillsList[0].category as string,
    activeColor: allSkillsList[0].brandColor,
    filterCategory: "All",
  });

  useEffect(() => {
    uiRef.current.activeId = activeSkill.id;
    uiRef.current.activeCategory = activeSkill.category;
    uiRef.current.activeColor = activeSkill.brandColor;
  }, [activeSkill]);

  useEffect(() => {
    uiRef.current.filterCategory = selectedCategory;
  }, [selectedCategory]);

  const rotationRef = useRef({
    angleX: 0.24,
    angleY: 0.3,
    vx: 0,
    vy: 0,
    orbitPhase: 0,
    radius: 220,
    size: 540,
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
      rotationRef.current.radius = Math.min(232, Math.max(122, width * 0.415));
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(width * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(stage);

    const drawRing3D = (
      sampleFn: (t: number) => SpherePoint,
      cosY: number,
      sinY: number,
      cosX: number,
      sinX: number,
      radius: number,
      cx: number,
      cy: number,
      frontColor: string,
      backColor: string,
      lineWidth: number,
      steps = 64
    ) => {
      ctx.lineWidth = lineWidth;
      let prev = sampleFn(0);
      let pp = projectPoint(prev.x, prev.y, prev.z, cosY, sinY, cosX, sinX, radius, cx, cy);

      for (let s = 1; s <= steps; s++) {
        const t = (s / steps) * Math.PI * 2;
        const curr = sampleFn(t);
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
      const { angleX, angleY, radius, size, orbitPhase } = rotationRef.current;
      const { activeId, activeCategory, activeColor, filterCategory } = uiRef.current;
      const cx = size * 0.5;
      const cy = size * 0.5;
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      ctx.clearRect(0, 0, size, size);

      // Twinkling ambient background dust
      for (const star of AMBIENT_STARS) {
        const twinkle = 0.1 + 0.16 * (0.5 + 0.5 * Math.sin(orbitPhase * 2.2 + star.phase));
        ctx.fillStyle = `rgba(226, 232, 240, ${twinkle.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(star.x * size, star.y * size, star.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Outer aurora atmospheric halo (indigo -> cyan -> violet)
      const haloGrad = ctx.createRadialGradient(cx, cy, radius * 0.65, cx, cy, radius * 1.24);
      haloGrad.addColorStop(0, "rgba(99, 102, 241, 0.2)");
      haloGrad.addColorStop(0.45, "rgba(56, 189, 248, 0.1)");
      haloGrad.addColorStop(0.75, "rgba(168, 85, 247, 0.04)");
      haloGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = haloGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.24, 0, Math.PI * 2);
      ctx.fill();

      // Deep glossy sphere body with subtle top-left studio lighting
      const sphereGrad = ctx.createRadialGradient(
        cx - radius * 0.36,
        cy - radius * 0.38,
        radius * 0.06,
        cx,
        cy,
        radius * 1.02
      );
      sphereGrad.addColorStop(0, "rgba(129, 140, 248, 0.26)");
      sphereGrad.addColorStop(0.32, "rgba(30, 41, 82, 0.42)");
      sphereGrad.addColorStop(0.72, "rgba(9, 13, 24, 0.8)");
      sphereGrad.addColorStop(0.95, "rgba(56, 189, 248, 0.18)");
      sphereGrad.addColorStop(1, "rgba(168, 85, 247, 0.24)");
      ctx.fillStyle = sphereGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 0.99, 0, Math.PI * 2);
      ctx.fill();

      // Soft inner core energy glow (subtle depth inside the globe)
      const innerGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius * 0.56);
      innerGlow.addColorStop(0, hexToRgba(activeColor, 0.11));
      innerGlow.addColorStop(0.55, "rgba(56, 189, 248, 0.04)");
      innerGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = innerGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 0.56, 0, Math.PI * 2);
      ctx.fill();

      // Crisp 3D latitude parallels (equator highlighted)
      for (const lat of LATITUDES) {
        const yVal = Math.sin(lat);
        const rVal = Math.cos(lat);
        const isEquator = lat === 0;
        drawRing3D(
          (t) => ({ x: Math.cos(t) * rVal, y: yVal, z: Math.sin(t) * rVal }),
          cosY,
          sinY,
          cosX,
          sinX,
          radius,
          cx,
          cy,
          isEquator ? "rgba(56, 189, 248, 0.34)" : "rgba(148, 163, 184, 0.12)",
          isEquator ? "rgba(99, 102, 241, 0.11)" : "rgba(148, 163, 184, 0.04)",
          isEquator ? 1.2 : 0.7,
          56
        );
      }

      // Crisp 3D longitude meridians
      for (const lon of LONGITUDES) {
        const cosL = Math.cos(lon);
        const sinL = Math.sin(lon);
        drawRing3D(
          (t) => {
            const c = Math.cos(t);
            return { x: c * cosL, y: Math.sin(t), z: c * sinL };
          },
          cosY,
          sinY,
          cosX,
          sinX,
          radius,
          cx,
          cy,
          "rgba(129, 140, 248, 0.16)",
          "rgba(129, 140, 248, 0.04)",
          0.7,
          56
        );
      }

      // High-tech dotted geodesic surface mesh (GitHub/Stripe globe aesthetic)
      for (const dot of SURFACE_DOTS) {
        const dp = projectPoint(dot.x, dot.y, dot.z, cosY, sinY, cosX, sinX, radius, cx, cy);
        const dotAlpha = dp.z2 >= 0 ? 0.16 + dp.depth * 0.34 : 0.04 + dp.depth * 0.08;
        const dotSize = dp.z2 >= 0 ? 0.85 + dp.depth * 0.75 : 0.65;
        ctx.fillStyle =
          dp.z2 >= 0
            ? `rgba(125, 211, 252, ${dotAlpha.toFixed(3)})`
            : `rgba(129, 140, 248, ${dotAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(dp.sx, dp.sy, dotSize, 0, Math.PI * 2);
        ctx.fill();
      }

      // Pole beacons (North & South glowing pins)
      for (const poleY of [-1, 1]) {
        const pp = projectPoint(0, poleY, 0, cosY, sinY, cosX, sinX, radius, cx, cy);
        const pGlow = ctx.createRadialGradient(pp.sx, pp.sy, 0, pp.sx, pp.sy, 8);
        pGlow.addColorStop(0, "rgba(186, 230, 253, 0.7)");
        pGlow.addColorStop(1, "rgba(56, 189, 248, 0)");
        ctx.fillStyle = pGlow;
        ctx.beginPath();
        ctx.arc(pp.sx, pp.sy, 8, 0, Math.PI * 2);
        ctx.fill();
      }

      // Dual counter-tilted satellite orbital rings with glowing comet beacons
      const drawSatelliteRing = (
        tilt: number,
        orbitScale: number,
        yawFactor: number,
        phase: number,
        frontColor: string,
        backColor: string,
        cometRgb: string
      ) => {
        const cosT = Math.cos(tilt);
        const sinT = Math.sin(tilt);
        const sample = (t: number): SpherePoint => {
          const x = Math.cos(t) * orbitScale;
          const z0 = Math.sin(t) * orbitScale;
          return { x: x * cosT, y: x * sinT, z: z0 };
        };
        const rCosY = Math.cos(angleY * yawFactor);
        const rSinY = Math.sin(angleY * yawFactor);

        drawRing3D(sample, rCosY, rSinY, cosX, sinX, radius, cx, cy, frontColor, backColor, 1.05, 72);

        // Trailing comet tail
        for (let s = 1; s <= 10; s++) {
          const tp = sample(phase - s * 0.065);
          const p = projectPoint(tp.x, tp.y, tp.z, rCosY, rSinY, cosX, sinX, radius, cx, cy);
          if (p.depth < 0.22) continue;
          const alpha = (1 - s / 11) * 0.55;
          ctx.fillStyle = `rgba(${cometRgb}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, 2.4 * (1 - s / 14), 0, Math.PI * 2);
          ctx.fill();
        }

        // Comet head glow
        const head = sample(phase);
        const bp = projectPoint(head.x, head.y, head.z, rCosY, rSinY, cosX, sinX, radius, cx, cy);
        if (bp.depth > 0.22) {
          const glow = ctx.createRadialGradient(bp.sx, bp.sy, 0, bp.sx, bp.sy, 11);
          glow.addColorStop(0, "rgba(255, 255, 255, 0.95)");
          glow.addColorStop(0.35, `rgba(${cometRgb}, 0.65)`);
          glow.addColorStop(1, `rgba(${cometRgb}, 0)`);
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(bp.sx, bp.sy, 11, 0, Math.PI * 2);
          ctx.fill();
        }
      };

      drawSatelliteRing(
        0.42,
        1.13,
        0.85,
        orbitPhase,
        "rgba(56, 189, 248, 0.42)",
        "rgba(99, 102, 241, 0.1)",
        "56, 189, 248"
      );
      drawSatelliteRing(
        -0.56,
        1.07,
        -0.65,
        -orbitPhase * 0.78 + 2.1,
        "rgba(192, 132, 252, 0.34)",
        "rgba(168, 85, 247, 0.08)",
        "192, 132, 252"
      );

      // Project all skill points once
      const projected = BASE_POINTS.map((p) =>
        projectPoint(p.x, p.y, p.z, cosY, sinY, cosX, sinX, radius, cx, cy)
      );

      // Glowing constellation lines connecting skills in the same category as the active skill
      let activeIndex = 0;
      for (let i = 0; i < allSkillsList.length; i++) {
        if (allSkillsList[i].id === activeId) {
          activeIndex = i;
          break;
        }
      }
      const ap = projected[activeIndex];

      for (let i = 0; i < allSkillsList.length; i++) {
        const skill = allSkillsList[i];
        const pt = projected[i];
        const sameAsActive =
          i !== activeIndex && skill.category === activeCategory;
        const inFilter =
          filterCategory === "All" || skill.category === filterCategory;

        if (sameAsActive && inFilter) {
          const lineAlpha = 0.28 + ((ap.depth + pt.depth) * 0.5) * 0.48;
          ctx.beginPath();
          ctx.moveTo(ap.sx, ap.sy);
          const midX = (ap.sx + pt.sx) * 0.5;
          const midY = (ap.sy + pt.sy) * 0.5;
          const ctrlX = cx + (midX - cx) * 1.22;
          const ctrlY = cy + (midY - cy) * 1.22;
          ctx.quadraticCurveTo(ctrlX, ctrlY, pt.sx, pt.sy);
          const arcGrad = ctx.createLinearGradient(ap.sx, ap.sy, pt.sx, pt.sy);
          arcGrad.addColorStop(0, hexToRgba(activeColor, lineAlpha));
          arcGrad.addColorStop(1, hexToRgba(skill.brandColor, lineAlpha * 0.8));
          ctx.strokeStyle = arcGrad;
          ctx.lineWidth = 1.5;
          ctx.stroke();

          // Subtle glowing anchor pulse at peer endpoint
          const peerGlow = ctx.createRadialGradient(pt.sx, pt.sy, 0, pt.sx, pt.sy, 22);
          peerGlow.addColorStop(0, hexToRgba(skill.brandColor, 0.22));
          peerGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
          ctx.fillStyle = peerGlow;
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, 22, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Soft pulsing energy aura directly beneath the active skill orb
      const pulse = 1 + 0.14 * Math.sin(orbitPhase * 3.5);
      const activeGlow = ctx.createRadialGradient(ap.sx, ap.sy, 0, ap.sx, ap.sy, 38 * pulse);
      activeGlow.addColorStop(0, hexToRgba(activeColor, 0.36));
      activeGlow.addColorStop(0.5, hexToRgba(activeColor, 0.12));
      activeGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = activeGlow;
      ctx.beginPath();
      ctx.arc(ap.sx, ap.sy, 38 * pulse, 0, Math.PI * 2);
      ctx.fill();

      // Crisp 3-stop Fresnel outer rim + top-left specular crescent
      const rimGrad = ctx.createLinearGradient(
        cx - radius,
        cy - radius,
        cx + radius,
        cy + radius
      );
      rimGrad.addColorStop(0, "rgba(186, 230, 253, 0.5)");
      rimGrad.addColorStop(0.45, "rgba(129, 140, 248, 0.18)");
      rimGrad.addColorStop(0.75, "rgba(168, 85, 247, 0.28)");
      rimGrad.addColorStop(1, "rgba(56, 189, 248, 0.42)");
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 0.99, 0, Math.PI * 2);
      ctx.strokeStyle = rimGrad;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Update DOM skill orb nodes (zero React re-renders)
      for (let i = 0; i < projected.length; i++) {
        const el = nodeRefs.current[i];
        if (!el) continue;

        const skill = allSkillsList[i];
        const pt = projected[i];
        const matchesFilter =
          filterCategory === "All" || skill.category === filterCategory;
        const isActive = skill.id === activeId;

        const scale = isActive
          ? 1.0 + pt.depth * 0.22
          : 0.72 + pt.depth * 0.32;

        let opacity = 0.36 + pt.depth * 0.64;
        if (!matchesFilter) {
          opacity *= 0.2;
        } else if (isActive) {
          opacity = 1;
        }

        el.style.transform = `translate3d(${pt.tx.toFixed(1)}px, ${pt.ty.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(isActive ? 200 : Math.round(pt.depth * 100));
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
          state.angleX = Math.max(-0.95, Math.min(0.95, state.angleX + state.vy * dt));
          const decay = Math.pow(0.93, dt);
          state.vx *= decay;
          state.vy *= decay;
        } else if (!state.isHovered && !prefersReducedMotion) {
          state.angleY += 0.0042 * dt;
        }
      }

      if (!prefersReducedMotion) {
        state.orbitPhase += 0.011 * dt;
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
    state.angleX = Math.max(-0.95, Math.min(0.95, state.angleX + ry));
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
    rotationRef.current.targetAngleX = 0.24;
    rotationRef.current.targetAngleY = 0.3;
    setSelectedCategory("All");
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
        {/* Left: Spacious 3D Globe Stage */}
        <div className="lg:col-span-8 flex flex-col items-center">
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
            className="relative w-full max-w-[540px] aspect-square cursor-grab active:cursor-grabbing select-none touch-none"
            aria-label="Interactive rotating 3D skills globe. Drag to spin and select a skill."
          >
            {/* High-DPI 3D Canvas Lattice, Orbital Ring & Constellation Links */}
            <canvas
              ref={canvasRef}
              className="absolute inset-0 w-full h-full pointer-events-none"
            />

            {/* Orbiting Clean Icon Orbs (label reveals on active/hover to prevent overlap) */}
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
                  className="absolute left-1/2 top-1/2 cursor-pointer group focus:outline-none will-change-transform"
                >
                  <span
                    style={{
                      borderColor: isSelected
                        ? skill.brandColor
                        : "rgba(255, 255, 255, 0.2)",
                      boxShadow: isSelected
                        ? `0 0 24px ${skill.glowColor}, inset 0 0 12px ${skill.glowColor}`
                        : "0 4px 14px rgba(0, 0, 0, 0.55)",
                      backgroundColor: isSelected
                        ? "rgba(15, 23, 42, 0.98)"
                        : "rgba(10, 14, 26, 0.92)",
                    }}
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border flex items-center justify-center transition-all group-hover:scale-110 group-hover:border-white/60"
                  >
                    <Icon className="w-5 h-5" size={20} />
                  </span>

                  <span
                    style={{
                      borderColor: isSelected
                        ? hexToRgba(skill.brandColor, 0.7)
                        : "rgba(255, 255, 255, 0.14)",
                    }}
                    className={`absolute left-1/2 top-full -translate-x-1/2 mt-1.5 px-2 py-0.5 rounded-md border text-[10px] font-medium leading-tight whitespace-nowrap backdrop-blur-md pointer-events-none transition-opacity duration-150 ${
                      isSelected
                        ? "bg-slate-900/95 text-white opacity-100"
                        : "bg-slate-950/90 text-zinc-200 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                    }`}
                  >
                    {label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Minimal Controls Under Globe */}
          <div className="mt-2 flex items-center gap-2.5 text-[11px] font-mono text-zinc-400">
            <button
              type="button"
              onClick={handleResetView}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/10 border border-white/10 text-zinc-300 hover:text-white transition-colors cursor-pointer"
              aria-label="Reset globe view"
            >
              <RotateCcw className="w-3 h-3 text-cyan-400" />
              <span>Reset</span>
            </button>

            <span className="text-zinc-500">Drag to spin</span>
          </div>
        </div>

        {/* Right: Focused Skill Details & Category Highlight */}
        <div className="lg:col-span-4 flex flex-col gap-4">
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
            Click any skill on the globe to inspect its related projects.
          </p>
        </div>
      </div>
    </div>
  );
}
