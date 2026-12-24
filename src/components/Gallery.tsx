"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Maximize2 } from "lucide-react";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { RetroLightbox } from "@/components/RetroLightbox";
import { GroovySunburst, RetroArrow } from "@/components/VintageDecor";

type GalleryCategory = "semua" | "sepatu" | "tas-topi";

interface GalleryItem {
  id: string;
  category: "sepatu" | "tas-topi";
  material: string;
  title: string;
  note: string;
  beforeImg: string;
  afterImg: string;
  beforeAlt: string;
  afterAlt: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "denim",
    category: "sepatu",
    material: "Kanvas & Denim",
    title: "Sneakers Denim & Kanvas",
    note: "Debu dan noda di kain kanvas disikat manual supaya warna denimnya tidak luntur.",
    beforeImg: "/assets/images/galeri-denim-before.jpg",
    afterImg: "/assets/images/galeri-denim-after.jpg",
    beforeAlt: "Sneakers bahan denim sebelum dibersihkan",
    afterAlt: "Sneakers bahan denim sesudah dibersihkan di workshop",
  },
  {
    id: "diadora",
    category: "sepatu",
    material: "Kulit Putih",
    title: "Sneakers Kulit Putih",
    note: "Kerak debu di panel kulit dan lipatan midsole putih dibersihkan merata.",
    beforeImg: "/assets/images/galeri-diadora-before.jpg",
    afterImg: "/assets/images/galeri-diadora-after.jpg",
    beforeAlt: "Sepatu kulit putih kusam sebelum perawatan",
    afterAlt: "Sepatu kulit putih bersih siap pakai sesudah perawatan",
  },
  {
    id: "asics",
    category: "sepatu",
    material: "Mesh & Knit",
    title: "Sepatu Lari Mesh",
    note: "Noda lumpur di jaring mesh disikat pelan tanpa bikin bahan kainnya melar.",
    beforeImg: "/assets/images/galeri-asics-before.jpg",
    afterImg: "/assets/images/galeri-asics-after.jpg",
    beforeAlt: "Sepatu lari berbahan mesh sebelum dicuci manual",
    afterAlt: "Sepatu lari berbahan mesh sesudah dicuci bersih",
  },
  {
    id: "boot",
    category: "sepatu",
    material: "Kulit & Suede",
    title: "Boots Kerja & Lapangan",
    note: "Tanah kering di bagian upper dan sol tebal diangkat pakai sikat lembut khusus bahan.",
    beforeImg: "/assets/images/galeri-boot-before.jpg",
    afterImg: "/assets/images/galeri-boot-after.jpg",
    beforeAlt: "Sepatu boots kulit penuh noda tanah sebelum perawatan",
    afterAlt: "Sepatu boots kulit kembali rapi sesudah perawatan",
  },
  {
    id: "tas-eiger",
    category: "tas-topi",
    material: "Nilon & Cordura",
    title: "Tas Outdoor & Ransel",
    note: "Debu perjalanan dan bekas keringat di tali bahu dibersihkan manual sampai rapi.",
    beforeImg: "/assets/images/galeri-tas-eiger-before.jpg",
    afterImg: "/assets/images/galeri-tas-eiger-after.jpg",
    beforeAlt: "Tas Eiger bernoda sebelum dicuci di Sinisudah.Kusikat",
    afterAlt: "Tas Eiger bersih segar sesudah dicuci manual",
  },
  {
    id: "tas-kanvas",
    category: "tas-topi",
    material: "Kanvas Tebal",
    title: "Tas Kanvas Harian",
    note: "Noda kusam di bagian pegangan dan dasar tas disikat pelan menyesuaikan kainnya.",
    beforeImg: "/assets/images/galeri-tas-kanvas-before.jpg",
    afterImg: "/assets/images/galeri-tas-kanvas-after.jpg",
    beforeAlt: "Tas kanvas kusam sebelum proses pencucian manual",
    afterAlt: "Tas kanvas kembali cerah dan rapi sesudah dicuci",
  },
  {
    id: "topi-levis",
    category: "tas-topi",
    material: "Katun & Denim",
    title: "Topi Katun & Denim",
    note: "Garis bekas keringat di lingkar dahi hilang tanpa bikin lidah topinya penyok.",
    beforeImg: "/assets/images/galeri-topi-levis-before.jpg",
    afterImg: "/assets/images/galeri-topi-levis-after.jpg",
    beforeAlt: "Topi bernoda keringat sebelum dirawat manual",
    afterAlt: "Topi bersih dan bentuk visor terjaga sesudah dirawat",
  },
  {
    id: "topi-nike",
    category: "tas-topi",
    material: "Poliester Sport",
    title: "Topi Olahraga",
    note: "Noda keringat setelah dipakai beraktivitas luar ruang dicuci bersih tanpa merusak bentuk.",
    beforeImg: "/assets/images/galeri-topi-nike-before.jpg",
    afterImg: "/assets/images/galeri-topi-nike-after.jpg",
    beforeAlt: "Topi sport bernoda sebelum perawatan workshop",
    afterAlt: "Topi sport bersih siap digunakan kembali sesudah perawatan",
  },
];

export function Gallery({ headingAs = "h2" }: { headingAs?: "h1" | "h2" }) {
  const HeadingTag = headingAs;
  const [filter, setFilter] = useState<GalleryCategory>("semua");
  const [filterTick, setFilterTick] = useState(0);
  const [zoomItem, setZoomItem] = useState<GalleryItem | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [indicator, setIndicator] = useState<{ left: number; top: number; width: number; height: number } | null>(null);

  const filteredItems =
    filter === "semua"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  const tabs: { id: GalleryCategory; label: string; shortLabel?: string; count: number }[] = [
    { id: "semua", label: "Semua Hasil", shortLabel: "Semua", count: GALLERY_ITEMS.length },
    {
      id: "sepatu",
      label: "Sepatu",
      count: GALLERY_ITEMS.filter((i) => i.category === "sepatu").length,
    },
    {
      id: "tas-topi",
      label: "Tas & Topi",
      count: GALLERY_ITEMS.filter((i) => i.category === "tas-topi").length,
    },
  ];

  const syncIndicator = useCallback(() => {
    const activeBtn = tabRefs.current[filter];
    if (!activeBtn) return;
    setIndicator({
      left: activeBtn.offsetLeft,
      top: activeBtn.offsetTop,
      width: activeBtn.offsetWidth,
      height: activeBtn.offsetHeight,
    });
  }, [filter]);

  useLayoutEffect(() => {
    syncIndicator();
  }, [syncIndicator]);

  useEffect(() => {
    window.addEventListener("resize", syncIndicator, { passive: true });
    return () => window.removeEventListener("resize", syncIndicator);
  }, [syncIndicator]);

  const handleSelectTab = (id: GalleryCategory) => {
    if (id === filter) return;
    setFilter(id);
    setFilterTick((t) => t + 1);
  };

  return (
    <section
      id="galeri"
      className="relative bg-vintage-red-halftone text-[#F4ECCB] pt-10 pb-16 md:pt-14 md:pb-20 px-4 sm:px-6 lg:px-10 w-full overflow-hidden"
    >
      <GroovySunburst variant="red" />
      <div className="max-w-[1400px] mx-auto relative z-10">
        {/* Header + Sliding Tab Filter on Red Canvas */}
        <div className="reveal-header flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div>
            <div className="retro-tag-amber stamp-hover px-3.5 py-1 text-[11px] mb-3.5">
              <span className="w-2 h-2 rounded-full bg-[#D12225]" />
              <span>01 // Before &amp; After</span>
            </div>
            <HeadingTag className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] text-[#F4ECCB] tracking-tight leading-[1.02] retro-heading-cream">
              Before &amp; After Lengkap.
            </HeadingTag>
            <p className="text-sm sm:text-base text-[#F4ECCB]/95 mt-2.5 max-w-xl leading-relaxed font-medium">
              Geser handle di tiap foto untuk membandingkan hasil sebelum dan
              sesudah cuci manual di workshop kami.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori galeri"
            className="relative flex w-full sm:w-auto sm:inline-flex items-center justify-between sm:justify-start gap-1 sm:gap-1.5 rounded-full p-1 sm:p-1.5 border-[1.5px] border-[#3E0B0D] bg-[#F4ECCB] shadow-retro-sm shrink-0 overflow-hidden"
          >
            {indicator ? (
              <span
                aria-hidden="true"
                style={{
                  width: `${indicator.width}px`,
                  height: `${indicator.height}px`,
                  transform: `translate3d(${indicator.left}px, ${indicator.top}px, 0)`,
                }}
                className="pointer-events-none absolute top-0 left-0 rounded-full border-[1.5px] border-[#3E0B0D] bg-[#EB9326] shadow-retro-xs transition-[transform,width,height] duration-250 ease-out"
              />
            ) : null}

            {tabs.map((tab) => {
              const isActive = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[tab.id] = el;
                  }}
                  id={`gallery-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="gallery-tabpanel"
                  onClick={() => handleSelectTab(tab.id)}
                  className={`relative z-10 flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full px-2.5 sm:px-4 py-2 min-h-[40px] text-[11px] sm:text-xs font-bold uppercase tracking-[0.04em] sm:tracking-[0.05em] whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                    isActive
                      ? indicator
                        ? "text-[#3E0B0D]"
                        : "border-[1.5px] border-[#3E0B0D] bg-[#EB9326] text-[#3E0B0D] shadow-retro-xs"
                      : "text-[#6E0F12] hover:text-[#3E0B0D]"
                  }`}
                >
                  {tab.shortLabel ? (
                    <>
                      <span className="sm:hidden">{tab.shortLabel}</span>
                      <span className="hidden sm:inline">{tab.label}</span>
                    </>
                  ) : (
                    <span>{tab.label}</span>
                  )}
                  <span
                    className={`rounded-full border border-[#3E0B0D] px-1.5 py-0.5 text-[10px] leading-none transition-colors shrink-0 ${
                      isActive
                        ? "bg-[#3E0B0D] text-[#F4ECCB]"
                        : "bg-[#D12225] text-[#F4ECCB]"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer-Style Aged Cream Master Bento Shell */}
        <div
          id="gallery-tabpanel"
          role="tabpanel"
          aria-labelledby={`gallery-tab-${filter}`}
          className="bento-master"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredItems.map((item, idx) => (
              <article
                key={`${item.id}-${filterTick}`}
                style={{ animationDelay: `${idx * 42}ms` }}
                className="gallery-card-pop bento-module !p-4 sm:!p-5 flex flex-col gap-3.5 hover:bg-[#F4ECCB]/75 hover:-translate-y-0.5 hover:shadow-retro-sm transition-all duration-200"
              >
                <BeforeAfterSlider
                  beforeImg={item.beforeImg}
                  afterImg={item.afterImg}
                  beforeAlt={item.beforeAlt}
                  afterAlt={item.afterAlt}
                  title={item.title}
                />

                <div className="flex items-start justify-between gap-3 pt-0.5">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base sm:text-lg font-bold text-[#D12225] tracking-tight">
                        {item.title}
                      </h3>
                      <span className="retro-tag-cream px-2.5 py-0.5 text-[10px]">
                        {item.material}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#6E0F12] mt-1.5 leading-relaxed">
                      {item.note}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setZoomItem(item)}
                    aria-label={`Perbesar perbandingan foto ${item.title}`}
                    className="shrink-0 w-9 h-9 rounded-full border-[1.5px] border-[#3E0B0D] bg-[#F4ECCB] hover:bg-[#EB9326] text-[#3E0B0D] shadow-retro-xs hover:-translate-y-0.5 active:translate-x-[1.5px] active:translate-y-[1.5px] active:shadow-none flex items-center justify-center transition-all cursor-pointer"
                  >
                    <Maximize2 className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Retro Full-Size Comparison Lightbox */}
      <RetroLightbox
        isOpen={Boolean(zoomItem)}
        onClose={() => setZoomItem(null)}
        title={zoomItem?.title ?? ""}
        badge={zoomItem?.material}
      >
        {zoomItem ? (
          <div className="flex flex-col gap-4">
            <BeforeAfterSlider
              beforeImg={zoomItem.beforeImg}
              afterImg={zoomItem.afterImg}
              beforeAlt={zoomItem.beforeAlt}
              afterAlt={zoomItem.afterAlt}
              title={zoomItem.title}
              aspectClass="aspect-[4/3]"
            />
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm text-[#6E0F12]">
              <p className="leading-relaxed">{zoomItem.note}</p>
              <span className="retro-tag-cream px-2.5 py-1 text-[10px] shrink-0 self-start sm:self-auto">
                <span>Geser atau</span>
                <RetroArrow className="w-2.5 h-2.5 rotate-180" />
                <RetroArrow className="w-2.5 h-2.5" />
              </span>
            </div>
          </div>
        ) : null}
      </RetroLightbox>
    </section>
  );
}
