"use client";

import { cn } from "@/lib/utils";

const STARS: [number, number, number][] = [
  [80, 60, 0], [320, 80, 0.4], [150, 40, 0.8], [280, 120, 1.2], [60, 140, 1.6],
  [340, 160, 2], [200, 30, 0.2], [120, 100, 0.6], [300, 50, 1], [40, 200, 1.4],
  [360, 200, 1.8], [180, 90, 0.3], [250, 70, 0.7], [100, 180, 1.1], [330, 130, 1.5],
];

export function HeroGraphic({ className }: { className?: string }) {
  return (
    <div className={cn("relative w-full max-w-sm mx-auto animate-float", className)}>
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

        {STARS.map(([x, y, delay], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={i % 3 === 0 ? 1.8 : 1.2}
            fill="#c8d8e8"
            className="animate-hero-twinkle"
            style={{ animationDelay: `${delay}s`, animationDuration: `${2.5 + (i % 4) * 0.5}s` }}
          />
        ))}

        <g className="animate-hero-lotus-breathe" style={{ animationDelay: "0s" }}>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
            <ellipse
              key={`back-${i}`}
              cx="200"
              cy="220"
              rx="18"
              ry="70"
              fill="url(#lotusGrad)"
              transform={`rotate(${angle} 200 220)`}
              opacity="0.45"
            />
          ))}
        </g>

        <g className="animate-hero-lotus-breathe" style={{ animationDelay: "1s" }}>
          {[22, 67, 112, 157, 202, 247, 292, 337].map((angle, i) => (
            <ellipse
              key={`mid-${i}`}
              cx="200"
              cy="215"
              rx="14"
              ry="55"
              fill="url(#lotusGrad)"
              transform={`rotate(${angle} 200 215)`}
              opacity="0.6"
            />
          ))}
        </g>

        <g className="animate-hero-lotus-breathe" style={{ animationDelay: "2s" }}>
          {[0, 60, 120, 180, 240, 300].map((angle, i) => (
            <ellipse
              key={`front-${i}`}
              cx="200"
              cy="210"
              rx="10"
              ry="38"
              fill="#8aa8c8"
              transform={`rotate(${angle} 200 210)`}
              opacity="0.55"
            />
          ))}
        </g>

        <ellipse
          cx="200"
          cy="155"
          rx="35"
          ry="45"
          fill="url(#headGlow)"
          className="animate-hero-head-glow"
        />

        <ellipse cx="200" cy="280" rx="45" ry="55" fill="url(#figureGrad)" opacity="0.9" />

        <path
          d="M175 230 Q200 220 225 230 L230 290 Q200 300 170 290 Z"
          fill="#2a3540"
          opacity="0.85"
        />

        <ellipse cx="200" cy="175" rx="22" ry="26" fill="#1a2028" opacity="0.95" />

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

        <path
          d="M170 320 Q200 340 230 320 L235 350 Q200 360 165 350 Z"
          fill="#1a2028"
          opacity="0.9"
        />
        <ellipse cx="200" cy="345" rx="50" ry="15" fill="#151a20" opacity="0.7" />

        <ellipse cx="185" cy="235" rx="8" ry="4" fill="#4a5a6a" opacity="0.3" />
        <ellipse cx="215" cy="235" rx="8" ry="4" fill="#4a5a6a" opacity="0.3" />

        <ellipse cx="200" cy="400" rx="120" ry="20" fill="#2a3540" opacity="0.15" filter="url(#blur)" />
      </svg>
    </div>
  );
}
