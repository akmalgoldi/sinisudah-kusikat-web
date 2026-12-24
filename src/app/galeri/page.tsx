import type { Metadata } from "next";
import { Gallery } from "@/components/Gallery";
import { Testimonials } from "@/components/Testimonials";
import { PageCtaStrip } from "@/components/PageCtaStrip";
import { RetroTicketEdge } from "@/components/RetroTicketEdge";

export const metadata: Metadata = {
  title: "Galeri Sebelum–Sesudah & Dokumentasi | Sinisudah.Kusikat Balikpapan",
  description:
    "Lihat koleksi foto Before–After cuci manual sepatu, tas, dan topi beserta dokumentasi serah terima pelanggan Sinisudah.Kusikat Balikpapan.",
  alternates: {
    canonical: "/galeri",
  },
};

export default function GaleriPage() {
  return (
    <main id="main-content" className="flex-1 w-full">
      <RetroTicketEdge />
      <Gallery headingAs="h1" />
      <RetroTicketEdge />
      <Testimonials sectionCode="02" />
      <PageCtaStrip
        title="Sudah Cek Hasilnya?"
        description="Kirim foto sepatumu lewat WhatsApp sekarang, biar admin cek paket dan jadwal jemputnya."
      />
    </main>
  );
}
