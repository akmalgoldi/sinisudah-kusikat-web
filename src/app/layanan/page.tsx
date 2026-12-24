import type { Metadata } from "next";
import { Services } from "@/components/Services";
import { RetroTicketEdge } from "@/components/RetroTicketEdge";

export const metadata: Metadata = {
  title: "Paket & Harga Cuci Sepatu, Tas & Topi | Sinisudah.Kusikat Balikpapan",
  description:
    "Daftar tarif transparan cuci manual sepatu (Fast Clean Rp35.000, Deep Clean Rp45.000–Rp60.000, Unyellowing & Repaint Rp125.000) serta cuci tas dan topi di Balikpapan.",
  alternates: {
    canonical: "/layanan",
  },
};

export default function LayananPage() {
  return (
    <main id="main-content" className="flex-1 w-full">
      <RetroTicketEdge />
      <Services headingAs="h1" />
    </main>
  );
}
