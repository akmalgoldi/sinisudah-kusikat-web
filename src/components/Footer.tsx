"use client";

import React from "react";
import Link from "next/link";
import { MarqueeSeparator } from "@/components/Ticker";
import { CopyPill } from "@/components/CopyPill";
import { DEFAULT_WA_URL, WORKSHOP_CONTACT } from "@/lib/workshop";
import { GroovySunburst, RetroArrow } from "@/components/VintageDecor";

export function Footer() {
  const waUrl = DEFAULT_WA_URL;
  const mapsUrl = WORKSHOP_CONTACT.mapsUrl;

  const tickerItems = [
    "Cuci Manual Tanpa Mesin",
    "Gratis Antar-Jemput 1–3 KM",
    "Sikat Lembut Sesuai Bahan",
    "Bisa Cuci Tas & Topi",
    "Buka Selasa–Minggu 17.00–22.00",
    "Sinisudah.Kusikat Balikpapan",
  ];

  const scrollToTop = () => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
  };

  return (
    <footer
      id="kontak"
      className="relative z-10 bg-vintage-red-stripes text-[#F4ECCB] border-t border-[#3E0B0D] w-full overflow-hidden"
    >
      {/* Footer Top Marquee */}
      <div
        className="ticker-wrap relative z-10 bg-[#6E0F12] text-[#F4ECCB] border-b border-[#3E0B0D] py-2.5 overflow-hidden select-none"
        aria-hidden="true"
      >
        <div className="animate-ticker flex items-center whitespace-nowrap text-xs sm:text-sm font-semibold uppercase tracking-[0.08em]">
          {[0, 1].map((groupIndex) => (
            <div key={groupIndex} className="flex items-center shrink-0">
              {tickerItems.map((item, idx) => (
                <span key={idx} className="inline-flex items-center">
                  <span className="px-4">{item}</span>
                  <MarqueeSeparator index={idx} />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <GroovySunburst variant="red" className="opacity-75" />
      {/* Essential Workshop Info Footer Card (Always opacity-100, never hidden) */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 pt-8 sm:pt-12 pb-5 relative z-10">
        <div className="bento-master relative !p-5 sm:!p-7">
          {/* Brand Row */}
          <div className="flex items-center pb-5 mb-5 border-b border-[#3E0B0D]/20">
            <Link
              href="/"
              aria-label="Sinisudah.Kusikat Beranda"
              className="group inline-flex items-center gap-3.5 min-h-[44px] w-fit focus:outline-none"
            >
              <span className="w-11 h-11 rounded-full border-[1.5px] border-[#3E0B0D] bg-[#F4ECCB] shadow-retro-xs flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <img
                  src="/assets/images/logo-sm.png"
                  alt="Logo Sinisudah.Kusikat"
                  className="w-8 h-8 object-contain"
                  width={32}
                  height={32}
                />
              </span>
              <span className="flex flex-col justify-center">
                <span className="flex items-start gap-1">
                  <span
                    className="font-display font-normal text-xl sm:text-[24px] tracking-[-0.01em] text-[#D12225] leading-none"
                    style={{ textShadow: "1.5px 1.5px 0px #3E0B0D" }}
                  >
                    Sinisudah.Kusikat
                  </span>
                  <span className="text-[10px] font-bold text-[#6E0F12]/80 mt-0.5 leading-none">
                    &reg;
                  </span>
                </span>
                <span className="text-xs sm:text-sm text-[#6E0F12] mt-1 leading-snug font-medium">
                  Cuci Sepatu, Tas &amp; Topi Manual &bull; {WORKSHOP_CONTACT.address}
                </span>
              </span>
            </Link>
          </div>

          {/* 3 Clean Essential Info Columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
            {/* Jam Operasional */}
            <div className="bento-module !p-4 sm:!p-5 flex flex-col justify-between gap-3">
              <div>
                <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-[#3E0B0D]/20">
                  <h3 className="font-retro text-xs sm:text-sm font-bold text-[#D12225] uppercase tracking-[0.04em]">
                    Jam Buka Workshop
                  </h3>
                  <span className="retro-tag-amber text-[10px] px-2.5 py-0.5">
                    WITA
                  </span>
                </div>
                <p className="text-sm font-bold text-[#3E0B0D]">
                  Selasa &ndash; Minggu: 17.00 &ndash; 22.00
                </p>
                <p className="text-xs font-semibold text-[#D12225] mt-1">
                  Hari Senin: Libur
                </p>
              </div>
              <p className="text-xs text-[#6E0F12] leading-relaxed">
                Antar langsung ke workshop bisa selama jam operasional buka.
              </p>
            </div>

            {/* Kontak Workshop */}
            <div className="bento-module !p-4 sm:!p-5 flex flex-col justify-between gap-3">
              <div>
                <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-[#3E0B0D]/20">
                  <h3 className="font-retro text-xs sm:text-sm font-bold text-[#D12225] uppercase tracking-[0.04em]">
                    Kontak &amp; Lokasi
                  </h3>
                  <span className="retro-tag-cream text-[10px] px-2.5 py-0.5">
                    Resmi
                  </span>
                </div>
                <p className="text-xs font-bold text-[#3E0B0D] mb-1">
                  {WORKSHOP_CONTACT.address}
                </p>
                <p className="text-xs text-[#6E0F12] leading-relaxed">
                  Kirim foto barang lewat WhatsApp atau cek rute workshop langsung di Google Maps.
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group retro-pill-red p-1.5 pl-4 text-xs"
                >
                  <span>WA: 0853-4808-5177</span>
                  <span
                    aria-hidden="true"
                    className="w-7 h-7 rounded-full border border-[#3E0B0D] bg-[#F4ECCB] text-[#D12225] flex items-center justify-center shrink-0 group-hover:translate-x-0.5 transition-transform"
                  >
                    <RetroArrow className="w-3 h-3" />
                  </span>
                </a>

                <div className="grid grid-cols-2 gap-2">
                  <CopyPill
                    value={WORKSHOP_CONTACT.waNumberDisplay}
                    label="Salin WA"
                    className="w-full"
                  />
                  <CopyPill
                    value={WORKSHOP_CONTACT.address}
                    label="Salin Alamat"
                    className="w-full"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={WORKSHOP_CONTACT.igUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border-[1.5px] border-[#3E0B0D] bg-[#DBCC95] hover:bg-[#F4ECCB] px-3 py-2 min-h-[40px] inline-flex items-center justify-center text-center text-[11px] font-bold text-[#3E0B0D] truncate transition-colors"
                  >
                    {WORKSHOP_CONTACT.igHandle}
                  </a>
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border-[1.5px] border-[#3E0B0D] bg-[#DBCC95] hover:bg-[#F4ECCB] px-3 py-2 min-h-[40px] inline-flex items-center justify-center gap-1 text-center text-[11px] font-bold text-[#D12225] truncate transition-colors"
                  >
                    <span>Google Maps</span>
                    <RetroArrow className="w-2.5 h-2.5 shrink-0" />
                  </a>
                </div>
              </div>
            </div>

            {/* Menu Halaman */}
            <div className="bento-module !p-4 sm:!p-5 flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#3E0B0D]/20">
                <h3 className="font-retro text-xs sm:text-sm font-bold text-[#D12225] uppercase tracking-[0.04em]">
                  Halaman
                </h3>
                <span className="retro-tag-cream text-[10px] px-2.5 py-0.5">
                  Menu
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {[
                  { label: "Beranda", href: "/" },
                  { label: "Paket Harga", href: "/layanan" },
                  { label: "Galeri Foto", href: "/galeri" },
                  { label: "Lokasi & FAQ", href: "/lokasi" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-full border border-[#3E0B0D]/60 bg-[#DBCC95] hover:bg-[#F4ECCB] px-3 py-2 min-h-[40px] text-xs font-bold text-[#3E0B0D] flex items-center justify-between gap-1 transition-colors"
                  >
                    <span className="truncate font-retro font-bold">{item.label}</span>
                    <RetroArrow className="w-2.5 h-2.5 shrink-0" />
                  </Link>
                ))}
              </div>

              <button
                type="button"
                onClick={scrollToTop}
                className="w-full retro-pill-dark py-2.5 min-h-[40px] px-4 text-xs"
              >
                <span>Kembali ke Atas</span>
                <span aria-hidden="true">&uarr;</span>
              </button>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-5 px-2 pb-6 sm:pb-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left text-xs font-medium text-[#F4ECCB]/95">
          <p>
            &copy; 2026 <strong className="font-bold">Sinisudah.Kusikat</strong>{" "}
            Balikpapan. Seluruh hak cipta dilindungi.
          </p>
          <p className="inline-flex items-center gap-2 font-semibold">
            <span className="w-2 h-2 rounded-full bg-[#EB9326]" />
            <span>Balikpapan, Kalimantan Timur</span>
          </p>
        </div>
      </div>

      {/* Monumental Aged Cream Bottom Wordmark (above sunburst rays, clean mobile margin) */}
      <div
        aria-hidden="true"
        className="relative z-10 w-full overflow-hidden select-none pointer-events-none px-2 sm:px-4 pt-1 pb-4 sm:pb-2"
      >
        <div
          className="font-display text-[17.5vw] sm:text-[18vw] xl:text-[17.5vw] leading-[0.92] tracking-[0.01em] text-[#E8DCB0] uppercase whitespace-nowrap text-center"
          style={{
            WebkitTextStroke: "0.032em #3E0B0D",
            paintOrder: "stroke fill",
            textShadow: "0.035em 0.04em 0px #3E0B0D",
          }}
        >
          KUSIKAT
        </div>
      </div>
    </footer>
  );
}
