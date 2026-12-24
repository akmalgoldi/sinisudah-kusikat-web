# Sinisudah.Kusikat Web — Workspace Agent & V2 Redesign Guide

Panduan kerja lokal untuk seluruh agen AI yang beroperasi di repositori `sinisudah-kusikat-web`.

## 1. Profil & Kebenaran Produk (Jangan Diubah/Dikarang)

- **Brand:** Sinisudah.Kusikat — Workshop cuci & perawatan sepatu manual (*handwash*) di Balikpapan, Kalimantan Timur.
- **Format:** Multi-page profile & layanan berbasis konversi WhatsApp (`/`, `/layanan`, `/galeri`, `/lokasi`; mobile-first, ringan, static-prerendered).
- **Stack:** Next.js 15 (App Router), React 19, TypeScript 5.7, Tailwind CSS 3.4, `lucide-react`, `class-variance-authority`, `tailwind-merge`.
- **Kontak & Lokasi Resmi:**
  - WhatsApp: `0853-4808-5177` (`https://wa.me/6285348085177`)
  - Instagram: `@sinisudah.kusikat`
  - Alamat Workshop: **Jl. Lestari No. 24, Balikpapan**
  - Koordinat Google Maps: `-1.200306, 116.850389`
  - Jam Operasional: **Selasa–Minggu, 17.00–22.00 WITA** (**Senin Libur**)
- **Katalog Layanan & Tarif Riil:**
  - **Fast Clean** — `Rp35.000` (upper & midsole, estimasi 1–2 hari*)
  - **Deep Clean** — `Rp45.000 – Rp60.000` (menyeluruh: upper, midsole, outsole, insole, tali, estimasi 2–4 hari*)
  - **Unyellowing & Repaint** — `Rp125.000` (sudah termasuk Deep Clean, estimasi sesuai konfirmasi admin*)
  - **Cuci Tas & Topi** — Tarif & estimasi pengerjaan dikonfirmasi langsung oleh admin via WhatsApp (jangan mengarang harga).
  - *Wajib sertakan catatan bahwa estimasi final dikonfirmasi admin saat serah terima.*
- **Kebijakan Antar-Jemput (Anti-Overclaim):**
  - **Zona 1 (1–3 KM):** Gratis Ongkir tanpa minimum.
  - **Zona 2 (Balikpapan Tengah & Utara):** Ongkir transparan sesuai jarak riil Google Maps.
  - **Zona 3 (Balikpapan Selatan & Timur):** Konfirmasi rute & tarif pasti via WhatsApp.
- **Aset Riil:** Gunakan foto asli yang tersedia di `public/assets/images/` (logo, maskot hero, 8 pasang galeri before-after sepatu/tas/topi, 4 foto testimoni story, tekstur kertas katun, dan `og-poster.jpg`). Jangan mengarang ulasan pelanggan atau angka statistik palsu.

## 2. Alur Branch & Rilis

- **`main`:** Production live di Vercel (`https://sinisudah-kusikat-web.vercel.app`). **Jangan edit atau push langsung ke `main` tanpa persetujuan eksplisit pemilik proyek.**
- **`staging` (atau branch `v2`):** Area kerja pengembangan dan preview Vercel.
- Wajib jalankan `npm run build` dan pastikan lolos tanpa error TypeScript/ESLint sebelum commit atau merge ke `main`.

## 3. Peta Skill Lokal & Global untuk Redesign V2

Skill proyek terpasang di `.agents/skills/` (prioritas tertinggi) dan berkolaborasi dengan skill global di `~/.gemini/config/skills/`:

| Tahap V2 | Skill yang Digunakan | Fungsi Utama |
| :--- | :--- | :--- |
| **1. Konsep & Validasi** | `brainstorming` *(global)* + `ui-ux-pro-max` *(lokal)* + `design-taste-frontend` *(global)* | Eksplorasi arah visual, palet, pasangan font, dan menyepakati konsep V2 sebelum menulis kode UI. |
| **2. Perancangan & Sistem Desain** | `impeccable` *(lokal: `shape`, `new-work`, `document`)* + `frontend-design` *(global)* | Menyusun hierarki tipografi, layout, `DESIGN.md`, dan mencegah tampilan generik ("AI slop"). |
| **3. Implementasi Next.js & Motion** | `vercel-react-best-practices` + `vercel-composition-patterns` + `vercel-react-view-transitions` *(lokal)* | Struktur komponen React 19 bersih, bundle ringan, dan transisi halus yang ramah mobile. |
| **4. Kritik & Poles Visual** | `impeccable` *(lokal: `critique`, `polish`, `bolder`/`quieter`, `animate`)* | Audit visual multi-viewport (390px, 768px, 1440px), ketajaman spasi, kontras, dan mikro-interaksi. |
| **5. Audit Pra-Rilis** | `web-design-guidelines` *(lokal)* + `code-reviewer` *(global)* | Cek aksesibilitas (WCAG), touch target mobile, SEO, dan kualitas kode sebelum deploy. |

> **Catatan Keamanan Skill:** Untuk skill `impeccable`, gunakan panduan referensi Markdown di `.agents/skills/impeccable/reference/` secara langsung. Jangan menjalankan unduhan biner eksternal lewat skrip launcher tanpa izin eksplisit pengguna.

## 4. Standar Kualitas UI & Animasi

- Prioritaskan **Mobile-First** (viewport 360–420px bebas horizontal scroll, `overflow-x: clip` pada root agar `sticky` tetap bekerja).
- Hindari nesting elemen interaktif tidak valid (seperti `<button>` di dalam `<a>`).
- Pastikan animasi berjalan mulus di 60fps (`transform`/`opacity`) dan pertimbangkan pengalaman pengguna pada perangkat mode hemat daya secara bijak.
