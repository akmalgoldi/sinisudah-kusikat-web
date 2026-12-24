import React from "react";
import { WORKSHOP_CONTACT } from "@/lib/workshop";
import { CopyPill } from "@/components/CopyPill";
import { GroovySunburst, RetroArrow } from "@/components/VintageDecor";

export function Location() {
  const mapsUrl = WORKSHOP_CONTACT.mapsUrl;

  return (
    <section
      id="lokasi"
      className="relative bg-vintage-soft-dots py-16 md:py-20 px-4 sm:px-6 lg:px-10 w-full overflow-hidden"
    >
      <GroovySunburst variant="cream" className="opacity-60" />
      <div className="max-w-[1400px] mx-auto relative z-10">
        {/* Section Header */}
        <div className="reveal-header text-center max-w-2xl mx-auto mb-9 sm:mb-11">
          <div className="retro-tag-amber px-3.5 py-1 text-[11px] mb-3.5">
            <span className="w-2 h-2 rounded-full bg-[#D12225]" />
            <span>02 // Lokasi Workshop</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] text-[#D12225] tracking-tight leading-[1.02] retro-heading-red">
            Lokasi &amp; Jam Buka.
          </h2>
          <p className="text-sm sm:text-base text-[#6E0F12] mt-3 leading-relaxed font-medium">
            Antar langsung sepatu, tas, atau topimu selama workshop buka sore
            hingga malam.
          </p>
        </div>

        {/* Footer-Style Aged Cream Master Bento Shell */}
        <div className="bento-master">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
            {/* Jadwal Card */}
            <div className="reveal reveal-left bento-module flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-[#3E0B0D]/20">
                  <span className="font-retro text-xs font-bold uppercase tracking-[0.05em] text-[#D12225]">
                    Jam Operasional
                  </span>
                  <span className="retro-tag-amber px-2.5 py-0.5 text-[10px]">
                    WITA
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl text-[#D12225] tracking-tight mb-5">
                  Jadwal Buka Workshop.
                </h3>

                <div className="flex flex-col gap-3 mb-6">
                  <div className="cascade-item flex justify-between items-center p-4 bg-[#DBCC95] border-[1.5px] border-[#3E0B0D]/70 rounded-[12px] text-sm sm:text-base shadow-retro-xs">
                    <span className="font-bold text-[#D12225]">
                      Selasa &ndash; Minggu
                    </span>
                    <span className="font-bold text-[#3E0B0D] tabular-nums">
                      17.00 &ndash; 22.00 WITA
                    </span>
                  </div>

                  <div className="cascade-item flex justify-between items-center p-4 bg-[#D12225] text-[#F4ECCB] border-[1.5px] border-[#3E0B0D] rounded-[12px] text-sm sm:text-base font-bold shadow-retro-xs">
                    <span>Senin</span>
                    <span className="retro-tag-amber px-3 py-0.5 text-xs">
                      Libur / Tutup
                    </span>
                  </div>
                </div>
              </div>

              <div className="cascade-item flex items-center gap-3 pt-4 border-t border-[#3E0B0D]/20 text-xs sm:text-sm text-[#6E0F12]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#EB9326] border border-[#3E0B0D] shrink-0" />
                <span>
                  Drop-off sepatu, tas &amp; topi langsung diterima saat jam buka
                  berlangsung.
                </span>
              </div>
            </div>

            {/* Map Card */}
            <div className="reveal reveal-right bento-module flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[#3E0B0D]/20">
                  <span className="text-xs font-bold uppercase tracking-[0.06em] text-[#D12225]">
                    Peta Navigasi
                  </span>
                  <span className="retro-tag-cream px-2.5 py-0.5 text-[10px]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D12225]" />
                    <span>Balikpapan, Kaltim</span>
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl text-[#D12225] tracking-tight mb-4">
                  Titik Google Maps.
                </h3>

                <div className="w-full aspect-[16/9] min-h-[195px] rounded-[12px] overflow-hidden border-[1.5px] border-[#3E0B0D]/75 bg-[#DBCC95] mb-4">
                  <iframe
                    src="https://maps.google.com/maps?q=-1.200306,116.850389&hl=id&z=15&output=embed"
                    className="w-full h-full border-0"
                    loading="lazy"
                    title="Peta Lokasi Workshop Sinisudah.Kusikat Balikpapan"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <p className="text-sm font-bold text-[#3E0B0D]">
                    {WORKSHOP_CONTACT.address}
                  </p>
                  <CopyPill
                    value={WORKSHOP_CONTACT.address}
                    label="Salin Alamat"
                    variant="amber"
                  />
                </div>
                <p className="text-sm text-[#6E0F12] mb-5 leading-relaxed">
                  Klik tombol di bawah untuk langsung membuka arah ke workshop di
                  Google Maps.
                </p>
              </div>

              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="btn-google-maps"
                className="group w-full retro-pill-red p-1.5 pl-5 text-xs"
              >
                <span>Buka Arah di Google Maps</span>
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
      </div>
    </section>
  );
}
