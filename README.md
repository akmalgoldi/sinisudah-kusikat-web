# Sinisudah.Kusikat

Website profil dan layanan multi-halaman untuk **Sinisudah.Kusikat**, workshop cuci dan perawatan sepatu, tas, serta topi manual di Balikpapan, Kalimantan Timur.

**Live:** [sinisudah-kusikat-web.vercel.app](https://sinisudah-kusikat-web.vercel.app)

---

## Ringkasan

Sinisudah.Kusikat dibangun sebagai etalase digital yang fokus pada kecepatan akses mobile dan konversi WhatsApp: menampilkan tarif transparan, bukti hasil *before–after*, dokumentasi serah terima asli, zona antar-jemput, FAQ, dan lokasi workshop.

- **Multi-page terstruktur** — `/`, `/layanan`, `/galeri`, `/lokasi`, ditambah halaman `404` kustom.
- **Mobile-first** — diuji lintas viewport 360px hingga 1440px tanpa *horizontal overflow*.
- **Konversi cepat** — CTA terarah ke WhatsApp (`0853-4808-5177`) dengan pesan konteks yang rapi.
- **Ringan & statis** — seluruh halaman di-*prerender* secara statis (First Load JS `/` sekitar `114 kB`).

---

## Halaman & Fitur

| Rute | Isi Utama |
| :--- | :--- |
| **`/`** | Hero retro dengan maskot interaktif (gelembung sabun yang dapat diketuk), ringkasan alur order 3 langkah, CTA WhatsApp, dan footer info workshop. |
| **`/layanan`** | Slider paket cuci sepatu (`Fast Clean`, `Deep Clean`, `Unyellowing & Repaint`) serta informasi cuci tas & topi manual. |
| **`/galeri`** | Filter kategori (`Semua`, `Sepatu`, `Tas & Topi`) untuk 8 pasang perbandingan *before–after* interaktif, *lightbox* zoom, dan 4 kartu dokumentasi serah terima pelanggan. |
| **`/lokasi`** | Pembagian 3 zona antar-jemput Balikpapan, jadwal operasional WITA, *embed* Google Maps (`Jl. Lestari No. 24, Balikpapan`), tombol salin cepat, dan FAQ accordion. |

**Fitur lintas halaman:**

- Header *sticky* dengan indikator status buka/tutup real-time WITA dan menu mobile layar penuh beranimasi *stagger* dengan *scroll lock*.
- Transisi antar halaman ringan (`NavigationTransition`) dengan hormat penuh terhadap `prefers-reduced-motion`.
- SEO metadata per rute, `canonical` URL, `openGraph`/`twitter` card (`og-poster.jpg`), JSON-LD `LocalBusiness`, `robots.txt`, dan `sitemap.xml`.
- Security headers HTTP di `next.config.mjs`.

---

## Tech Stack

| Lapisan | Teknologi |
| :--- | :--- |
| Framework | Next.js 15 (App Router, static prerendered) |
| UI Library | React 19 |
| Bahasa | TypeScript 5.7 |
| Styling | Tailwind CSS 3.4, `class-variance-authority`, `tailwind-merge` |
| Tipografi | `Caprasimo`, `Fraunces`, `DM Sans` via `next/font/google` |
| Ikon | `lucide-react` & komponen ikon retro SVG (`VintageDecor.tsx`) |
| Hosting | Vercel |

---

## Sistem Desain (V2 Vintage Retro)

Menggunakan nuansa cetak retro tahun 1970-an dengan tekstur kertas katun asli (`public/assets/images/tex-paper-*.webp`) dan bayangan offset tegas `#3E0B0D`.

| Token | Nilai | Penggunaan |
| :--- | :--- | :--- |
| `canvas-cream` | `#DBCC95` | Latar kertas krem utama & container bento |
| `canvas-soft` | `#E8DCB0` | Modul kartu bagian dalam & wordmark footer |
| `canvas-paper` | `#F4ECCB` | Teks terang di atas merah & tombol krem |
| `brand-red` | `#D12225` | Aksen utama, heading merah, dan latar merah bergaris |
| `brand-red-dark` | `#6E0F12` | Header, kartu *featured*, dan aksen kontras tinggi |
| `brand-red-deep` | `#3E0B0D` | Border, outline teks, dan bayangan offset |
| `brand-marigold` | `#EB9326` | Sorotan aktif, tag kategori, dan status buka |

---

## Memulai

```bash
git clone https://github.com/akmalgoldi/sinisudah-kusikat-web.git
cd sinisudah-kusikat-web
npm install
npm run dev
```

| Script | Fungsi |
| :--- | :--- |
| `npm run dev` | Server pengembangan di `http://localhost:3000` (`distDir: .next-dev`) |
| `npm run build` | Build produksi statis (`distDir: .next`) |
| `npm run start` | Menjalankan hasil build produksi |
| `npx tsc --noEmit` | Pemeriksaan tipe TypeScript |

---

## Struktur Proyek

```text
sinisudah-kusikat-web/
├── public/assets/images/     # Logo, og-poster, tekstur kertas, maskot, galeri, testimoni
├── src/
│   ├── app/
│   │   ├── page.tsx          # Beranda (/)
│   │   ├── layanan/page.tsx  # Paket & Harga (/layanan)
│   │   ├── galeri/page.tsx   # Galeri & Testimoni (/galeri)
│   │   ├── lokasi/page.tsx   # Antar-Jemput, Lokasi & FAQ (/lokasi)
│   │   ├── not-found.tsx     # Halaman 404
│   │   ├── layout.tsx        # Root layout, Google Fonts, SEO & JSON-LD
│   │   ├── globals.css       # Tekstur kertas, utility retro, animasi & reduced-motion
│   │   ├── robots.ts         # robots.txt
│   │   └── sitemap.ts        # sitemap.xml
│   ├── components/           # Header, Hero, Services, ShoePackagesSlider, Gallery,
│   │                         # BeforeAfterSlider, Testimonials, Pickup, Location, Faq,
│   │                         # Footer, CopyPill, PageCtaStrip, RetroLightbox,
│   │                         # RetroTicketEdge, NavigationTransition, StickyCurtain,
│   │                         # Stats, Ticker, VintageDecor, ui/button.tsx
│   └── lib/
│       ├── utils.ts          # Helper className (cn)
│       └── workshop.ts       # Konstanta kontak, alamat, link WA & status WITA
├── AGENTS.md                 # Panduan kerja & fakta resmi workshop
├── next.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

---

## Alur Branch & Rilis

- **`staging`** — Pengembangan & preview Vercel.
- **`main`** — Production live di Vercel (`https://sinisudah-kusikat-web.vercel.app`). Wajib lolos `npx tsc --noEmit` dan `npm run build` sebelum merge ke `main`.

---

## Kontak Resmi

- **WhatsApp:** [0853-4808-5177](https://wa.me/6285348085177)
- **Instagram:** [@sinisudah.kusikat](https://www.instagram.com/sinisudah.kusikat)
- **Alamat:** Jl. Lestari No. 24, Balikpapan (`-1.200306, 116.850389`)
- **Jam Operasional:** Selasa–Minggu, 17.00–22.00 WITA (**Senin Libur**)
