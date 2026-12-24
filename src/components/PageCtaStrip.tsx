import React from "react";
import { DEFAULT_WA_URL, WORKSHOP_CONTACT } from "@/lib/workshop";
import { GroovySunburst, RetroArrow } from "@/components/VintageDecor";

interface PageCtaStripProps {
  title: string;
  description: string;
}

export function PageCtaStrip({ title, description }: PageCtaStripProps) {
  const waUrl = DEFAULT_WA_URL;

  return (
    <section className="relative bg-vintage-soft-dots border-t border-[#3E0B0D]/30 pt-14 pb-10 sm:pt-16 sm:pb-12 px-4 sm:px-6 lg:px-10 w-full overflow-x-clip">
      <div className="max-w-[1400px] mx-auto relative">
        {/* Retro Brick Phone Breaking Out of Top-Right Corner (Mobile-First Focal Cutout) */}
        <img
          src="/assets/images/art-retro-phone.webp"
          alt="Ilustrasi retro telepon genggam Chat WA Sinisudah.Kusikat"
          width={297}
          height={520}
          loading="lazy"
          decoding="async"
          className="pointer-events-none select-none absolute -top-10 right-2 sm:-top-11 sm:right-6 md:-top-10 md:right-8 lg:-top-12 lg:right-12 h-[126px] sm:h-[154px] md:h-[214px] lg:h-[246px] w-auto object-contain rotate-[12deg] z-20"
          style={{
            filter: "drop-shadow(5px 6px 0px #3E0B0D)",
          }}
        />

        <div className="relative rounded-[20px] border-[1.5px] border-[#3E0B0D] bg-vintage-crimson-paper text-[#F4ECCB] shadow-retro-lg overflow-hidden p-5 sm:p-8 lg:px-11 lg:py-9">
          <GroovySunburst variant="red" className="opacity-45" />

          <div className="relative z-10 max-w-xl md:max-w-[66%] lg:max-w-2xl">
            <div className="retro-tag-amber px-3 py-0.5 text-[10px] mb-3.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D12225]" />
              <span>Konsultasi &bull; WA Resmi</span>
            </div>

            <h2 className="font-display text-[1.95rem] sm:text-4xl lg:text-[2.75rem] text-[#F4ECCB] tracking-tight leading-[1.03] retro-heading-cream pr-[86px] sm:pr-[104px] md:pr-0">
              {title}
            </h2>
            <p className="text-sm sm:text-base text-[#F4ECCB]/90 mt-2.5 leading-relaxed font-medium pr-[68px] sm:pr-[88px] md:pr-0">
              {description}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2.5">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group retro-pill-ivory p-1.5 pl-5 text-xs shrink-0"
              >
                <span>Tanya Admin di WhatsApp</span>
                <span
                  aria-hidden="true"
                  className="w-8 h-8 rounded-full border border-[#3E0B0D] bg-[#D12225] text-[#F4ECCB] flex items-center justify-center transition-transform group-hover:translate-x-0.5"
                >
                  <RetroArrow className="w-3.5 h-3.5" />
                </span>
              </a>

              <div className="font-mono text-[10px] sm:text-[11px] leading-snug text-[#F4ECCB]/85 uppercase tracking-[0.04em]">
                <span className="font-bold text-[#EB9326] block">
                  {WORKSHOP_CONTACT.waNumberDisplay}
                </span>
                <span>Sel&ndash;Min &bull; 17.00&ndash;22.00 WITA</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
