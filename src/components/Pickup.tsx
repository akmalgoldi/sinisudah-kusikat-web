import React from "react";
import { PICKUP_WA_URL } from "@/lib/workshop";
import { GroovySunburst, RetroArrow } from "@/components/VintageDecor";

export function Pickup({ headingAs = "h2" }: { headingAs?: "h1" | "h2" }) {
  const HeadingTag = headingAs;
  const waUrl = PICKUP_WA_URL;

  return (
    <section
      id="antar-jemput"
      className="relative bg-vintage-red-halftone text-[#F4ECCB] pt-10 pb-16 md:pt-14 md:pb-20 px-4 sm:px-6 lg:px-10 w-full overflow-hidden"
    >
      <GroovySunburst variant="red" />
      <div className="max-w-[1400px] mx-auto relative z-10">
        {/* Section Header */}
        <div className="reveal-header text-center max-w-2xl mx-auto mb-9 sm:mb-11">
          <div className="retro-tag-amber px-3.5 py-1 text-[11px] mb-3.5">
            <span className="w-2 h-2 rounded-full bg-[#D12225]" />
            <span>01 // Antar-Jemput Balikpapan</span>
          </div>
          <HeadingTag className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] text-[#F4ECCB] tracking-tight leading-[1.02] retro-heading-cream">
            Bisa Antar-Jemput ke Rumah.
          </HeadingTag>
          <p className="text-sm sm:text-base text-[#F4ECCB]/95 mt-3 leading-relaxed font-medium">
            Kalau lagi sibuk atau malas keluar, sepatu maupun tas bisa dijemput
            lalu diantar kembali setelah beres dicuci.
          </p>
        </div>

        {/* Bento Container */}
        <div className="reveal bento-master">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#3E0B0D]/25 pb-5 mb-6">
            <div>
              <span className="font-retro text-[11px] font-bold uppercase tracking-[0.06em] text-[#D12225]">
                Area Balikpapan
              </span>
              <h3 className="font-retro text-xl sm:text-2xl font-extrabold text-[#3E0B0D] tracking-tight mt-0.5">
                Alur &amp; Pembagian Zona Jemput
              </h3>
            </div>

            <div className="retro-tag-cream px-4 py-1.5 text-xs shrink-0 self-start sm:self-auto">
              <span className="w-2.5 h-2.5 rounded-full bg-[#EB9326] border border-[#3E0B0D] animate-pulse" />
              <span>Jemput Saat Jam Buka</span>
            </div>
          </div>

          {/* 3-Step Route Strip */}
          <div className="bento-module mb-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="cascade-item flex items-start gap-3.5">
                <span className="w-9 h-9 rounded-full border-[1.5px] border-[#3E0B0D] bg-[#D12225] text-[#F4ECCB] shadow-retro-xs flex items-center justify-center shrink-0 text-xs font-bold">
                  01
                </span>
                <div>
                  <strong className="text-sm sm:text-base font-bold text-[#D12225] block">
                    Kirim Foto &amp; Shareloc
                  </strong>
                  <p className="text-xs sm:text-sm text-[#6E0F12] leading-relaxed mt-0.5">
                    Chat ke WhatsApp admin dan kirim titik lokasi penjemputan.
                  </p>
                </div>
              </div>

              <div className="cascade-item flex items-start gap-3.5">
                <span className="w-9 h-9 rounded-full border-[1.5px] border-[#3E0B0D] bg-[#EB9326] text-[#3E0B0D] shadow-retro-xs flex items-center justify-center shrink-0 text-xs font-bold">
                  02
                </span>
                <div>
                  <strong className="text-sm sm:text-base font-bold text-[#D12225] block">
                    Kurir Jemput Barang
                  </strong>
                  <p className="text-xs sm:text-sm text-[#6E0F12] leading-relaxed mt-0.5">
                    Kurir datang menjemput sesuai jam yang disepakati bersama.
                  </p>
                </div>
              </div>

              <div className="cascade-item flex items-start gap-3.5">
                <span className="w-9 h-9 rounded-full border-[1.5px] border-[#3E0B0D] bg-[#D12225] text-[#F4ECCB] shadow-retro-xs flex items-center justify-center shrink-0 text-xs font-bold">
                  03
                </span>
                <div>
                  <strong className="text-sm sm:text-base font-bold text-[#D12225] block">
                    Diantar Sudah Bersih
                  </strong>
                  <p className="text-xs sm:text-sm text-[#6E0F12] leading-relaxed mt-0.5">
                    Setelah selesai disikat manual dan kering rapi, kami antar balik.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Zone Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Zone 1 */}
            <div className="cascade-item rounded-[14px] border-[1.5px] border-[#3E0B0D] bg-[#6E0F12] text-[#F4ECCB] p-5 sm:p-6 flex flex-col justify-between shadow-retro hover:-translate-y-0.5 transition-transform duration-200">
              <div>
                <div className="flex items-center justify-between gap-2 pb-3 mb-3.5 border-b border-[#F4ECCB]/25">
                  <span className="text-xs font-bold uppercase tracking-[0.06em] text-[#F4ECCB]">
                    Zona 1 &bull; 1–3 KM
                  </span>
                  <span className="retro-tag-amber stamp-hover px-2.5 py-0.5 text-[10px]">
                    Area Workshop
                  </span>
                </div>
                <span className="retro-tag-amber stamp-hover px-3.5 py-1 text-xs mb-4">
                  Gratis Ongkir
                </span>
                <p className="text-sm text-[#F4ECCB]/95 leading-relaxed mb-4">
                  Graha Indah, Kariangau Bawah, Batu Ampar Km 4–5, dan sekitar
                  workshop.
                </p>
              </div>
              <div className="rounded-[10px] border border-[#F4ECCB]/25 bg-[#3E0B0D]/45 p-3 text-xs font-semibold text-[#F4ECCB]">
                Gratis antar-jemput tanpa minimum order
              </div>
            </div>

            {/* Zone 2 */}
            <div className="cascade-item bento-module flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 pb-3 mb-3.5 border-b border-[#3E0B0D]/20">
                  <span className="text-xs font-bold uppercase tracking-[0.06em] text-[#D12225]">
                    Zona 2 &bull; Tengah &amp; Utara
                  </span>
                </div>
                <span className="retro-tag-cream px-3.5 py-1 text-xs mb-4">
                  Sesuai Jarak Maps
                </span>
                <p className="text-sm text-[#6E0F12] leading-relaxed mb-4">
                  MT Haryono, Balikpapan Baru, Ring Road, Wika, Kampung Baru, dan
                  Karang Rejo. Ongkos mengikuti jarak Google Maps.
                </p>
              </div>
              <div className="rounded-[10px] border border-[#3E0B0D]/25 bg-[#DBCC95] p-3 text-xs font-semibold text-[#3E0B0D]">
                Tarif mengikuti jarak tempuh sebenarnya
              </div>
            </div>

            {/* Zone 3 */}
            <div className="cascade-item bento-module flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 pb-3 mb-3.5 border-b border-[#3E0B0D]/20">
                  <span className="text-xs font-bold uppercase tracking-[0.06em] text-[#D12225]">
                    Zona 3 &bull; Selatan &amp; Timur
                  </span>
                </div>
                <span className="inline-flex items-center rounded-full border-[1.5px] border-[#3E0B0D] bg-[#6E0F12] text-[#F4ECCB] px-3.5 py-1 text-xs font-bold uppercase tracking-wider shadow-retro-xs mb-4">
                  Konfirmasi via WA
                </span>
                <p className="text-sm text-[#6E0F12] leading-relaxed mb-4">
                  Klandasan, Sudirman, Sepinggan, Batakan, Manggar, dan area lain.
                  Ongkir disepakati dulu di chat sebelum kurir jalan.
                </p>
              </div>
              <div className="rounded-[10px] border border-[#3E0B0D]/25 bg-[#DBCC95] p-3 text-xs font-semibold text-[#3E0B0D]">
                Tarif dan jadwal dicek bareng admin via WA
              </div>
            </div>
          </div>

          <div className="mt-7 pt-6 border-t border-[#3E0B0D]/25 flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left">
            <p className="text-sm text-[#6E0F12] max-w-xl leading-relaxed font-medium">
              Area kamu belum tertulis di atas? Kirim shareloc lewat WhatsApp saja,
              nanti admin cek rutenya.
            </p>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pesan Layanan Antar-Jemput via WhatsApp"
              className="group w-full sm:w-auto retro-pill-red p-1.5 pl-5 text-xs shrink-0"
            >
              <span>Pesan Antar-Jemput via WA</span>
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
