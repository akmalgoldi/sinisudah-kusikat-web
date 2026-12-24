import React from "react";

interface GroovySunburstProps {
  variant: "hero" | "red" | "cream";
  className?: string;
}

/**
 * 1970s groovy wavy radial sunburst rays (inspired by vintage risograph posters).
 * Pure static vector paths, zero filters/JS, GPU-friendly behind section content.
 */
const WAVY_RAYS = [
  "M500,320 C470,220 430,120 405,0 L485,0 C505,115 510,215 500,320 Z",
  "M500,320 C545,215 595,110 610,0 L705,0 C675,118 600,225 500,320 Z",
  "M500,320 C610,245 730,165 865,0 L975,0 C820,175 660,255 500,320 Z",
  "M500,320 C665,275 830,220 1000,115 L1000,225 C835,280 670,305 500,320 Z",
  "M500,320 C675,345 840,385 1000,455 L1000,565 C825,465 665,390 500,320 Z",
  "M500,320 C625,415 735,515 845,640 L725,640 C650,530 575,425 500,320 Z",
  "M500,320 C520,435 550,535 560,640 L465,640 C470,535 480,435 500,320 Z",
  "M500,320 C435,430 355,530 285,640 L175,640 C275,520 390,420 500,320 Z",
  "M500,320 C345,385 180,450 0,560 L0,445 C175,370 335,340 500,320 Z",
  "M500,320 C325,295 160,255 0,210 L0,100 C175,180 340,250 500,320 Z",
  "M500,320 C355,215 225,115 110,0 L235,0 C315,120 405,220 500,320 Z",
];

export function GroovySunburst({ variant, className = "" }: GroovySunburstProps) {
  const fill =
    variant === "red"
      ? "#6E0F12"
      : variant === "hero"
      ? "#D9C789"
      : "#C8B372";
  const opacity =
    variant === "red" ? 0.28 : variant === "hero" ? 0.34 : 0.28;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute inset-0 overflow-hidden z-0 ${className}`}
    >
      <svg
        viewBox="0 0 1000 640"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full"
        fill={fill}
        fillOpacity={opacity}
      >
        {WAVY_RAYS.map((d, idx) => (
          <path key={idx} d={d} />
        ))}
      </svg>
    </div>
  );
}

/**
 * Chunky solid vintage pointer arrow (replaces thin generic Unicode arrows).
 */
export function RetroArrow({ className = "w-3.5 h-3.5 shrink-0" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 18 16"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M9.6 1.5 16.8 8l-7.2 6.5c-.7.6-1.8.1-1.8-.9V10H2.2C1.2 10 .5 9.1.5 8s.7-2 1.7-2h5.6V2.4c0-1 1.1-1.5 1.8-.9Z" />
    </svg>
  );
}
