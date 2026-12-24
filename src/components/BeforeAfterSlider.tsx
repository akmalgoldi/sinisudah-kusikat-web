"use client";

import React, { useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeImg: string;
  afterImg: string;
  beforeAlt: string;
  afterAlt: string;
  title: string;
  initialPosition?: number;
  aspectClass?: string;
}

export function BeforeAfterSlider({
  beforeImg,
  afterImg,
  beforeAlt,
  afterAlt,
  title,
  initialPosition = 50,
  aspectClass = "aspect-[4/3]",
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const [position, setPosition] = useState(initialPosition);

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, pct)));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    draggingRef.current = true;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture isn't supported
    }
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPosition((prev) => Math.max(0, prev - 10));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPosition((prev) => Math.min(100, prev + 10));
    } else if (e.key === "Home") {
      e.preventDefault();
      setPosition(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setPosition(100);
    }
  };

  return (
    <div
      ref={containerRef}
      role="slider"
      tabIndex={0}
      aria-label={`Geser perbandingan sebelum dan sesudah untuk ${title}`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(position)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishDrag}
      onPointerCancel={finishDrag}
      onKeyDown={handleKeyDown}
      className={`relative w-full ${aspectClass} rounded-[12px] overflow-hidden border-[1.5px] border-[#3E0B0D]/85 bg-[#DBCC95] select-none touch-pan-y cursor-ew-resize group/slider focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#3E0B0D] focus-visible:outline-offset-2`}
    >
      {/* After (Full Base Layer) */}
      <img
        src={afterImg}
        alt={afterAlt}
        draggable={false}
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        width={472}
        height={368}
      />

      {/* Before (Clipped Top Layer) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img
          src={beforeImg}
          alt={beforeAlt}
          draggable={false}
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          width={472}
          height={368}
        />
      </div>

      {/* Labels */}
      <span
        className={`retro-tag-amber absolute top-2.5 left-2.5 px-2.5 py-0.5 text-[10px] pointer-events-none transition-opacity duration-150 ${
          position < 18 ? "opacity-0" : "opacity-100"
        }`}
      >
        Sebelum
      </span>
      <span
        className={`absolute top-2.5 right-2.5 inline-flex items-center rounded-full border-[1.5px] border-[#3E0B0D] bg-[#D12225] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#F4ECCB] shadow-retro-xs pointer-events-none transition-opacity duration-150 ${
          position > 82 ? "opacity-0" : "opacity-100"
        }`}
      >
        Sesudah
      </span>

      {/* Retro Vertical Divider Line + Scrub Handle */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 w-[2.5px] bg-[#3E0B0D] pointer-events-none"
        style={{ left: `calc(${position}% - 1.25px)` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full border-[1.5px] border-[#3E0B0D] bg-[#F4ECCB] group-hover/slider:bg-[#EB9326] text-[#3E0B0D] shadow-retro-sm flex items-center justify-center transition-colors duration-150">
          <MoveHorizontal className="w-4 h-4" strokeWidth={2.5} />
        </div>
      </div>
    </div>
  );
}
