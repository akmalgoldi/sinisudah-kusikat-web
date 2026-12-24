"use client";

import React, { useEffect, useRef } from "react";

interface StickyCurtainProps {
  children: React.ReactNode;
  zIndex: number;
  anchorId?: string;
  surfaceBgClass?: string;
  framedTop?: boolean;
  recedeScale?: boolean;
  isLast?: boolean;
}

export function StickyCurtain({
  children,
  zIndex,
  anchorId,
  surfaceBgClass = "bg-[#DBCC95]",
  framedTop = true,
  recedeScale = false,
  isLast = false,
}: StickyCurtainProps) {
  const stickyRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stickyEl = stickyRef.current;
    const contentEl = contentRef.current;
    const scrimEl = scrimRef.current;
    if (!stickyEl || !contentEl || !scrimEl) return;

    let rafId: number | null = null;
    let isReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let startScrollY = 0;
    let distance = 400;
    let hasOverlay = false;

    const findNextCurtain = (): HTMLElement | null => {
      if (isLast) return document.getElementById("kontak");
      let sibling = stickyEl.nextElementSibling as HTMLElement | null;
      while (sibling && sibling.hasAttribute("data-curtain-target")) {
        sibling = sibling.nextElementSibling as HTMLElement | null;
      }
      return sibling;
    };

    const measure = () => {
      const headerEl = document.querySelector<HTMLElement>(
        '[data-ui="site-header"]'
      );
      const headerHeight = headerEl
        ? Math.round(headerEl.getBoundingClientRect().height)
        : window.innerWidth >= 640
        ? 75
        : 65;
      const height = stickyEl.offsetHeight;
      const nextStickyTop = Math.min(
        headerHeight,
        Math.round(window.innerHeight - height)
      );

      if (nextStickyTop < headerHeight) {
        stickyEl.style.top = `${nextStickyTop}px`;
      } else {
        stickyEl.style.top = "";
      }

      const nextOverlayEl = findNextCurtain();
      hasOverlay = Boolean(nextOverlayEl);
      if (nextOverlayEl) {
        const nextDocTop =
          nextOverlayEl.getBoundingClientRect().top + window.scrollY;
        startScrollY = Math.max(
          0,
          Math.round(nextDocTop - (nextStickyTop + height))
        );
        distance = Math.max(220, height);
      }
    };

    const applyProgress = () => {
      rafId = null;
      if (isReducedMotion || !hasOverlay) {
        contentEl.style.transform = "";
        scrimEl.style.opacity = "0";
        return;
      }

      const raw = (window.scrollY - startScrollY) / distance;
      if (raw <= 0) {
        contentEl.style.transform = "";
        scrimEl.style.opacity = "0";
        return;
      }

      const progress = Math.min(1, raw);
      const scale = recedeScale ? 1 - progress * 0.028 : 1;
      const scrimOpacity = progress * 0.18;

      contentEl.style.transform = `translate3d(0, 0, 0) scale(${scale.toFixed(4)})`;
      scrimEl.style.opacity = scrimOpacity.toFixed(3);
    };

    const scheduleProgress = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(applyProgress);
    };

    const handleResize = () => {
      measure();
      scheduleProgress();
    };

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleMotionChange = () => {
      isReducedMotion = mediaQuery.matches;
      scheduleProgress();
    };

    measure();
    applyProgress();

    const ro = new ResizeObserver(() => {
      measure();
      scheduleProgress();
    });
    ro.observe(stickyEl);

    window.addEventListener("scroll", scheduleProgress, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    mediaQuery.addEventListener?.("change", handleMotionChange);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("scroll", scheduleProgress);
      window.removeEventListener("resize", handleResize);
      mediaQuery.removeEventListener?.("change", handleMotionChange);
    };
  }, [isLast, recedeScale]);

  return (
    <>
      {anchorId ? (
        <div
          aria-hidden="true"
          data-curtain-target={anchorId}
          className="relative h-0 w-full pointer-events-none scroll-mt-[5.25rem]"
        />
      ) : null}

      <div
        ref={stickyRef}
        style={{ zIndex }}
        className={`sticky top-[65px] sm:top-[75px] w-full overflow-clip ${surfaceBgClass} ${
          framedTop
            ? "rounded-t-[22px] sm:rounded-t-[30px] border-t-[1.5px] border-[#3E0B0D] shadow-[0_-6px_18px_rgba(62,11,13,0.14)]"
            : ""
        }`}
      >
        <div
          ref={contentRef}
          className="origin-top will-change-transform"
        >
          {children}
        </div>
        <div
          ref={scrimRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 bg-[#3E0B0D] opacity-0 will-change-[opacity]"
        />
      </div>
    </>
  );
}
