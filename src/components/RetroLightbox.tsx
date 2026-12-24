"use client";

import React, { useEffect, useRef } from "react";
import { X } from "lucide-react";

interface RetroLightboxProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  badge?: string;
  children: React.ReactNode;
}

export function RetroLightbox({
  isOpen,
  onClose,
  title,
  badge,
  children,
}: RetroLightboxProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    openerRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
      openerRef.current?.focus?.();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
      className="fixed inset-0 z-[70] bg-[#3E0B0D]/75 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="retro-modal-in w-full max-w-2xl rounded-[20px] border-[1.5px] border-[#3E0B0D] bg-[#E8DCB0] shadow-retro-lg overflow-hidden my-auto"
      >
        <div className="bg-[#D12225] border-b-[1.5px] border-[#3E0B0D] px-4 sm:px-5 py-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            {badge ? (
              <span className="retro-tag-amber px-2.5 py-0.5 text-[10px] shrink-0">
                {badge}
              </span>
            ) : null}
            <h3 className="text-xs sm:text-sm font-bold text-[#F4ECCB] leading-snug">
              {title}
            </h3>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup pratinjau foto"
            className="w-9 h-9 rounded-full border-[1.5px] border-[#3E0B0D] bg-[#F4ECCB] hover:bg-[#EB9326] text-[#3E0B0D] flex items-center justify-center shrink-0 shadow-retro-xs active:translate-x-[1.5px] active:translate-y-[1.5px] active:shadow-none transition-all cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={2.5} aria-hidden="true" />
          </button>
        </div>

        <div className="p-4 sm:p-5">{children}</div>
      </div>
    </div>
  );
}
