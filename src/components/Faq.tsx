"use client";

import React, { useState } from "react";
import { GroovySunburst } from "@/components/VintageDecor";

const FAQS = [
  {
    q: "Bahan sepatu apa saja yang bisa dicuci di Sinisudah.Kusikat?",
    a: "Hampir semua bahan bisa kami tangani, mulai dari kanvas, mesh, knit, kulit sintetis, kulit asli, suede, sampai nubuck. Sabun dan kelembutan sikatnya disesuaikan supaya bahan tetap terjaga.",
  },
  {
    q: "Apakah aman buat lem sepatu dan sol putih biar tidak kuning?",
    a: "Aman. Kami tidak merendam sepatu di ember, tidak pakai mesin cuci, dan tidak pakai deterjen baju yang keras. Pengeringannya juga di suhu ruang tanpa dijemur terik matahari langsung.",
  },
  {
    q: "Bagaimana cara tanya dulu sebelum order?",
    a: "Tinggal foto saja kondisi sepatu, tas, atau topimu (termasuk bagian yang bernoda) lalu kirim ke WhatsApp kami. Admin bantu cek paket dan estimasi biayanya sebelum barang diambil.",
  },
  {
    q: "Bagaimana aturan antar-jemput di Balikpapan?",
    a: "Untuk area jarak 1–3 km dari workshop, antar-jemput gratis tanpa minimal order. Kalau lokasimu di luar radius 3 km, ongkir dihitung menyesuaikan jarak Google Maps dan disepakati dulu di chat WA.",
  },
  {
    q: "Berapa lama pengerjaan cucinya?",
    a: "Perkiraan waktunya sekitar 1–2 hari untuk Fast Clean dan 2–4 hari untuk Deep Clean. Untuk Unyellowing & Repaint, lama pengerjaan disesuaikan kondisi bahan dan diinfokan langsung admin saat serah terima.",
  },
  {
    q: "Bisa sekalian cuci tas dan topi juga?",
    a: "Bisa! Kami terima cuci manual untuk tas ransel, sling bag, totebag kanvas, maupun berbagai model topi. Tarif dan lamanya dicek admin lewat foto WhatsApp ya.",
  },
];

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section
      id="faq"
      className="relative bg-vintage-cream-grid border-b border-[#3E0B0D]/40 py-16 md:py-20 px-4 sm:px-6 lg:px-8 w-full overflow-hidden"
    >
      <GroovySunburst variant="cream" className="opacity-60" />
      <div className="max-w-[920px] mx-auto relative z-10">
        {/* Section Header */}
        <div className="reveal-header text-center mb-9 sm:mb-11">
          <div className="retro-tag-amber px-3.5 py-1 text-[11px] mb-3.5">
            <span className="w-2 h-2 rounded-full bg-[#D12225]" />
            <span>03 // Tanya Jawab</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] text-[#D12225] tracking-tight leading-[1.02] retro-heading-red">
            Sering Ditanyakan.
          </h2>
          <p className="text-sm sm:text-base text-[#6E0F12] max-w-xl mx-auto mt-3 leading-relaxed font-medium">
            Info singkat soal cuci manual, lama pengerjaan, dan antar-jemput di
            Balikpapan.
          </p>
        </div>

        {/* Bento Shell Around Accordion Stack */}
        <div className="bento-master !bg-[#E8DCB0] !p-4 sm:!p-6">
          <div className="flex flex-col gap-3 reveal">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  className={`cascade-item rounded-[14px] border-[1.5px] border-[#3E0B0D] overflow-hidden transition-all duration-150 ${
                    isOpen
                      ? "bg-[#F4ECCB] shadow-retro-sm"
                      : "bg-[#DBCC95] hover:bg-[#F4ECCB]/70"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggle(idx)}
                    className="w-full px-4 sm:px-5 py-4 sm:py-4.5 flex items-center justify-between gap-4 text-left font-bold text-[#3E0B0D] text-sm sm:text-base cursor-pointer select-none"
                    aria-expanded={isOpen}
                  >
                    <span className="leading-snug flex items-start gap-3">
                      <span
                        className={`text-xs font-bold mt-0.5 tabular-nums shrink-0 ${
                          isOpen ? "text-[#D12225]" : "text-[#6E0F12]"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span className={isOpen ? "text-[#D12225]" : "text-[#3E0B0D]"}>
                        {faq.q}
                      </span>
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full border-[1.5px] border-[#3E0B0D] shadow-retro-xs flex items-center justify-center shrink-0 font-bold text-base transition-all duration-200 ${
                        isOpen
                          ? "rotate-45 bg-[#D12225] text-[#F4ECCB]"
                          : "rotate-0 bg-[#EB9326] text-[#3E0B0D]"
                      }`}
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-4 sm:px-5 pb-4 sm:pb-5 pl-11 sm:pl-12 text-sm text-[#6E0F12] leading-relaxed max-w-[68ch]">
                        {faq.a}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
