import React from "react";
import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { Ticker } from "@/components/Ticker";
import { Stats } from "@/components/Stats";
import { PageCtaStrip } from "@/components/PageCtaStrip";
import { StickyCurtain } from "@/components/StickyCurtain";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <main id="main-content" className="flex-1 w-full">
      <div className="relative z-0">
        <StickyCurtain
          zIndex={1}
          framedTop={false}
          recedeScale
          surfaceBgClass="bg-vintage-cream-grid"
        >
          <Hero />
        </StickyCurtain>

        {/* Single covering curtain over Hero; regular clean page flow below */}
        <div className="relative z-[2] rounded-t-[22px] sm:rounded-t-[30px] border-t-[1.5px] border-[#3E0B0D] bg-[#DBCC95] shadow-[0_-6px_18px_rgba(62,11,13,0.14)] overflow-clip">
          <Ticker />
          <Stats />
          <PageCtaStrip
            title="Mau Cuci Sekarang?"
            description="Kirim foto sepatu, tas, atau topimu lewat WhatsApp — admin bantu cek paket terbaik & jadwal jemput."
          />
        </div>
      </div>
    </main>
  );
}
