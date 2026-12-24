import type { Metadata } from "next";
import { Caprasimo, DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { NavigationTransition } from "@/components/NavigationTransition";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const caprasimo = Caprasimo({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-caprasimo",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sinisudah-kusikat-web.vercel.app"),
  title: "Sinisudah.Kusikat — Jasa Cuci Sepatu, Tas & Topi Manual Balikpapan",
  description:
    "Jasa cuci manual di Balikpapan untuk sepatu (sneakers, suede, kulit, boots) serta tas dan topi. Setiap barang dibersihkan secara manual dengan teliti menggunakan cairan pembersih khusus bahan. Buka Selasa–Minggu, pukul 17.00–22.00 WITA.",
  keywords: [
    "sinisudah kusikat",
    "sinisudah.kusikat",
    "sinisudah kusikat balikpapan",
    "cuci sepatu balikpapan",
    "jasa cuci sepatu balikpapan",
    "laundry sepatu balikpapan",
    "cuci tas balikpapan",
    "laundry tas balikpapan",
    "cuci topi balikpapan",
    "deep clean sepatu balikpapan",
    "fast clean sepatu balikpapan",
    "unyellowing balikpapan",
    "repaint sepatu balikpapan",
  ],
  icons: {
    icon: "/assets/images/favicon.png",
    apple: "/assets/images/favicon.png",
  },
  openGraph: {
    title: "Sinisudah.Kusikat — Jasa Cuci Sepatu, Tas & Topi Manual Balikpapan",
    description:
      "Jasa cuci manual di Balikpapan untuk sepatu (sneakers, suede, kulit, boots), tas, dan topi. Bersih tuntas manual dengan chemical khusus material.",
    url: "https://sinisudah-kusikat-web.vercel.app",
    siteName: "Sinisudah.Kusikat",
    images: [
      {
        url: "/assets/images/og-poster.jpg",
        width: 1200,
        height: 630,
        alt: "Sinisudah.Kusikat — Cuci Sepatu, Tas & Topi Manual Balikpapan",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sinisudah.Kusikat — Jasa Cuci Sepatu, Tas & Topi Manual Balikpapan",
    description:
      "Jasa cuci manual di Balikpapan untuk sepatu, tas, dan topi. Buka Selasa–Minggu, 17.00–22.00 WITA.",
    images: ["/assets/images/og-poster.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Sinisudah.Kusikat",
  alternateName: "Sinisudah Kusikat Balikpapan",
  image: "https://sinisudah-kusikat-web.vercel.app/assets/images/og-poster.jpg",
  description:
    "Jasa cuci dan perawatan manual di Balikpapan untuk sepatu (sneakers, suede, kulit, boots), tas, dan topi.",
  url: "https://sinisudah-kusikat-web.vercel.app",
  telephone: "+6285348085177",
  priceRange: "Rp35.000 - Rp125.000",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jl. Lestari No. 24",
    addressLocality: "Balikpapan",
    addressRegion: "Kalimantan Timur",
    addressCountry: "ID",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -1.200306,
    longitude: 116.850389,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "17:00",
      closes: "22:00",
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${dmSans.variable} ${caprasimo.variable} ${fraunces.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href="/assets/images/favicon.png" type="image/png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className="font-sans bg-[#DBCC95] text-[#6E0F12] selection:bg-[#D12225] selection:text-[#F4ECCB]"
        suppressHydrationWarning
      >
        <div className="min-h-[100dvh] flex flex-col">
          <Header />
          <NavigationTransition>{children}</NavigationTransition>
          <Footer />
        </div>
      </body>
    </html>
  );
}
