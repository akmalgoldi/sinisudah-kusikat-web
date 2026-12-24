import React from "react";

/**
 * Custom rotating shoe-care vector dividers (Sneaker, Scrub Brush, Shine Sparkle)
 * matching the flat cartoon line weight (#3E0B0D) across Ticker & Footer marquees.
 */
export function MarqueeSeparator({ index }: { index: number }) {
  const variant = index % 3;

  return (
    <span
      aria-hidden="true"
      className="inline-flex items-center justify-center shrink-0 mx-1"
    >
      {variant === 0 && (
        /* Classic Retro Sneaker Icon */
        <svg viewBox="0 0 28 20" className="w-6 h-4" fill="none">
          <path
            d="M3 13 C3 9, 5 5, 8 4 L12 7 C15 9, 20 9, 24 11 C25.5 11.7, 25.5 14, 25 15 L3 15 Z"
            fill="#EB9326"
            stroke="#3E0B0D"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <rect
            x="2.5"
            y="14"
            width="23"
            height="3.5"
            rx="1.5"
            fill="#F4ECCB"
            stroke="#3E0B0D"
            strokeWidth="1.6"
          />
          <line x1="12" y1="8" x2="14.5" y2="6.5" stroke="#F4ECCB" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="15" y1="9.5" x2="17.5" y2="8" stroke="#F4ECCB" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      )}

      {variant === 1 && (
        /* Wooden Scrub Brush Icon */
        <svg viewBox="0 0 26 20" className="w-5 h-4" fill="none">
          <rect
            x="3"
            y="3"
            width="20"
            height="5.5"
            rx="2.5"
            fill="#EB9326"
            stroke="#3E0B0D"
            strokeWidth="1.8"
          />
          <rect
            x="4.5"
            y="8.5"
            width="17"
            height="8"
            rx="1.5"
            fill="#F4ECCB"
            stroke="#3E0B0D"
            strokeWidth="1.7"
          />
          <line x1="9" y1="9" x2="9" y2="16" stroke="#3E0B0D" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="13" y1="9" x2="13" y2="16" stroke="#3E0B0D" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="17" y1="9" x2="17" y2="16" stroke="#3E0B0D" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      )}

      {variant === 2 && (
        /* Retro 4-Point Shine Sparkle + Soap Bubble */
        <svg viewBox="0 0 24 22" className="w-5 h-4" fill="none">
          <path
            d="M10 1 C10.8 7.5, 12.5 9.2, 19 10 C12.5 10.8, 10.8 12.5, 10 19 C9.2 12.5, 7.5 10.8, 1 10 C7.5 9.2, 9.2 7.5, 10 1 Z"
            fill="#EB9326"
            stroke="#3E0B0D"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle
            cx="19.5"
            cy="16.5"
            r="3"
            fill="#F4ECCB"
            stroke="#3E0B0D"
            strokeWidth="1.5"
          />
        </svg>
      )}
    </span>
  );
}

export function Ticker() {
  const items = [
    "Cuci Manual Tanpa Mesin",
    "Gratis Antar-Jemput 1–3 KM",
    "Sikat Lembut Sesuai Bahan",
    "Keringkan di Suhu Ruang",
    "Bisa Cuci Tas & Topi",
    "Buka Selasa–Minggu 17.00–22.00",
    "Sinisudah.Kusikat Balikpapan",
  ];

  return (
    <div
      className="ticker-wrap bg-[#D12225] text-[#F4ECCB] border-b-[1.5px] border-[#3E0B0D] py-3 overflow-hidden w-full select-none"
      aria-hidden="true"
    >
      <div className="animate-ticker flex items-center whitespace-nowrap text-xs sm:text-sm font-semibold uppercase tracking-[0.08em]">
        {[0, 1].map((groupIndex) => (
          <div key={groupIndex} className="flex items-center shrink-0">
            {items.map((item, idx) => (
              <span key={idx} className="inline-flex items-center">
                <span className="px-4 sm:px-5">{item}</span>
                <MarqueeSeparator index={idx} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
