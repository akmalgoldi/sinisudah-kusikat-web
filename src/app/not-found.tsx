import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { RetroArrow } from "@/components/VintageDecor";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Halaman Tidak Ditemukan (404) | Sinisudah.Kusikat",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="flex-1 bg-vintage-cream-grid flex flex-col items-center justify-center px-6 py-16 text-center"
    >
      <div className="bento-master !bg-[#E8DCB0] p-8 max-w-md w-full">
        <span className="retro-tag-amber px-3.5 py-1 text-xs mb-4">
          404 // Tidak Ditemukan
        </span>
        <h1 className="font-display text-3xl text-[#D12225] mb-3 tracking-tight retro-heading-red">
          Halaman Tidak Ditemukan.
        </h1>
        <p className="text-sm sm:text-base text-[#6E0F12] mb-6 leading-relaxed">
          Sepatu atau halaman yang Anda cari mungkin sudah berpindah rak atau
          sedang dicuci bersih.
        </p>
        <Link
          href="/"
          className={cn(
            buttonVariants({ variant: "brand", size: "lg" }),
            "w-full justify-between px-5"
          )}
        >
          <span>Kembali ke Beranda</span>
          <span
            className="w-7 h-7 rounded-full bg-[#F4ECCB] text-[#D12225] flex items-center justify-center text-xs font-bold"
            aria-hidden="true"
          >
            <RetroArrow className="w-3 h-3" />
          </span>
        </Link>
      </div>
    </main>
  );
}
