import React from "react";
import { DEFAULT_WA_URL } from "@/lib/workshop";
import {
  ShoePackagesSlider,
  type ShoePackageItem,
} from "@/components/ShoePackagesSlider";
import { GroovySunburst, RetroArrow } from "@/components/VintageDecor";

const SHOE_PACKAGES: ShoePackageItem[] = [
  {
    code: "PAKET 01",
    name: "Fast Clean",
    price: "Rp35.000",
    estimate: "Estimasi 1–2 hari*",
    summary:
      "Pas buat sepatu harian yang baru kena debu jalanan atau cipratan ringan.",
    highlights: [
      "Cuci bagian upper dan pinggiran midsole",
      "Disikat manual menyesuaikan bahan",
      "Dikeringkan alami tanpa panas matahari",
    ],
  },
  {
    code: "SERING DIPILIH",
    name: "Deep Clean",
    price: "Rp45.000 – Rp60.000",
    estimate: "Estimasi 2–4 hari*",
    summary:
      "Cuci luar dalam untuk noda membandel, kerak di sol bawah, atau bau lembap.",
    highlights: [
      "Upper, midsole, outsole, insole, dan tali dicuci terpisah",
      "Tarif mengikuti bahan sepatu dan tingkat kotornya",
      "Pewangi aman untuk bagian dalam sepatu",
    ],
    featured: true,
  },
  {
    code: "PAKET 03",
    name: "Unyellowing & Repaint",
    price: "Rp125.000",
    estimate: "Estimasi cek admin*",
    summary:
      "Membantu memudarkan sol yang menguning atau menyegarkan warna pudar.",
    highlights: [
      "Sudah termasuk cuci Deep Clean lengkap",
      "Perawatan khusus untuk karet midsole menguning",
      "Dikerjakan bertahap supaya lem sepatu tetap aman",
    ],
  },
];

const EXTRA_CLEAN_ITEMS = ["Ransel", "Sling Bag", "Totebag", "Topi"];

export function Services({ headingAs = "h2" }: { headingAs?: "h1" | "h2" }) {
  const HeadingTag = headingAs;
  return (
    <section
      id="layanan"
      className="relative bg-vintage-red-halftone text-[#F4ECCB] border-b border-[#3E0B0D] pt-10 pb-16 md:pt-14 md:pb-20 px-4 sm:px-6 lg:px-10 w-full overflow-hidden"
    >
      <GroovySunburst variant="red" />
      <div className="max-w-[1400px] mx-auto relative z-10">
        {/* Section Header */}
        <div className="reveal-header flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div className="max-w-xl">
            <div className="retro-tag-amber px-3.5 py-1 text-[11px] mb-3.5">
              <span className="w-2 h-2 rounded-full bg-[#D12225]" />
              <span>01 // Tarif Layanan</span>
            </div>
            <HeadingTag className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] text-[#F4ECCB] tracking-tight leading-[1.02] retro-heading-cream">
              Pilih Paket Cuci.
            </HeadingTag>
          </div>

          <p className="text-sm sm:text-base text-[#F4ECCB]/95 max-w-md leading-relaxed font-medium">
            Bingung pilih paket yang mana? Kirim foto kondisi sepatumu via
            WhatsApp dulu, nanti kami bantu arahkan.
          </p>
        </div>

        {/* Footer-Style Aged Cream Master Bento Shell */}
        <div className="bento-master !p-4 sm:!p-8">
          <div className="flex flex-nowrap items-center justify-between gap-2.5 pb-4 sm:pb-5 mb-5 sm:mb-6 border-b border-[#3E0B0D]/25">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D12225] border border-[#3E0B0D] shrink-0" />
              <span className="font-retro text-[11px] sm:text-sm font-bold uppercase tracking-[0.04em] sm:tracking-[0.05em] text-[#D12225] whitespace-nowrap truncate">
                Daftar Harga Sepatu
              </span>
            </div>
            <span className="lg:hidden retro-tag-cream px-2.5 py-0.5 text-[10px] shrink-0 whitespace-nowrap">
              <span>Geser</span>
              <RetroArrow className="w-2.5 h-2.5" />
            </span>
            <span className="hidden lg:inline-flex retro-tag-amber px-3 py-0.5 text-[10px] shrink-0 whitespace-nowrap">
              100% Handwash Care
            </span>
          </div>

          {/* 3 Inner Modules (Horizontal Slider on Mobile/Tablet, 3-Column Grid on Desktop) */}
          <div className="cascade-group">
            <ShoePackagesSlider packages={SHOE_PACKAGES} />
          </div>

          {/* Cuci Tas & Topi */}
          <div
            id="tas-topi"
            className="reveal bento-module mt-5 sm:mt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-5"
          >
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 mb-2.5">
                <span className="inline-flex items-center rounded-full border-[1.5px] border-[#3E0B0D] bg-[#D12225] text-[#F4ECCB] px-3 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] shadow-retro-xs">
                  Layanan Lain
                </span>
                <span className="retro-tag-amber px-3 py-0.5 text-[10px]">
                  Cuci Tas &amp; Topi
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl text-[#D12225] tracking-tight">
                Cuci Tas &amp; Topi
              </h3>
              <p className="text-sm sm:text-base text-[#6E0F12] mt-2 leading-relaxed">
                Kami juga melayani cuci manual untuk ransel, sling bag, totebag
                kanvas, sampai topi tanpa merusak bagian lidah topinya.{" "}
                <strong className="font-bold text-[#3E0B0D]">
                  Tarif dan lama pengerjaan dicek langsung lewat WhatsApp admin
                </strong>{" "}
                sesuai ukuran, bahan, dan kondisi barangnya.
              </p>
            </div>

            <div className="flex flex-wrap lg:justify-end gap-2 shrink-0 lg:max-w-xs">
              {EXTRA_CLEAN_ITEMS.map((item) => (
                <span
                  key={item}
                  className="retro-tag-cream px-3 py-1 text-[11px]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Unified Single Section CTA */}
          <div className="mt-5 sm:mt-6 pt-5 border-t border-[#3E0B0D]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-[#6E0F12] font-medium leading-relaxed">
              *Estimasi hari dan harga final akan dikonfirmasi admin saat serah
              terima barang.
            </p>
            <a
              href={DEFAULT_WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group w-full sm:w-auto retro-pill-red p-1.5 pl-5 text-xs shrink-0"
            >
              <span>Order / Konsultasi via WhatsApp</span>
              <span
                aria-hidden="true"
                className="w-9 h-9 rounded-full border border-[#3E0B0D] bg-[#F4ECCB] text-[#D12225] flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
              >
                <RetroArrow className="w-3.5 h-3.5" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
