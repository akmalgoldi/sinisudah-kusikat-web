"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface ShoePackageItem {
  code: string;
  name: string;
  price: string;
  estimate: string;
  summary: string;
  highlights: string[];
  featured?: boolean;
}

interface ShoePackagesSliderProps {
  packages: ShoePackageItem[];
}

export function ShoePackagesSlider({ packages }: ShoePackagesSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const dragStateRef = useRef({
    pointerId: -1,
    startX: 0,
    startScrollLeft: 0,
    isDown: false,
    hasDragged: false,
  });
  const suppressClickRef = useRef(false);

  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(packages.length > 1);
  const [isDragging, setIsDragging] = useState(false);

  const syncScrollMetrics = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const currentLeft = track.scrollLeft;

    setCanPrev(currentLeft > 8);
    setCanNext(currentLeft < maxScroll - 8);

    const cards = Array.from(track.children) as HTMLElement[];
    if (cards.length === 0) return;

    if (maxScroll > 0 && currentLeft >= maxScroll - 12) {
      setActiveIndex(cards.length - 1);
      return;
    }

    const baseOffset = cards[0].offsetLeft;
    let closestIdx = 0;
    let minDistance = Number.POSITIVE_INFINITY;

    cards.forEach((card, idx) => {
      const distance = Math.abs(card.offsetLeft - baseOffset - currentLeft);
      if (distance < minDistance) {
        minDistance = distance;
        closestIdx = idx;
      }
    });

    setActiveIndex(closestIdx);
  }, []);

  useEffect(() => {
    syncScrollMetrics();
    const handleResize = () => syncScrollMetrics();
    window.addEventListener("resize", handleResize, { passive: true });
    return () => {
      window.removeEventListener("resize", handleResize);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [syncScrollMetrics]);

  const handleTrackScroll = () => {
    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      syncScrollMetrics();
    });
  };

  const scrollToSlide = (targetIdx: number) => {
    const track = trackRef.current;
    if (!track) return;

    const cards = Array.from(track.children) as HTMLElement[];
    const clampedIdx = Math.max(0, Math.min(cards.length - 1, targetIdx));
    const targetCard = cards[clampedIdx];
    if (!targetCard) return;

    const baseOffset = cards[0]?.offsetLeft ?? 0;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const targetLeft = Math.min(
      maxScroll,
      Math.max(0, targetCard.offsetLeft - baseOffset)
    );

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    track.scrollTo({
      left: targetLeft,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const track = trackRef.current;
    if (!track || track.scrollWidth <= track.clientWidth + 4) return;

    dragStateRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startScrollLeft: track.scrollLeft,
      isDown: true,
      hasDragged: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag.isDown || e.pointerId !== drag.pointerId) return;

    const track = trackRef.current;
    if (!track) return;

    const deltaX = e.clientX - drag.startX;
    if (!drag.hasDragged && Math.abs(deltaX) > 6) {
      drag.hasDragged = true;
      suppressClickRef.current = true;
      setIsDragging(true);
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture is unavailable
      }
    }

    if (drag.hasDragged) {
      track.scrollLeft = drag.startScrollLeft - deltaX;
    }
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag.isDown || e.pointerId !== drag.pointerId) return;

    const didDrag = drag.hasDragged;
    drag.isDown = false;
    drag.hasDragged = false;
    setIsDragging(false);

    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore
      }
    }

    if (didDrag) {
      syncScrollMetrics();
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 60);
    }
  };

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (suppressClickRef.current) {
      e.preventDefault();
      e.stopPropagation();
      suppressClickRef.current = false;
    }
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Pilihan paket cuci sepatu"
    >
      {/* Mobile / Tablet Horizontal Slider Track -> Desktop 3-Column Bento Grid */}
      <div
        ref={trackRef}
        onScroll={handleTrackScroll}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onClickCapture={handleClickCapture}
        data-dragging={isDragging ? "true" : undefined}
        className="-mx-4 px-4 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0 pt-1 pb-3 lg:pt-0 lg:pb-0 scroll-pl-4 sm:scroll-pl-8 flex lg:grid lg:grid-cols-3 gap-3.5 sm:gap-5 items-stretch overflow-x-auto overflow-y-hidden lg:overflow-visible [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden snap-x snap-mandatory lg:snap-none select-none lg:select-auto cursor-grab lg:cursor-auto data-[dragging=true]:snap-none data-[dragging=true]:cursor-grabbing"
      >
        {packages.map((pkg) => {
          const isFeatured = Boolean(pkg.featured);
          return (
            <article
              key={pkg.name}
              className={`cascade-item w-[calc(100%-2.35rem)] min-w-[252px] max-w-[340px] sm:w-[320px] md:w-[310px] lg:w-auto lg:min-w-0 lg:max-w-none shrink-0 snap-start rounded-[16px] border-[1.5px] border-[#3E0B0D] p-4 sm:p-6 flex flex-col transition-all duration-200 ${
                isFeatured
                  ? "bg-[#6E0F12] text-[#F4ECCB] shadow-retro"
                  : "bg-[#E8DCB0] text-[#6E0F12] shadow-retro-sm hover:bg-[#F4ECCB]/80"
              }`}
            >
              <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-current/20">
                <span
                  className={`stamp-hover px-3 py-0.5 text-[10px] ${
                    isFeatured ? "retro-tag-amber" : "retro-tag-cream"
                  }`}
                >
                  {pkg.code}
                </span>
                <span
                  className={`text-xs font-semibold ${
                    isFeatured ? "text-[#F4ECCB]/90" : "text-[#6E0F12]/85"
                  }`}
                >
                  {pkg.estimate}
                </span>
              </div>

              <div className="mt-4">
                <h3
                  className={`text-lg sm:text-xl font-bold uppercase tracking-tight ${
                    isFeatured ? "text-[#F4ECCB]" : "text-[#D12225]"
                  }`}
                >
                  {pkg.name}
                </h3>
                <div
                  className={`font-display text-[1.22rem] min-[390px]:text-[1.35rem] md:text-[1.4rem] lg:text-[1.5rem] xl:text-[1.75rem] leading-tight mt-1.5 tracking-tight ${
                    isFeatured ? "text-[#F4ECCB]" : "text-[#D12225]"
                  }`}
                >
                  {pkg.price}
                </div>
                <p
                  className={`text-sm mt-2.5 leading-relaxed ${
                    isFeatured ? "text-[#F4ECCB]/95" : "text-[#6E0F12]"
                  }`}
                >
                  {pkg.summary}
                </p>
              </div>

              <ul className="mt-4 pt-4 border-t border-current/15 flex flex-col gap-2.5 text-sm">
                {pkg.highlights.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 w-5 h-5 rounded-full border border-[#3E0B0D] flex items-center justify-center text-[10px] font-bold shrink-0 ${
                        isFeatured
                          ? "bg-[#EB9326] text-[#3E0B0D]"
                          : "bg-[#D12225] text-[#F4ECCB]"
                      }`}
                    >
                      &#10003;
                    </span>
                    <span
                      className={
                        isFeatured ? "text-[#F4ECCB]/95" : "text-[#6E0F12]"
                      }
                    >
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>

      {/* Slider Controls Bar (Mobile & Tablet < 1024px) */}
      <div className="mt-2.5 flex items-center justify-between gap-3 lg:hidden">
        <div className="flex items-center gap-1.5">
          <div
            className="flex items-center"
            aria-label="Indikator paket cuci"
          >
            {packages.map((pkg, idx) => {
              const isActive = activeIndex === idx;
              return (
                <button
                  key={pkg.name}
                  type="button"
                  onClick={() => scrollToSlide(idx)}
                  aria-label={`Lihat paket ${pkg.name}`}
                  aria-current={isActive ? "true" : undefined}
                  className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-full"
                >
                  <span
                    className={`block h-2.5 rounded-full border-[1.5px] border-[#3E0B0D] transition-all duration-200 ${
                      isActive
                        ? "w-7 bg-[#D12225] shadow-retro-xs"
                        : "w-2.5 bg-[#E8DCB0] hover:bg-[#EB9326]"
                    }`}
                  />
                </button>
              );
            })}
          </div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#6E0F12]/80 tabular-nums ml-1">
            0{activeIndex + 1} / 0{packages.length}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollToSlide(activeIndex - 1)}
            disabled={!canPrev}
            aria-label="Paket sebelumnya"
            className="w-10 h-10 rounded-full border-[1.5px] border-[#3E0B0D] bg-[#F4ECCB] text-[#3E0B0D] flex items-center justify-center shadow-retro-xs hover:bg-[#EB9326] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all disabled:opacity-40 disabled:pointer-events-none disabled:shadow-none"
          >
            <ChevronLeft className="w-4 h-4" strokeWidth={2.5} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollToSlide(activeIndex + 1)}
            disabled={!canNext}
            aria-label="Paket berikutnya"
            className="w-10 h-10 rounded-full border-[1.5px] border-[#3E0B0D] bg-[#D12225] text-[#F4ECCB] flex items-center justify-center shadow-retro-xs hover:bg-[#6E0F12] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all disabled:opacity-40 disabled:pointer-events-none disabled:shadow-none"
          >
            <ChevronRight className="w-4 h-4" strokeWidth={2.5} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
