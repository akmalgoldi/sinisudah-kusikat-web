"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { DEFAULT_WA_URL } from "@/lib/workshop";
import { GroovySunburst, RetroArrow } from "@/components/VintageDecor";

const HERO_LINE_1 = Array.from("SINISUDAH");
const HERO_LINE_2 = Array.from("KUSIKAT!");

function SparkleIcon({
  className,
  style,
}: {
  className: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      className={className}
      style={style}
      fill="currentColor"
    >
      <path d="M16 0 C17 11 21 15 32 16 C21 17 17 21 16 32 C15 21 11 17 0 16 C11 15 15 11 16 0 Z" />
    </svg>
  );
}

const HERO_BUBBLES = [
  { id: 0, cx: 445, cy: 396, r: 15, arc: "M 439 390 A 8 8 0 0 1 450 388", arcColor: "#D12225", animClass: "animate-bubble-a", delay: "0s" },
  { id: 1, cx: 484, cy: 336, r: 19, arc: "M 476 328 A 10 10 0 0 1 490 325", arcColor: "#EB9326", animClass: "animate-bubble-b", delay: "0.4s" },
  { id: 2, cx: 456, cy: 272, r: 12, arc: "", arcColor: "", animClass: "animate-bubble-a", delay: "1.1s" },
  { id: 3, cx: 496, cy: 222, r: 15, arc: "M 490 216 A 7 7 0 0 1 500 214", arcColor: "#D12225", animClass: "animate-bubble-b", delay: "0.8s" },
  { id: 4, cx: 468, cy: 176, r: 8, arc: "", arcColor: "", animClass: "animate-bubble-a", delay: "1.6s" },
] as const;

export function Hero() {
  const waUrl = DEFAULT_WA_URL;
  const posterRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const waveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const boostTimerRef = useRef<{ scrub?: ReturnType<typeof setTimeout>; sit?: ReturnType<typeof setTimeout> }>({});
  const bubbleTimersRef = useRef<Record<number, ReturnType<typeof setTimeout>>>({});
  const [waveTick, setWaveTick] = useState(0);
  const [scrubBoost, setScrubBoost] = useState(false);
  const [sitBoost, setSitBoost] = useState(false);
  const [bubbleStates, setBubbleStates] = useState<Record<number, "pop" | "respawn">>({});

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (waveTimerRef.current) clearTimeout(waveTimerRef.current);
      if (boostTimerRef.current.scrub) clearTimeout(boostTimerRef.current.scrub);
      if (boostTimerRef.current.sit) clearTimeout(boostTimerRef.current.sit);
      Object.values(bubbleTimersRef.current).forEach((t) => clearTimeout(t));
    };
  }, []);

  const popBubble = (e: React.MouseEvent<HTMLButtonElement>, id: number) => {
    e.stopPropagation();
    if (bubbleStates[id] === "pop") return;
    if (bubbleTimersRef.current[id]) clearTimeout(bubbleTimersRef.current[id]);
    setBubbleStates((prev) => ({ ...prev, [id]: "pop" }));
    bubbleTimersRef.current[id] = setTimeout(() => {
      setBubbleStates((prev) => ({ ...prev, [id]: "respawn" }));
      bubbleTimersRef.current[id] = setTimeout(() => {
        setBubbleStates((prev) => {
          const next = { ...prev };
          delete next[id];
          return next;
        });
      }, 420);
    }, 1150);
  };

  const triggerScrubBoost = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setScrubBoost(true);
    if (boostTimerRef.current.scrub) clearTimeout(boostTimerRef.current.scrub);
    boostTimerRef.current.scrub = setTimeout(() => setScrubBoost(false), 1200);
  };

  const triggerSitBoost = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setSitBoost(true);
    if (boostTimerRef.current.sit) clearTimeout(boostTimerRef.current.sit);
    boostTimerRef.current.sit = setTimeout(() => setSitBoost(false), 1200);
  };

  const triggerTitleWave = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setWaveTick((prev) => prev + 1);
    if (waveTimerRef.current) clearTimeout(waveTimerRef.current);
    waveTimerRef.current = setTimeout(() => {
      setWaveTick(0);
    }, 950);
  };

  const handlePosterPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const node = posterRef.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;

    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      node.style.setProperty("--hx", nx.toFixed(3));
      node.style.setProperty("--hy", ny.toFixed(3));
    });
  };

  const handlePosterPointerLeave = () => {
    const node = posterRef.current;
    if (!node) return;
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    node.style.setProperty("--hx", "0");
    node.style.setProperty("--hy", "0");
  };

  return (
    <section
      id="hero"
      className="relative bg-transparent pt-9 pb-7 sm:pt-11 sm:pb-8 lg:pt-12 lg:pb-8 px-4 sm:px-6 lg:px-10 w-full overflow-x-clip"
    >
      <div className="max-w-[1400px] mx-auto relative z-10">
        {/* ===================================================================
            HERO RETRO BENTO POSTER WINDOW (Matches Sunday Railway + Footer)
            =================================================================== */}
        <div className="rounded-[20px] border-[1.5px] border-[#3E0B0D] bg-[#F4ECCB] shadow-retro-lg overflow-hidden">
          {/* Top Diner Red Window Chrome Bar */}
          <div className="bg-[#D12225] border-b-[1.5px] border-[#3E0B0D] px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3">
            {/* Retro Stack Icon */}
            <div className="hidden sm:flex flex-col gap-[3px] shrink-0" aria-hidden="true">
              <span className="w-5 h-[2.5px] bg-[#F4ECCB] rounded-full" />
              <span className="w-5 h-[2.5px] bg-[#EB9326] rounded-full" />
              <span className="w-5 h-[2.5px] bg-[#F4ECCB] rounded-full" />
            </div>

            {/* Center Chrome Address Pill */}
            <div className="min-w-0 flex-1 max-w-xl mx-auto rounded-full border-[1.5px] border-[#3E0B0D] bg-[#F4ECCB] px-3 sm:px-3.5 py-1 text-center shadow-retro-xs">
              <p className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.05em] text-[#3E0B0D] truncate">
                <span className="sm:hidden">Workshop &bull; Balikpapan</span>
                <span className="hidden sm:inline">
                  Sepatu, Tas &amp; Topi &bull; Balikpapan
                </span>
              </p>
            </div>

            {/* Right Dual Dots */}
            <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
              <span className="w-3.5 h-3.5 rounded-full border-[1.5px] border-[#3E0B0D] bg-[#EB9326]" />
              <span className="w-3.5 h-3.5 rounded-full border-[1.5px] border-[#3E0B0D] bg-[#E8DCB0]" />
            </div>
          </div>

          {/* Inner Aged Cream Poster Canvas */}
          <div
            ref={posterRef}
            onPointerMove={handlePosterPointerMove}
            onPointerLeave={handlePosterPointerLeave}
            className="relative bg-vintage-soft-dots shadow-[inset_0_0_68px_rgba(110,15,18,0.12)] px-3 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-6 sm:pb-8 lg:pb-9 flex flex-col items-center text-center overflow-hidden"
          >
            {/* 1970s Groovy Wavy Sunburst Behind Poster Content */}
            <GroovySunburst variant="hero" />

            {/* Poster Top Row Corner Meta */}
            <div className="w-full flex items-center justify-between gap-3 relative z-20 mb-2 sm:mb-3 px-1 sm:px-2">
              <div className="text-left leading-tight hidden sm:block">
                <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#D12225] block">
                  Workshop Balikpapan
                </span>
                <span className="text-[11px] font-medium text-[#6E0F12]/85 block mt-0.5">
                  Cuci Manual Tanpa Mesin
                </span>
              </div>

              <div className="sm:hidden retro-tag-cream px-2.5 py-0.5 text-[10px]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D12225]" />
                <span>Cuci Manual</span>
              </div>

              {/* Corner Sticker Pill (Desktop/Tablet) */}
              <Link
                href="/lokasi"
                className="hidden sm:inline-flex retro-tag-cream hover:bg-[#EB9326] px-3.5 py-1.5 min-h-[36px] text-[11px] shadow-retro-sm hover:-translate-y-0.5 hover:-rotate-1 hover:shadow-retro transition-all duration-150 select-none shrink-0"
              >
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full border border-[#3E0B0D] bg-[#EB9326] shrink-0"
                />
                <span>Gratis Jemput 1–3 KM</span>
              </Link>
            </div>

            {/* Minimal Outer Framing Sparkles */}
            <div
              aria-hidden="true"
              className="pointer-events-none select-none absolute inset-0 overflow-hidden z-[5]"
            >
              <SparkleIcon className="hidden sm:block absolute top-[15%] left-[3%] w-5 h-5 text-[#D12225] animate-sparkle-twinkle" />
              <SparkleIcon
                className="hidden sm:block absolute top-[16%] right-[3.5%] w-5 h-5 text-[#E08B22] animate-sparkle-twinkle"
                style={{ animationDelay: "0.9s" }}
              />
              <SparkleIcon
                className="hidden md:block absolute bottom-[18%] left-[3%] w-4 h-4 text-[#E08B22] animate-sparkle-twinkle"
                style={{ animationDelay: "1.7s" }}
              />
              <SparkleIcon
                className="hidden md:block absolute bottom-[18%] right-[3.5%] w-4 h-4 text-[#D12225] animate-sparkle-twinkle"
                style={{ animationDelay: "0.4s" }}
              />
            </div>

            {/* =================================================================
                SYMMETRIC CREATIVE HERO STAGE (Interactive Lettering & Props)
                ================================================================= */}
            <div className="w-full max-w-[1300px] mx-auto relative z-10">
              <h1 className="sr-only">
                Sepatu Kotor? Sini Sudah, Kusikat! Workshop Cuci Sepatu, Tas &amp; Topi Manual Balikpapan
              </h1>

              <div className="grid grid-cols-2 items-end gap-x-2 sm:gap-x-5 md:gap-x-8 gap-y-2 lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-x-3 xl:gap-x-5 select-none">
                {/* LEFT WORKSHOP STATION: Articulated Scrubber Mascot + Wash Bucket + Floating Bubbles */}
                <div
                  data-hero-char="scrub"
                  onClick={triggerScrubBoost}
                  style={{
                    transform:
                      "translate3d(calc(var(--hx, 0) * -6px), calc(var(--hy, 0) * -3px), 0)",
                    transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                  className={`group/scrub order-2 lg:order-1 justify-self-end lg:self-end relative w-[142px] min-[390px]:w-[152px] sm:w-[190px] md:w-[215px] lg:w-[172px] xl:w-[200px] min-[1400px]:w-[235px] aspect-[520/585] shrink-0 cursor-pointer ${
                    scrubBoost ? "rig-scrub-fast" : ""
                  }`}
                >
                  {/* Matched Hand-Inked SVG Props & Bubbles Behind/Around Scrubber */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 520 585"
                    className="absolute inset-0 w-full h-full z-10 pointer-events-none overflow-visible"
                  >
                    {/* Soft Floor Ground Shadow */}
                    <ellipse
                      cx="268"
                      cy="566"
                      rx="228"
                      ry="15"
                      fill="#3E0B0D"
                      fillOpacity="0.14"
                      className="hero-shadow-scrub"
                    />

                    {/* Foam Wash Bucket (Bottom-Left) */}
                    <g stroke="#3E0B0D" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
                      {/* Bucket Wire Handle */}
                      <path d="M 30 434 Q 76 382 122 434" fill="none" strokeWidth="3.8" />
                      {/* Bucket Body */}
                      <path
                        d="M 28 432 L 124 432 L 110 554 Q 76 566 42 554 Z"
                        fill="#D12225"
                      />
                      {/* Rim Highlight & Metal Band */}
                      <path d="M 32 452 L 120 452 L 118 470 L 34 470 Z" fill="#EB9326" />
                      {/* Cream Soap Overflow Puffs */}
                      <path
                        d="M 22 432 C 18 412, 40 400, 56 410 C 66 394, 94 396, 100 412 C 118 408, 134 422, 126 436 C 116 446, 98 440, 88 446 C 72 454, 52 444, 38 446 C 28 446, 22 440, 22 432 Z"
                        fill="#FBF0D6"
                      />
                      <circle cx="96" cy="482" r="8" fill="#FBF0D6" />
                      <circle cx="104" cy="498" r="5" fill="#FBF0D6" />
                    </g>

                    {/* Tilted Cleaner Spray Bottle Beside Bucket */}
                    <g transform="translate(8, 492) rotate(-14 20 30)" stroke="#3E0B0D" strokeWidth="3.8" strokeLinejoin="round">
                      <rect x="6" y="18" width="28" height="44" rx="7" fill="#EB9326" />
                      <rect x="14" y="8" width="12" height="12" rx="2" fill="#FBF0D6" />
                      <path d="M 10 8 L 32 6 L 34 12 L 12 14 Z" fill="#D12225" />
                      <line x1="12" y1="36" x2="28" y2="36" strokeWidth="3" />
                      <line x1="12" y1="46" x2="24" y2="46" strokeWidth="3" />
                    </g>

                    {/* Playful Rising Soap Bubbles toward Headline (Poppable!) */}
                    <g stroke="#3E0B0D" strokeWidth="3.5">
                      {HERO_BUBBLES.map((b) => {
                        const state = bubbleStates[b.id];
                        return (
                          <g key={b.id} className={b.animClass} style={{ animationDelay: b.delay }}>
                            <g
                              className={
                                state === "pop"
                                  ? "bubble-pop-out"
                                  : state === "respawn"
                                  ? "bubble-respawn"
                                  : undefined
                              }
                            >
                              <circle cx={b.cx} cy={b.cy} r={b.r} fill="#FBF0D6" />
                              {b.arc ? (
                                <path
                                  d={b.arc}
                                  fill="none"
                                  stroke={b.arcColor}
                                  strokeWidth={b.id === 1 ? "3" : "2.5"}
                                  strokeLinecap="round"
                                />
                              ) : null}
                            </g>
                            {state === "pop" ? (
                              <g
                                className="bubble-ray-burst"
                                stroke={b.id % 2 === 0 ? "#D12225" : "#EB9326"}
                                strokeWidth="3"
                                strokeLinecap="round"
                              >
                                <line x1={b.cx - b.r - 4} y1={b.cy} x2={b.cx - b.r - 12} y2={b.cy} />
                                <line x1={b.cx + b.r + 4} y1={b.cy} x2={b.cx + b.r + 12} y2={b.cy} />
                                <line x1={b.cx} y1={b.cy - b.r - 4} x2={b.cx} y2={b.cy - b.r - 12} />
                                <line x1={b.cx} y1={b.cy + b.r + 4} x2={b.cx} y2={b.cy + b.r + 12} />
                                <line x1={b.cx - b.r * 0.85} y1={b.cy - b.r * 0.85} x2={b.cx - b.r * 1.4} y2={b.cy - b.r * 1.4} />
                                <line x1={b.cx + b.r * 0.85} y1={b.cy - b.r * 0.85} x2={b.cx + b.r * 1.4} y2={b.cy - b.r * 1.4} />
                              </g>
                            ) : null}
                          </g>
                        );
                      })}
                    </g>
                  </svg>

                  {/* Accessible Pop Hit Targets Over the 5 Soap Bubbles */}
                  {HERO_BUBBLES.map((b) => (
                    <button
                      key={`hit-${b.id}`}
                      type="button"
                      onClick={(e) => popBubble(e, b.id)}
                      aria-label="Pecahkan gelembung sabun"
                      title="Klik untuk pecahkan!"
                      style={{
                        left: `${((b.cx - Math.max(b.r + 8, 20)) / 520) * 100}%`,
                        top: `${((b.cy - Math.max(b.r + 8, 20)) / 585) * 100}%`,
                        width: `${((Math.max(b.r + 8, 20) * 2) / 520) * 100}%`,
                        height: `${((Math.max(b.r + 8, 20) * 2) / 585) * 100}%`,
                      }}
                      className="absolute z-30 rounded-full cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#D12225]"
                    />
                  ))}

                  {/* Intact Cartoon Scrubber Mascot (425 x 560) with Seamless Rubber-Hose Motion */}
                  <div className="hero-mascot-scrub absolute left-[17.31%] top-[4.27%] w-[81.73%] aspect-[425/560] z-20 pointer-events-none">
                    <img
                      src="/assets/images/hero-char-scrub-clean.png"
                      alt="Karakter menyikat sepatu manual dengan ember dan busa pembersih"
                      width={425}
                      height={560}
                      className="w-full h-full object-contain"
                      draggable={false}
                    />
                    {/* Locked-in Natural Blink Eyelids + Animated Hand Swishes & Foam Bubbles */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 425 560"
                      className="absolute inset-0 w-full h-full overflow-visible"
                    >
                      <g className="rig-blink-a">
                        <ellipse
                          cx="234"
                          cy="136.5"
                          rx="13"
                          ry="21"
                          transform="rotate(12 234 136.5)"
                          fill="#FBF0D6"
                        />
                        <path
                          d="M 223 137 Q 234 148 245 138"
                          fill="none"
                          stroke="#3F0B0D"
                          strokeWidth="4"
                          strokeLinecap="round"
                        />
                        <ellipse
                          cx="287"
                          cy="145.5"
                          rx="12"
                          ry="20.5"
                          transform="rotate(12 287 145.5)"
                          fill="#FBF0D6"
                        />
                        <path
                          d="M 276 145 Q 287 156 297 147"
                          fill="none"
                          stroke="#3F0B0D"
                          strokeWidth="4"
                          strokeLinecap="round"
                        />
                      </g>
                      <g
                        className="animate-hero-swish"
                        fill="none"
                        stroke="#3F0B0D"
                        strokeWidth="3.6"
                        strokeLinecap="round"
                      >
                        <path d="M 353 331 Q 368 345 376 364" />
                        <path d="M 370 328 Q 382 339 387 353" />
                      </g>
                      <g stroke="#3F0B0D" strokeWidth="3.4" fill="#FBF0D6">
                        <circle cx="387" cy="426" r="10" className="hero-foam-pop" />
                        <circle
                          cx="410.5"
                          cy="451"
                          r="6.5"
                          className="hero-foam-pop"
                          style={{ animationDelay: "0.38s" }}
                        />
                      </g>
                    </svg>
                  </div>
                </div>

                {/* CENTER MONUMENTAL CAPRASIMO TITLE (Hover/Tap Kinetic Bounce) */}
                <div
                  aria-hidden="true"
                  onClick={triggerTitleWave}
                  style={{
                    transform:
                      "translate3d(calc(var(--hx, 0) * 4px), calc(var(--hy, 0) * -4px), 0)",
                    transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                  className="col-span-2 lg:col-span-1 order-1 lg:order-2 lg:self-center flex flex-col items-center text-center font-display text-[#D12225] uppercase leading-[0.87] tracking-[0.01em] retro-block-type shrink-0"
                >
                  <span className="inline-flex items-baseline justify-center text-[2.85rem] min-[390px]:text-[3.2rem] sm:text-[4.9rem] md:text-[5.5rem] lg:text-[4.65rem] xl:text-[5.9rem] min-[1400px]:text-[7.2rem] whitespace-nowrap">
                    {HERO_LINE_1.map((ch, idx) => (
                      <span
                        key={`${idx}-${waveTick}`}
                        style={{
                          "--letter-tilt": idx % 2 === 0 ? "-3.5deg" : "3.5deg",
                          animationDelay: `${idx * 28}ms`,
                        } as React.CSSProperties}
                        className={`hero-letter ${waveTick > 0 ? "hero-letter-hop" : ""}`}
                      >
                        {ch}
                      </span>
                    ))}
                  </span>
                  <span className="inline-flex items-baseline justify-center text-[2.72rem] min-[390px]:text-[3.05rem] sm:text-[4.7rem] md:text-[5.25rem] lg:text-[4.45rem] xl:text-[5.6rem] min-[1400px]:text-[6.85rem] whitespace-nowrap mt-[0.06em]">
                    {HERO_LINE_2.map((ch, idx) => {
                      const waveIdx = HERO_LINE_1.length + idx;
                      return (
                        <span
                          key={`${waveIdx}-${waveTick}`}
                          style={{
                            "--letter-tilt": idx % 2 === 0 ? "3.5deg" : "-3.5deg",
                            animationDelay: `${waveIdx * 28}ms`,
                          } as React.CSSProperties}
                          className={`hero-letter ${waveTick > 0 ? "hero-letter-hop" : ""}`}
                        >
                          {ch}
                        </span>
                      );
                    })}
                  </span>
                </div>

                {/* RIGHT SHOWCASE STATION: Articulated Sneaker Checker Seated Naturally on Custom 50s Retro Diner Stool */}
                <div
                  data-hero-char="sit"
                  onClick={triggerSitBoost}
                  style={{
                    transform:
                      "translate3d(calc(var(--hx, 0) * 6px), calc(var(--hy, 0) * 3px), 0)",
                    transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                  className={`group/sit order-3 lg:order-3 justify-self-start lg:self-end relative w-[124px] min-[390px]:w-[132px] sm:w-[164px] md:w-[184px] lg:w-[148px] xl:w-[172px] min-[1400px]:w-[198px] aspect-[360/625] shrink-0 cursor-pointer ${
                    sitBoost ? "rig-sit-fast" : ""
                  }`}
                >
                  {/* Hand-Inked 1950s Retro Diner Stool + Shoebox Stack Behind Sitter (z-10) */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 360 625"
                    className="absolute inset-0 w-full h-full z-10 pointer-events-none overflow-visible"
                  >
                    {/* Floor Ground Shadow */}
                    <ellipse cx="218" cy="610" rx="126" ry="13" fill="#3E0B0D" fillOpacity="0.14" />

                    {/* Stacked Retro Shoe Boxes Beside Stool Legs */}
                    <g stroke="#3E0B0D" strokeWidth="3.8" strokeLinejoin="round">
                      <rect x="266" y="538" width="84" height="58" rx="6" fill="#F4ECCB" />
                      <path d="M 262 538 L 354 538 L 354 552 L 262 552 Z" fill="#D12225" />
                      <circle cx="308" cy="574" r="7" fill="#EB9326" />
                    </g>

                    {/* Retro Diner Stool Chrome Legs & Footrest Ring */}
                    <g stroke="#3E0B0D" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                      {/* Center Column */}
                      <rect x="200" y="424" width="22" height="172" fill="#FBF0D6" />
                      {/* Splayed Outer Chrome Legs */}
                      <path d="M 192 432 L 154 606 L 172 606 L 204 440 Z" fill="#F4ECCB" />
                      <path d="M 230 432 L 268 606 L 250 606 L 218 440 Z" fill="#F4ECCB" />
                      {/* Floor Rubber Leg Caps */}
                      <rect x="148" y="596" width="28" height="14" rx="5" fill="#D12225" />
                      <rect x="246" y="596" width="28" height="14" rx="5" fill="#D12225" />
                      <rect x="196" y="590" width="30" height="14" rx="5" fill="#D12225" />
                      {/* Circular Footrest Ring Passing Cleanly Behind/Under Feet */}
                      <path
                        d="M 150 532 Q 211 550 272 532"
                        fill="none"
                        stroke="#3E0B0D"
                        strokeWidth="12"
                      />
                      <path
                        d="M 150 532 Q 211 550 272 532"
                        fill="none"
                        stroke="#FBF0D6"
                        strokeWidth="5.5"
                      />
                    </g>

                    {/* Padded Amber + Diner Red Stool Cushion Right Under Hips (y=386..434) */}
                    <g stroke="#3E0B0D" strokeWidth="4" strokeLinejoin="round">
                      {/* Lower Red Trim Band */}
                      <path
                        d="M 118 408 L 304 408 L 304 426 Q 211 440 118 426 Z"
                        fill="#D12225"
                      />
                      {/* Cream Diner Stripe Detail on Rim */}
                      <line x1="128" y1="418" x2="294" y2="418" stroke="#FBF0D6" strokeWidth="3" strokeDasharray="16 10" />
                      {/* Amber Top Cushion Dome Directly Supporting Sitter's Hips */}
                      <rect x="114" y="384" width="194" height="28" rx="14" fill="#EB9326" />
                      <path d="M 134 394 Q 211 389 286 394" fill="none" stroke="#FBF0D6" strokeWidth="3.5" strokeLinecap="round" />
                    </g>

                    {/* Outer Accent Sparkle */}
                    <path
                      d="M 26 78 L 29.5 90 L 41 93.5 L 29.5 97 L 26 109 L 22.5 97 L 11 93.5 L 22.5 90 Z"
                      fill="#EB9326"
                      stroke="#3E0B0D"
                      strokeWidth="2.5"
                      strokeLinejoin="round"
                      className="animate-sparkle-twinkle"
                    />
                  </svg>

                  {/* Intact Cartoon Seated Sitter Mascot (323 x 560) with Seamless Sway & Sparkles */}
                  <div className="hero-mascot-sit absolute left-0 top-0 w-[89.72%] aspect-[323/560] z-20 pointer-events-none">
                    <img
                      src="/assets/images/hero-char-sit-clean.png"
                      alt="Karakter duduk di bangku retro menunjukkan sepatu bersih mengilap"
                      width={323}
                      height={560}
                      className="w-full h-full object-contain"
                      draggable={false}
                    />
                    {/* Locked-in Natural Blink Eyelids + Animated Sneaker Sparkles */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 323 560"
                      className="absolute inset-0 w-full h-full overflow-visible"
                    >
                      <g className="rig-blink-b">
                        <ellipse
                          cx="177.5"
                          cy="121"
                          rx="10.8"
                          ry="19.8"
                          transform="rotate(6 177.5 121)"
                          fill="#FBF0D6"
                        />
                        <path
                          d="M 168 123 Q 177.5 133 187 122"
                          fill="none"
                          stroke="#470C0E"
                          strokeWidth="4"
                          strokeLinecap="round"
                        />
                        <ellipse
                          cx="226.5"
                          cy="125"
                          rx="11.6"
                          ry="20.4"
                          transform="rotate(6 226.5 125)"
                          fill="#FBF0D6"
                        />
                        <path
                          d="M 217 126 Q 226.5 136 236 125"
                          fill="none"
                          stroke="#470C0E"
                          strokeWidth="4"
                          strokeLinecap="round"
                        />
                      </g>
                      <g
                        fill="#FBF0D6"
                        stroke="#470C0E"
                        strokeWidth="2.6"
                        strokeLinejoin="round"
                      >
                        <path
                          d="M 100 84 L 104 96 L 114 100.5 L 104 105 L 100 117 L 96 105 L 86 100.5 L 96 96 Z"
                          className="animate-sparkle-twinkle"
                          style={{ animationDelay: "0.25s" }}
                        />
                        <path
                          d="M 119.5 117 L 122.5 126 L 130 129 L 122.5 132 L 119.5 141 L 116.5 132 L 109 129 L 116.5 126 Z"
                          className="animate-sparkle-twinkle"
                          style={{ animationDelay: "1.15s" }}
                        />
                      </g>
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Concise Hook & Centered Outlined Hard-Shadow CTAs */}
            <div className="max-w-[58ch] w-full mx-auto mt-3 sm:mt-4 relative z-10 flex flex-col items-center gap-3.5 sm:gap-4">
              <p className="text-sm sm:text-base lg:text-[17px] text-[#3E0B0D] font-medium leading-relaxed">
                Sepatu, tas, atau topi mulai dekil? Biar kami{" "}
                <strong className="font-bold text-[#D12225]">
                  sikat manual satu per satu
                </strong>{" "}
                &mdash; gratis antar-jemput 1&ndash;3 km area Balikpapan.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full sm:w-auto">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group retro-pill-red p-1.5 pl-6 text-xs sm:text-sm"
                >
                  <span>Chat WhatsApp</span>
                  <span
                    aria-hidden="true"
                    className="w-9 h-9 rounded-full bg-[#F4ECCB] border border-[#3E0B0D] text-[#D12225] flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                  >
                    <RetroArrow className="w-3.5 h-3.5" />
                  </span>
                </a>

                <Link
                  href="/layanan"
                  className="group retro-pill-cream !bg-[#F4ECCB] hover:!bg-[#DBCC95] p-1.5 pl-6 text-xs sm:text-sm"
                >
                  <span>Lihat Paket Harga</span>
                  <span
                    aria-hidden="true"
                    className="w-9 h-9 rounded-full border border-[#3E0B0D] bg-[#DBCC95] text-[#3E0B0D] flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                  >
                    <RetroArrow className="w-3.5 h-3.5" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
