"use client";

import React, { useState } from "react";
import { Maximize2 } from "lucide-react";
import { WORKSHOP_CONTACT } from "@/lib/workshop";
import { RetroLightbox } from "@/components/RetroLightbox";
import { GroovySunburst, RetroArrow } from "@/components/VintageDecor";

interface StoryTestimonial {
  id: string;
  image: string;
  alt: string;
  date: string;
  tag: string;
  featuredTag?: boolean;
  caption: string;
}

const TESTIMONIALS: StoryTestimonial[] = [
  {
    id: "testi-1",
    image: "/assets/images/testi-1.jpg",
    alt: "Pelanggan Sinisudah.Kusikat menerima 2 pasang sepatu bersih",
    date: "18 Februari",
    tag: "SERAH TERIMA",
    caption: "2 pasang selesai disikat",
  },
  {
    id: "testi-2",
    image: "/assets/images/testi-2.jpg",
    alt: "Dokumentasi bagasi penuh sepatu bersih siap diantar",
    date: "18 Mei",
    tag: "PENGANTARAN",
    featuredTag: true,
    caption: "Antar banyak pasang sekaligus",
  },
  {
    id: "testi-3",
    image: "/assets/images/testi-3.jpg",
    alt: "Pelanggan memegang sepatu bersih dalam kemasan laundry Sinisudah.Kusikat",
    date: "21 Februari",
    tag: "SERAH TERIMA",
    caption: "Packing rapi siap pakai",
  },
  {
    id: "testi-4",
    image: "/assets/images/testi-4.jpg",
    alt: "Dokumentasi serah terima sepatu Adidas dan sneakers selesai cuci",
    date: "20 Februari",
    tag: "SIAP PAKAI",
    featuredTag: true,
    caption: "Sepatu beres dan wangi",
  },
];

interface TestimonialsProps {
  tone?: "cream" | "red";
  sectionCode?: string;
}

export function Testimonials({
  tone = "cream",
  sectionCode = "03",
}: TestimonialsProps) {
  const isRed = tone === "red";
  const [zoomStory, setZoomStory] = useState<StoryTestimonial | null>(null);

  return (
    <section
      id="testimoni"
      className={`relative py-16 md:py-20 px-4 sm:px-6 lg:px-10 w-full overflow-hidden ${
        isRed
          ? "bg-vintage-red-halftone text-[#F4ECCB] border-b border-[#3E0B0D]"
          : "bg-vintage-cream-grid text-[#6E0F12] border-b border-[#3E0B0D]/40"
      }`}
    >
      <GroovySunburst variant={isRed ? "red" : "cream"} className="opacity-85" />
      <div className="max-w-[1400px] mx-auto relative z-10">
        {/* Section Header */}
        <div className="reveal-header text-center max-w-2xl mx-auto mb-8 md:mb-10">
          <div className="retro-tag-amber stamp-hover px-3.5 py-1 text-[11px] mb-3.5">
            <span className="w-2 h-2 rounded-full bg-[#D12225]" />
            <span>{sectionCode} // Dokumentasi Pelanggan</span>
          </div>

          <h2
            className={`font-display text-4xl sm:text-5xl lg:text-[3.5rem] tracking-tight leading-[1.02] ${
              isRed
                ? "text-[#F4ECCB] retro-heading-cream"
                : "text-[#D12225] retro-heading-red"
            }`}
          >
            Beres Disikat, Siap Pakai.
          </h2>

          <p
            className={`text-sm sm:text-base max-w-xl mx-auto mt-3 leading-relaxed font-medium ${
              isRed ? "text-[#F4ECCB]/95" : "text-[#6E0F12]"
            }`}
          >
            Dokumentasi asli serah terima dan pengantaran sepatu pelanggan
            setelah beres kami cuci. Ketuk foto untuk memperbesar.
          </p>
        </div>

        {/* Footer-Style Container Frame */}
        <div
          className={`bento-master !p-4 sm:!p-6 ${isRed ? "" : "!bg-[#E8DCB0]"}`}
        >
          <div className="reveal">
            <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 overflow-x-auto overflow-y-hidden md:overflow-visible snap-x snap-mandatory gap-4 sm:gap-5 pt-2 pb-4 px-1 -mx-1 md:p-0 md:m-0 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden items-stretch">
              {TESTIMONIALS.map((item) => (
                <article
                  key={item.id}
                  className="group card-sticker w-[262px] sm:w-[272px] md:w-auto shrink-0 snap-center bg-[#DBCC95] border-[1.5px] border-[#3E0B0D] rounded-[14px] p-3 shadow-retro-sm hover:bg-[#F4ECCB] hover:shadow-retro md:hover:-translate-y-1 transition-[background-color,box-shadow,transform] duration-200 flex flex-col justify-between select-none"
                >
                  <div className="flex items-center gap-2.5 pb-2.5 border-b border-[#3E0B0D]/20">
                    <img
                      src="/assets/images/logo-sm.png"
                      alt="Logo Sinisudah.Kusikat"
                      className="w-7 h-7 rounded-full border border-[#3E0B0D] object-contain bg-[#F4ECCB] shrink-0"
                      width={28}
                      height={28}
                    />
                    <div className="flex flex-col text-left min-w-0">
                      <span className="text-xs font-bold text-[#D12225] tracking-tight leading-none truncate">
                        sinisudah.kusikat
                      </span>
                      <span className="text-[10px] text-[#6E0F12]/85 font-semibold leading-tight mt-0.5">
                        Story &bull; {item.date}
                      </span>
                    </div>
                  </div>

                  {/* Separate Zoom Button (no invalid nested interactive inside <a>) */}
                  <button
                    type="button"
                    onClick={() => setZoomStory(item)}
                    aria-label={`Perbesar dokumentasi ${item.caption}`}
                    className="relative w-full aspect-[4/5] rounded-[10px] overflow-hidden border-[1.5px] border-[#3E0B0D]/70 bg-[#E8DCB0] mt-2.5 block cursor-zoom-in transition-transform duration-150 ease-out active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#3E0B0D]"
                  >
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="w-full h-full object-cover object-center pointer-events-none transform group-hover:scale-[1.04] transition-transform duration-300 ease-out"
                      decoding="async"
                      width={472}
                      height={590}
                    />

                    <span
                      className={`absolute top-2.5 right-2.5 inline-flex items-center rounded-full border-[1.5px] border-[#3E0B0D] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider shadow-retro-xs ${
                        item.featuredTag
                          ? "bg-[#6E0F12] text-[#F4ECCB]"
                          : "bg-[#EB9326] text-[#3E0B0D]"
                      }`}
                    >
                      {item.tag}
                    </span>

                    <span
                      aria-hidden="true"
                      className="w-7 h-7 rounded-full border-[1.5px] border-[#3E0B0D] bg-[#F4ECCB]/95 text-[#3E0B0D] flex items-center justify-center absolute bottom-2 right-2 shadow-retro-xs opacity-90 group-hover:opacity-100 group-hover:bg-[#EB9326] transition-colors"
                    >
                      <Maximize2 className="w-3.5 h-3.5" strokeWidth={2.3} />
                    </span>
                  </button>

                  <div className="pt-2.5 mt-2.5 border-t border-[#3E0B0D]/20 flex items-center justify-between gap-2 text-xs">
                    <span className="text-[#3E0B0D] font-semibold truncate">
                      {item.caption}
                    </span>
                    <a
                      href={WORKSHOP_CONTACT.igUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Lihat dokumentasi ${item.caption} di Instagram ${WORKSHOP_CONTACT.igHandle}`}
                      className="rounded-full border border-[#3E0B0D] bg-[#F4ECCB] hover:bg-[#EB9326] px-3 py-1.5 min-h-[36px] inline-flex items-center gap-1 text-[#D12225] hover:text-[#3E0B0D] font-bold text-[10px] shrink-0 transition-colors"
                    >
                      <span>IG</span>
                      <RetroArrow className="w-2.5 h-2.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Instagram Archive Pill CTA */}
        <div className="mt-9 text-center">
          <a
            href={WORKSHOP_CONTACT.igUrl}
            target="_blank"
            rel="noopener noreferrer"
            title={`Buka Instagram resmi ${WORKSHOP_CONTACT.igHandle}`}
            className={`group p-1.5 pl-6 text-xs sm:text-sm ${
              isRed ? "retro-pill-ivory" : "retro-pill-red"
            }`}
          >
            <span>Dokumentasi Lainnya di @sinisudah.kusikat</span>
            <span
              aria-hidden="true"
              className={`w-8 h-8 rounded-full border border-[#3E0B0D] flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 ${
                isRed
                  ? "bg-[#D12225] text-[#F4ECCB]"
                  : "bg-[#F4ECCB] text-[#D12225]"
              }`}
            >
              <RetroArrow className="w-3.5 h-3.5" />
            </span>
          </a>
        </div>
      </div>

      {/* Retro Story Zoom Lightbox */}
      <RetroLightbox
        isOpen={Boolean(zoomStory)}
        onClose={() => setZoomStory(null)}
        title={zoomStory ? `${zoomStory.caption} • ${zoomStory.date}` : ""}
        badge={zoomStory?.tag}
      >
        {zoomStory ? (
          <div className="flex flex-col items-center gap-4">
            <div className="w-full max-w-sm aspect-[4/5] rounded-[14px] overflow-hidden border-[1.5px] border-[#3E0B0D] bg-[#DBCC95] shadow-retro-sm">
              <img
                src={zoomStory.image}
                alt={zoomStory.alt}
                className="w-full h-full object-cover object-center"
                width={472}
                height={590}
              />
            </div>
            <a
              href={WORKSHOP_CONTACT.igUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="retro-pill-red px-5 py-2 text-xs"
            >
              <span>Lihat di Instagram {WORKSHOP_CONTACT.igHandle}</span>
              <RetroArrow className="w-3 h-3" />
            </a>
          </div>
        ) : null}
      </RetroLightbox>
    </section>
  );
}
