"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

function scrollToCurtainTarget(targetId: string, smooth: boolean): boolean {
  const targetEl =
    document.querySelector<HTMLElement>(
      `[data-curtain-target="${CSS.escape(targetId)}"]`
    ) || document.getElementById(targetId);

  if (!targetEl) return false;

  const headerEl = document.querySelector<HTMLElement>(
    'header[data-ui="site-header"]'
  );
  const headerOffset = headerEl ? Math.round(headerEl.getBoundingClientRect().height) : 74;
  const targetTop = Math.max(
    0,
    Math.round(targetEl.getBoundingClientRect().top + window.scrollY - headerOffset - 4)
  );
  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  window.scrollTo({
    top: targetTop,
    behavior: smooth && !prefersReduced ? "smooth" : "auto",
  });
  return true;
}

export function NavigationTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const prevPathRef = useRef(pathname);
  const contentRef = useRef<HTMLDivElement>(null);
  const pendingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const animTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isNavigating, setIsNavigating] = useState(false);

  useEffect(() => {
    const clearPending = () => {
      if (pendingTimerRef.current) {
        clearTimeout(pendingTimerRef.current);
        pendingTimerRef.current = null;
      }
    };

    const handleDocumentClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      const anchor = (e.target as HTMLElement | null)?.closest("a");
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      const rawHref = anchor.getAttribute("href");
      if (
        !rawHref ||
        rawHref.startsWith("mailto:") ||
        rawHref.startsWith("tel:")
      ) {
        return;
      }

      let targetUrl: URL;
      try {
        targetUrl = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (targetUrl.origin !== window.location.origin) return;

      // Capture same-page hash clicks before Next Link performs raw sticky element scroll
      if (targetUrl.pathname === window.location.pathname) {
        if (targetUrl.hash) {
          const targetId = decodeURIComponent(targetUrl.hash.slice(1));
          if (scrollToCurtainTarget(targetId, true)) {
            e.preventDefault();
            window.history.pushState(
              null,
              "",
              `${targetUrl.pathname}${targetUrl.hash}`
            );
          }
        }
        return;
      }

      setIsNavigating(true);
      clearPending();
      pendingTimerRef.current = setTimeout(() => {
        setIsNavigating(false);
      }, 6000);
    };

    // Use capture phase so e.preventDefault() runs before Next.js <Link> synthetic click handler
    document.addEventListener("click", handleDocumentClick, true);
    return () => {
      document.removeEventListener("click", handleDocumentClick, true);
      clearPending();
      if (animTimerRef.current) clearTimeout(animTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (prevPathRef.current === pathname) return;
    prevPathRef.current = pathname;

    setIsNavigating(false);
    if (pendingTimerRef.current) {
      clearTimeout(pendingTimerRef.current);
      pendingTimerRef.current = null;
    }

    if (window.location.hash) {
      const targetId = decodeURIComponent(window.location.hash.slice(1));
      window.requestAnimationFrame(() => {
        scrollToCurtainTarget(targetId, false);
      });
    }

    const node = contentRef.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    node.classList.remove("animate-route-enter");
    void node.offsetWidth;
    node.classList.add("animate-route-enter");

    if (animTimerRef.current) clearTimeout(animTimerRef.current);
    animTimerRef.current = setTimeout(() => {
      node.classList.remove("animate-route-enter");
    }, 220);
  }, [pathname]);

  return (
    <>
      <div
        aria-hidden="true"
        className={`fixed top-0 left-0 right-0 z-50 h-[3px] pointer-events-none transition-opacity duration-150 ${
          isNavigating ? "opacity-100" : "opacity-0"
        }`}
      >
        <div
          className={`h-full bg-[#EB9326] border-b border-[#3E0B0D]/60 ${
            isNavigating ? "animate-route-progress" : "w-0"
          }`}
        />
      </div>

      <div ref={contentRef} className="flex-1 flex flex-col w-full">
        {children}
      </div>
    </>
  );
}
