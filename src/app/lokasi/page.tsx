import type { Metadata } from "next";
import { Pickup } from "@/components/Pickup";
import { Location } from "@/components/Location";
import { Faq } from "@/components/Faq";
import { PageCtaStrip } from "@/components/PageCtaStrip";
import { RetroTicketEdge } from "@/components/RetroTicketEdge";

export const metadata: Metadata = {
  title: "Antar-Jemput, Jadwal, FAQ & Lokasi | Sinisudah.Kusikat Balikpapan",
  description:
    "Informasi gratis antar-jemput 1–3 km Balikpapan, tabel radius zona ongkir, jam operasional Selasa–Minggu 17.00–22.00 WITA, FAQ lengkap, dan Google Maps.",
  alternates: {
    canonical: "/lokasi",
  },
};

export default function LokasiPage() {
  return (
    <main id="main-content" className="flex-1 w-full">
      <RetroTicketEdge />
      <Pickup headingAs="h1" />
      <RetroTicketEdge />
      <Location />
      <Faq />
      <PageCtaStrip
        title="Siap Jemput atau Antar ke Workshop?"
        description="Chat WhatsApp admin dan kirim shareloc biar kami jadwalkan kurirnya."
      />
    </main>
  );
}
