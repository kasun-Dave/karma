"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function HeroGraphic({ className }: { className?: string }) {
  return (
    <div className={cn("relative w-full max-w-sm mx-auto", className)}>
      <svg
        viewBox="40 20 320 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full max-h-[340px] object-contain"
        aria-hidden
      >
        <defs>
          <radialGradient id="headGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#e8f4fc" stopOpacity="1" />
            <stop offset="40%" stopColor="#a8c8e8" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#6080a0" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="lotusGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6a8aaa" stopOpacity="0.5" />
            <stop offset="50%" stopColor="#8aa8c8" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#5a7898" stopOpacity="0.45" />
          </linearGradient>
          <linearGradient id="figureGrad" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#3a4a5a" />
            <stop offset="100%" stopColor="#1a2028" />
          </linearGradient>
          <filter id="blur">
            <feGaussianBlur stdDeviation="2" />
          </filter>
        </defs>

        {/* Stars / particles */}
        {[
          [80, 60], [320, 80], [150, 40], [280, 120], [60, 140],
          [340, 160], [200, 30], [120, 100], [300, 50], [40, 200],
          [360, 200], [180, 90], [250, 70], [100, 180], [330, 130],
        ].map(([x, y], i) => (
          <motion.circle
            key={i}
            cx={x}
            cy={y}
            r={i % 3 === 0 ? 1.5 : 1}
            fill="#c8d8e8"
            opacity={0.3 + (i % 5) * 0.1}
            animate={{ opacity: [0.2, 0.8, 0.2] }}
            transition={{ duration: 3 + i * 0.4, repeat: Infinity, delay: i * 0.2 }}
          />
        ))}

        {/* Lotus petals - back layer */}
        <g opacity="0.6">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
            <ellipse
              key={`back-${i}`}
              cx="200"
              cy="220"
              rx="18"
              ry="70"
              fill="url(#lotusGrad)"
              transform={`rotate(${angle} 200 220)`}
              opacity="0.4"
            />
          ))}
        </g>

        {/* Lotus petals - mid layer */}
        <g opacity="0.7">
          {[22, 67, 112, 157, 202, 247, 292, 337].map((angle, i) => (
            <ellipse
              key={`mid-${i}`}
              cx="200"
              cy="215"
              rx="14"
              ry="55"
              fill="url(#lotusGrad)"
              transform={`rotate(${angle} 200 215)`}
              opacity="0.55"
            />
          ))}
        </g>

        {/* Lotus center petals */}
        <g opacity="0.8">
          {[0, 60, 120, 180, 240, 300].map((angle, i) => (
            <ellipse
              key={`front-${i}`}
              cx="200"
              cy="210"
              rx="10"
              ry="38"
              fill="#8aa8c8"
              transform={`rotate(${angle} 200 210)`}
              opacity="0.5"
            />
          ))}
        </g>

        {/* Head glow */}
        <motion.ellipse
          cx="200"
          cy="155"
          rx="35"
          ry="45"
          fill="url(#headGlow)"
          animate={{ opacity: [0.7, 1, 0.7], ry: [45, 50, 45] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Shadowy figure - body */}
        <ellipse cx="200" cy="280" rx="45" ry="55" fill="url(#figureGrad)" opacity="0.9" />

        {/* Torso */}
        <path
          d="M175 230 Q200 220 225 230 L230 290 Q200 300 170 290 Z"
          fill="#2a3540"
          opacity="0.85"
        />

        {/* Head silhouette */}
        <ellipse cx="200" cy="175" rx="22" ry="26" fill="#1a2028" opacity="0.95" />

        {/* Arms in meditation pose */}
        <path
          d="M175 240 Q155 260 160 280 Q165 285 175 275"
          stroke="#2a3540"
          strokeWidth="12"
          fill="none"
          strokeLinecap="round"
          opacity="0.8"
        />
        <path
          d="M225 240 Q245 260 240 280 Q235 285 225 275"
          stroke="#2a3540"
          strokeWidth="12"
          fill="none"
          strokeLinecap="round"
          opacity="0.8"
        />

        {/* Legs crossed */}
        <path
          d="M170 320 Q200 340 230 320 L235 350 Q200 360 165 350 Z"
          fill="#1a2028"
          opacity="0.9"
        />
        <ellipse cx="200" cy="345" rx="50" ry="15" fill="#151a20" opacity="0.7" />

        {/* Subtle shoulder highlights */}
        <ellipse cx="185" cy="235" rx="8" ry="4" fill="#4a5a6a" opacity="0.3" />
        <ellipse cx="215" cy="235" rx="8" ry="4" fill="#4a5a6a" opacity="0.3" />

        {/* Ground mist */}
        <ellipse cx="200" cy="400" rx="120" ry="20" fill="#2a3540" opacity="0.15" filter="url(#blur)" />
      </svg>
    </div>
  );
}
