"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyPillProps {
  value: string;
  label: string;
  copiedLabel?: string;
  variant?: "amber" | "cream";
  className?: string;
}

export function CopyPill({
  value,
  label,
  copiedLabel = "Tersalin!",
  variant = "cream",
  className = "",
}: CopyPillProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
        ok = true;
      }
    } catch {
      ok = false;
    }

    if (!ok) {
      try {
        const ta = document.createElement("textarea");
        ta.value = value;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand("copy");
        document.body.removeChild(ta);
      } catch {
        ok = false;
      }
    }

    if (ok) {
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2000);
    }
  };

  const baseTone = copied
    ? "bg-[#6E0F12] text-[#F4ECCB] border-[#3E0B0D] stamp-pop"
    : variant === "amber"
    ? "bg-[#EB9326] text-[#3E0B0D] border-[#3E0B0D] hover:bg-[#F4ECCB]"
    : "bg-[#F4ECCB] text-[#3E0B0D] border-[#3E0B0D] hover:bg-[#EB9326]";

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`${label}: ${value}`}
      className={`inline-flex items-center justify-center gap-1.5 rounded-full border-[1.5px] px-3 py-1.5 min-h-[40px] text-[11px] font-bold uppercase tracking-[0.04em] shadow-retro-xs hover:-translate-y-0.5 hover:shadow-retro-sm active:translate-x-[1.5px] active:translate-y-[1.5px] active:shadow-none transition-all duration-150 cursor-pointer select-none ${baseTone} ${className}`}
    >
      {copied ? (
        <Check className="w-3.5 h-3.5 shrink-0" strokeWidth={2.5} aria-hidden="true" />
      ) : (
        <Copy className="w-3.5 h-3.5 shrink-0" strokeWidth={2.2} aria-hidden="true" />
      )}
      <span aria-live="polite">{copied ? copiedLabel : label}</span>
    </button>
  );
}
