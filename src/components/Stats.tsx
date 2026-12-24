import React from "react";
import Link from "next/link";
import { GroovySunburst, RetroArrow } from "@/components/VintageDecor";

const ORDER_STEPS = [
  {
    step: "01",
    tag: "PAKET & TARIF",
    title: "Pilih Paket Cuci",
    description:
      "Cek daftar paket Fast Clean, Deep Clean, Unyellowing, sampai cuci tas dan topi di halaman tarif.",
    actionLabel: "Lihat Paket & Harga",
    href: "/layanan",
  },
  {
    step: "02",
    tag: "GRATIS 1–3 KM",
    tagAmber: true,
    title: "Antar atau Minta Jemput",
    description:
      "Bisa antar langsung ke workshop (17.00–22.00 WITA) atau dijemput kurir ke rumah.",
    actionLabel: "Cek Zona Jemput & Maps",
    href: "/lokasi",
  },
  {
    step: "03",
    tag: "BUKTI ASLI",
    title: "Cek Hasil & Testimoni",
    description:
      "Lihat foto hasil before–after pengerjaan manual dan dokumentasi serah terima pelanggan.",
    actionLabel: "Lihat Galeri & Testimoni",
    href: "/galeri",
  },
];

export function Stats() {
  return (
    <section
      aria-label="Cara Order di Sinisudah.Kusikat"
      className="relative bg-vintage-cream-grid border-b border-[#3E0B0D]/40 py-8 sm:py-10 px-4 sm:px-6 lg:px-10 w-full overflow-hidden"
    >
      <GroovySunburst variant="cream" className="opacity-70" />
      <div className="max-w-[1400px] mx-auto relative z-10">
        <div className="bento-master !p-4 sm:!p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 mb-4 border-b border-[#3E0B0D]/20">
            <span className="font-retro text-xs sm:text-[13px] font-bold uppercase tracking-[0.05em] text-[#D12225]">
              Cara Order Simpel (3 Langkah)
            </span>
            <span className="retro-tag-cream px-2.5 py-0.5 text-[10px]">
              Nggak Pakai Ribet
            </span>
          </div>

          <div className="cascade-group grid grid-cols-1 md:grid-cols-3 gap-4">
            {ORDER_STEPS.map((item) => (
              <div
                key={item.step}
                className="cascade-item bento-module !p-4 sm:!p-5 flex flex-col justify-between gap-3 hover:bg-[#F4ECCB]/85 hover:-translate-y-0.5 hover:shadow-retro-sm transition-all duration-200"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span
                      className={`w-8 h-8 rounded-full border-[1.5px] border-[#3E0B0D] flex items-center justify-center text-xs font-bold shadow-retro-xs ${
                        item.tagAmber
                          ? "bg-[#EB9326] text-[#3E0B0D]"
                          : "bg-[#D12225] text-[#F4ECCB]"
                      }`}
                    >
                      {item.step}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 text-[10px] ${
                        item.tagAmber ? "retro-tag-amber" : "retro-tag-cream"
                      }`}
                    >
                      {item.tag}
                    </span>
                  </div>
                  <h2 className="font-retro text-[15px] sm:text-base font-extrabold text-[#3E0B0D] tracking-tight">
                    {item.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#6E0F12] mt-1 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-1 border-t border-[#3E0B0D]/15">
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D12225] hover:text-[#3E0B0D] transition-colors py-2 min-h-[36px] w-fit"
                  >
                    <span>{item.actionLabel}</span>
                    <RetroArrow className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
