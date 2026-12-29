"use client";

import { useEffect, useRef, useState } from "react";
import { allSkillsList, SkillItem } from "@/data/skills-data";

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

const MERIDIAN_OFFSETS = [0, Math.PI / 3, (2 * Math.PI) / 3];

export default function SkillsGlobe() {
  const stageRef = useRef<HTMLDivElement>(null);
  const sphereShellRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const meridianRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [activeSkill, setActiveSkill] = useState<SkillItem>(allSkillsList[0]);

  const rotationRef = useRef({
    angleX: 0.22,
    angleY: 0,
    vx: 0,
    vy: 0,
    radius: 155,
    isPointerDown: false,
    isDragging: false,
    hasDragged: false,
    isHovered: false,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
  });

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const updateRadius = () => {
      const width = stage.clientWidth;
      const radius = Math.min(168, Math.max(106, width * 0.37));
      rotationRef.current.radius = radius;
      if (sphereShellRef.current) {
        const size = `${Math.round(radius * 2)}px`;
        sphereShellRef.current.style.width = size;
        sphereShellRef.current.style.height = size;
      }
    };

    updateRadius();
    const ro = new ResizeObserver(updateRadius);
    ro.observe(stage);

    const renderFrame = () => {
      const { angleX, angleY, radius } = rotationRef.current;
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      for (let i = 0; i < BASE_POINTS.length; i++) {
        const el = nodeRefs.current[i];
        if (!el) continue;

        const p = BASE_POINTS[i];
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.x * sinY + p.z * cosY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;

        const depth = (z2 + 1) * 0.5;
        const perspective = 1.65 / (2.35 - z2 * 0.7);
        const tx = x1 * radius * perspective;
        const ty = y2 * radius * perspective;
        const scale = 0.68 + depth * 0.44;
        const opacity = 0.24 + depth * 0.76;

        el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(Math.round(depth * 100));
      }

      for (let k = 0; k < MERIDIAN_OFFSETS.length; k++) {
        const mEl = meridianRefs.current[k];
        if (!mEl) continue;
        const scaleX = Math.max(0.03, Math.abs(Math.cos(angleY + MERIDIAN_OFFSETS[k])));
        mEl.style.transform = `translate(-50%, -50%) scaleX(${scaleX.toFixed(3)})`;
      }
    };

    renderFrame();

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(48, now - lastTime) / 16.667;
      lastTime = now;

      const state = rotationRef.current;

      if (!state.isDragging) {
        if (Math.abs(state.vx) > 0.0001 || Math.abs(state.vy) > 0.0001) {
          state.angleY += state.vx * dt;
          state.angleX = Math.max(-0.95, Math.min(0.95, state.angleX + state.vy * dt));
          const decay = Math.pow(0.93, dt);
          state.vx *= decay;
          state.vy *= decay;
        } else if (!state.isHovered && !prefersReducedMotion) {
          state.angleY += 0.0045 * dt;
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

    const rx = dx * 0.0075;
    const ry = -dy * 0.0075;
    state.angleY += rx;
    state.angleX = Math.max(-0.95, Math.min(0.95, state.angleX + ry));
    state.vx = rx;
    state.vy = ry;
  };

  const handlePointerEnd = () => {
    rotationRef.current.isPointerDown = false;
    rotationRef.current.isDragging = false;
  };

  const ActiveIcon = activeSkill.icon;

  return (
    <div className="glass-panel rounded-2xl border border-white/10 p-5 sm:p-7 overflow-hidden">
      {/* Interactive 3D Globe Stage */}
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
        className="relative mx-auto w-full max-w-[440px] aspect-square cursor-grab active:cursor-grabbing select-none touch-none"
        aria-label="Interactive rotating 3D skills globe. Drag to rotate and select a skill."
      >
        {/* Subtle Ambient Core Glow */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[72%] h-[72%] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 38% 34%, rgba(99,102,241,0.18), rgba(56,189,248,0.08) 48%, transparent 74%)",
          }}
        />

        {/* Wireframe Globe Shell */}
        <div
          ref={sphereShellRef}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 pointer-events-none"
          style={{
            width: "310px",
            height: "310px",
            boxShadow:
              "inset 0 0 40px rgba(99, 102, 241, 0.08), 0 0 50px rgba(56, 189, 248, 0.06)",
          }}
        >
          {/* Latitude Rings */}
          <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[34%] rounded-full border border-white/[0.07]" />
          <div className="absolute left-[10%] right-[10%] top-[22%] h-[18%] rounded-full border border-white/[0.05]" />
          <div className="absolute left-[10%] right-[10%] bottom-[22%] h-[18%] rounded-full border border-white/[0.05]" />

          {/* Rotating Longitude Meridians */}
          {MERIDIAN_OFFSETS.map((_, k) => (
            <div
              key={k}
              ref={(el) => {
                meridianRefs.current[k] = el;
              }}
              className="absolute left-1/2 top-1/2 w-full h-full rounded-full border border-indigo-300/[0.11] will-change-transform"
              style={{ transform: "translate(-50%, -50%) scaleX(1)" }}
            />
          ))}
        </div>

        {/* Orbiting Skill Nodes */}
        {allSkillsList.map((skill, idx) => {
          const Icon = skill.icon;
          const isSelected = activeSkill.id === skill.id;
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
              onMouseEnter={() => setActiveSkill(skill)}
              onFocus={() => setActiveSkill(skill)}
              aria-label={`${skill.name} (${skill.category})`}
              aria-pressed={isSelected}
              style={{
                borderColor: isSelected ? skill.brandColor : "rgba(255, 255, 255, 0.14)",
                boxShadow: isSelected ? `0 0 18px ${skill.glowColor}` : undefined,
                transform: "translate3d(0, 0, 0) translate(-50%, -50%) scale(1)",
              }}
              className="absolute left-1/2 top-1/2 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-950/90 border text-[11px] sm:text-xs font-medium text-zinc-100 whitespace-nowrap hover:text-white cursor-pointer transition-colors will-change-transform"
            >
              <Icon className="w-3.5 h-3.5 flex-shrink-0" size={14} />
              <span>{skill.name}</span>
            </button>
          );
        })}
      </div>

      {/* Selected Skill Compact Summary */}
      <div className="mt-4 pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start sm:items-center gap-3 min-w-0">
          <div
            className="w-9 h-9 rounded-xl bg-white/[0.04] border flex items-center justify-center flex-shrink-0"
            style={{
              borderColor: `${activeSkill.brandColor}66`,
              boxShadow: `0 0 14px ${activeSkill.glowColor}`,
            }}
          >
            <ActiveIcon className="w-5 h-5" size={20} />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm font-semibold text-white">{activeSkill.name}</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-zinc-300">
                {activeSkill.category}
              </span>
            </div>
            <p className="text-xs text-zinc-400 mt-0.5 truncate sm:whitespace-normal">
              {activeSkill.description}
            </p>
          </div>
        </div>

        <span className="text-[10px] font-mono text-zinc-500 flex-shrink-0">
          Drag to rotate • Click to inspect
        </span>
      </div>
    </div>
  );
}
