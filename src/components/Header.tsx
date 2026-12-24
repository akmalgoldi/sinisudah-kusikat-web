"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { GroovySunburst, RetroArrow } from "@/components/VintageDecor";
import { RetroTicketEdge } from "@/components/RetroTicketEdge";
import {
  type ShopStatusInfo,
  DEFAULT_SHOP_STATUS,
  DEFAULT_WA_URL,
  WORKSHOP_CONTACT,
  computeWitaShopStatus,
} from "@/lib/workshop";

export function Header() {
  const pathname = usePathname();
  const [activeNav, setActiveNav] = useState("/");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showFloatingWa, setShowFloatingWa] = useState(false);
  const [shopStatus, setShopStatus] =
    useState<ShopStatusInfo>(DEFAULT_SHOP_STATUS);

  const waUrl = DEFAULT_WA_URL;

  const navLinks = [
    { href: "/", label: "Beranda" },
    { href: "/layanan", label: "Paket & Harga" },
    { href: "/galeri", label: "Galeri & Testimoni" },
    { href: "/lokasi", label: "Lokasi & Jemput" },
  ];

  useEffect(() => {
    setShopStatus(computeWitaShopStatus());
    const timer = setInterval(() => {
      setShopStatus(computeWitaShopStatus());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    if (
      pathname === "/" ||
      pathname === "/layanan" ||
      pathname === "/galeri" ||
      pathname === "/lokasi"
    ) {
      setActiveNav(pathname);
    } else {
      setActiveNav("");
    }
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevHtmlOverscroll = html.style.overscrollBehavior;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyOverscroll = body.style.overscrollBehavior;

    html.style.overflow = "hidden";
    html.style.overscrollBehavior = "none";
    body.style.overflow = "hidden";
    body.style.overscrollBehavior = "none";

    const blockBgScroll = (e: Event) => {
      const menu = document.getElementById("mobile-dropdown-menu");
      if (menu && menu.scrollHeight > menu.clientHeight && menu.contains(e.target as Node)) {
        return;
      }
      e.preventDefault();
    };

    window.addEventListener("wheel", blockBgScroll, { passive: false });
    window.addEventListener("touchmove", blockBgScroll, { passive: false });

    return () => {
      html.style.overflow = prevHtmlOverflow;
      html.style.overscrollBehavior = prevHtmlOverscroll;
      body.style.overflow = prevBodyOverflow;
      body.style.overscrollBehavior = prevBodyOverscroll;
      window.removeEventListener("wheel", blockBgScroll);
      window.removeEventListener("touchmove", blockBgScroll);
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      const footerEl = document.getElementById("kontak");
      const footerInView = footerEl
        ? footerEl.getBoundingClientRect().top < window.innerHeight - 36
        : false;
      setShowFloatingWa(window.scrollY > 260 && !footerInView);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const handleNavClick = (href: string) => {
    setActiveNav(href);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        data-ui="site-header"
        className={`${
          isMobileMenuOpen
            ? "fixed top-0 left-0 right-0 z-50 border-b-[1.5px] border-[#3E0B0D]"
            : "sticky top-0 z-40 border-b border-[#3E0B0D]/60"
        } bg-vintage-crimson-paper w-full`}
      >
        <div className="max-w-[1400px] mx-auto w-full h-16 sm:h-[74px] flex items-center justify-between px-3 sm:px-6 lg:px-8 xl:px-10 gap-2 sm:gap-3">
          {/* Brand Signature — Matches Footer Medallion & Cream Wordmark 1:1 */}
          <Link
            href="/"
            onClick={() => handleNavClick("/")}
            className="group inline-flex items-center gap-2 sm:gap-2.5 min-w-0 shrink py-1 min-h-[40px] focus:outline-none"
            aria-label="Sinisudah.Kusikat Beranda"
          >
            <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-[1.5px] border-[#3E0B0D] bg-[#F4ECCB] shadow-retro-xs flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-200">
              <img
                src="/assets/images/logo-sm.png"
                alt="Logo Sinisudah.Kusikat"
                className="w-6 h-6 sm:w-7 sm:h-7 object-contain"
                width={28}
                height={28}
              />
            </span>
            <span className="flex flex-col leading-none min-w-0">
              <span className="flex items-start gap-0.5 min-w-0">
                <span
                  className="font-display font-normal text-[13.5px] min-[390px]:text-[15.5px] sm:text-[18px] xl:text-[20px] text-[#F4ECCB] tracking-[-0.01em] whitespace-nowrap truncate"
                  style={{ textShadow: "1.5px 1.5px 0px #3E0B0D" }}
                >
                  Sinisudah.Kusikat
                </span>
                <span className="hidden xl:inline text-[9px] font-bold text-[#EB9326] mt-0.5 leading-none">
                  &reg;
                </span>
              </span>
              <span className="hidden sm:block text-[10px] font-medium text-[#F4ECCB]/80 tracking-tight mt-0.5 whitespace-nowrap">
                Sepatu, Tas &amp; Topi &bull; Balikpapan
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center lg:gap-4 xl:gap-8 shrink-0"
            aria-label="Navigasi Utama Desktop"
          >
            {navLinks.map((link) => {
              const isActive = activeNav === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setActiveNav(link.href)}
                  className={`relative py-1.5 font-retro font-bold text-[11px] xl:text-[13px] uppercase tracking-[0.02em] xl:tracking-[0.04em] transition-colors duration-150 whitespace-nowrap ${
                    isActive
                      ? "text-[#EB9326]"
                      : "text-[#F4ECCB]/90 hover:text-[#EB9326]"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#EB9326] rounded-full"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Status Badge + Mobile Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/lokasi"
              onClick={() => handleNavClick("/lokasi")}
              title="Lihat Lokasi & Jam Operasional Workshop"
              className={`h-9 inline-flex items-center justify-center gap-1.5 rounded-full border-[1.5px] border-[#3E0B0D] px-2.5 sm:px-3.5 text-[10px] min-[400px]:text-[11px] xl:text-xs font-bold tracking-tight shadow-retro-xs hover:-translate-y-0.5 hover:shadow-retro-sm active:translate-x-[1.5px] active:translate-y-[1.5px] active:shadow-none transition-all duration-150 whitespace-nowrap shrink-0 ${
                shopStatus.isOpen
                  ? "bg-[#EB9326] text-[#3E0B0D] hover:bg-[#F4ECCB]"
                  : "bg-[#F4ECCB] text-[#3E0B0D] hover:bg-[#E8DCB0]"
              }`}
            >
              <span
                className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                  shopStatus.isOpen
                    ? "bg-[#D12225] animate-pulse border border-[#3E0B0D]/40"
                    : "bg-[#6E0F12]/60 border border-[#3E0B0D]/30"
                }`}
              />
              <span className="xl:hidden">{shopStatus.mobileText}</span>
              <span className="hidden xl:inline">{shopStatus.desktopText}</span>
            </Link>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-dropdown-menu"
              aria-label={isMobileMenuOpen ? "Tutup Menu Navigasi" : "Buka Menu Navigasi"}
              className={`lg:hidden w-9 h-9 inline-flex items-center justify-center rounded-full border-[1.5px] border-[#3E0B0D] shadow-retro-xs transition-all duration-150 cursor-pointer shrink-0 ${
                isMobileMenuOpen
                  ? "bg-[#D12225] text-[#F4ECCB]"
                  : "bg-[#F4ECCB] text-[#3E0B0D] hover:bg-[#E8DCB0]"
              }`}
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.25}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {isMobileMenuOpen ? (
                  <>
                    <path d="M18 6L6 18" />
                    <path d="M6 6l12 12" />
                  </>
                ) : (
                  <>
                    <path d="M4 7h16" />
                    <path d="M4 12h16" />
                    <path d="M4 17h16" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>

        {pathname === "/" && !isMobileMenuOpen && (
          <div className="absolute left-0 right-0 top-full pointer-events-none z-20">
            <RetroTicketEdge />
          </div>
        )}
      </header>

      {/* Keeps layout height locked when Header switches to fixed while menu is open */}
      {isMobileMenuOpen && (
        <div aria-hidden="true" className="lg:hidden h-[65px] sm:h-[75px] w-full shrink-0" />
      )}

      {/* Full-Screen Vertical Mobile Menu (Matches Footer Striped Red Paper + Bento DNA) */}
      {isMobileMenuOpen && (
        <nav
          id="mobile-dropdown-menu"
          aria-label="Menu Navigasi Mobile"
          className="lg:hidden fixed left-0 right-0 top-[65px] sm:top-[75px] bottom-0 z-50 overflow-y-auto overscroll-contain bg-vintage-red-stripes text-[#F4ECCB] mobile-menu-panel-in"
        >
          <GroovySunburst variant="red" className="opacity-70" />

          <div className="relative z-10 min-h-full max-w-md mx-auto flex flex-col justify-center px-5 sm:px-6 py-8 sm:py-10">
            {/* Direct Stacked Pill Buttons on Striped Red Paper — Tight Balanced Rhythm */}
            <div className="flex flex-col gap-5 sm:gap-6">
              {navLinks.map((link, idx) => {
                const isActive = activeNav === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => handleNavClick(link.href)}
                    style={{ animationDelay: `${45 + idx * 60}ms` }}
                    className={`mobile-menu-pill-in group flex items-center justify-between gap-3 w-full px-3.5 sm:px-4 py-3 sm:py-3.5 min-h-[72px] sm:min-h-[78px] rounded-full border-[1.5px] border-[#3E0B0D] transition-all duration-150 active:translate-x-[3px] active:translate-y-[3px] active:shadow-none ${
                      isActive
                        ? "bg-[#6E0F12] text-[#F4ECCB] shadow-retro"
                        : "bg-[#F4ECCB] text-[#3E0B0D] shadow-retro hover:bg-[#E8DCB0]"
                    }`}
                  >
                    <span className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={`font-sans text-xs sm:text-[13px] font-extrabold tabular-nums w-10 h-10 sm:w-11 sm:h-11 rounded-full border-[1.5px] border-[#3E0B0D] flex items-center justify-center shrink-0 leading-none ${
                          isActive
                            ? "bg-[#EB9326] text-[#3E0B0D]"
                            : "bg-[#E8DCB0] text-[#6E0F12]"
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <span className="font-display font-normal text-[19px] sm:text-[23px] tracking-[-0.01em] leading-none truncate">
                        {link.label}
                      </span>
                    </span>
                    <span
                      className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full border-[1.5px] border-[#3E0B0D] flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 ${
                        isActive
                          ? "bg-[#F4ECCB] text-[#6E0F12]"
                          : "bg-[#D12225] text-[#F4ECCB]"
                      }`}
                    >
                      <RetroArrow className="w-4 h-4" />
                    </span>
                  </Link>
                );
              })}
            </div>

            {/* Single Clean Workshop Hours Pill Grouped Directly Below Menu */}
            <div
              style={{ animationDelay: "285ms" }}
              className="mobile-menu-pill-in mt-6 sm:mt-7 rounded-full border-[1.5px] border-[#3E0B0D] bg-[#6E0F12] px-4 py-3 min-h-[50px] shadow-retro-sm flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className={`w-2.5 h-2.5 rounded-full shrink-0 border border-[#3E0B0D]/40 ${
                    shopStatus.isOpen ? "bg-[#EB9326] animate-pulse" : "bg-[#E08B22]"
                  }`}
                />
                <span className="text-xs font-semibold text-[#F4ECCB] truncate">
                  {WORKSHOP_CONTACT.hoursShort}
                </span>
              </div>
              <span className="bg-[#EB9326] text-[#3E0B0D] border border-[#3E0B0D] rounded-full px-2.5 py-0.5 text-[10px] font-bold shrink-0">
                {WORKSHOP_CONTACT.holidayShort}
              </span>
            </div>
          </div>
        </nav>
      )}

      {/* Floating WhatsApp Action Pill */}
      <div
        data-ui="floating-wa"
        className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 lg:bottom-6 lg:right-8 z-40 transition-all duration-200 ${
          showFloatingWa && !isMobileMenuOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-3 pointer-events-none"
        }`}
      >
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat WhatsApp Sinisudah.Kusikat"
          className="group retro-pill-red pl-2 pr-3.5 py-1.5 sm:pl-2 sm:pr-4 text-xs sm:text-sm select-none"
        >
          <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#F4ECCB] border border-[#3E0B0D] text-[#D12225] flex items-center justify-center shrink-0">
            <svg
              className="w-3.5 h-3.5 sm:w-4 sm:h-4"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.83-.11-.42-.13-.97-.31-1.66-.61-2.92-1.26-4.82-4.21-4.97-4.4-.15-.19-1.19-1.58-1.19-3.01 0-1.43.75-2.13 1.01-2.42.27-.29.58-.36.78-.36.19 0 .39.01.56.01.18 0 .42-.07.66.5.24.58.82 2.01.89 2.16.07.15.12.32.02.51-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12.99 2.06 1.3 2.35 1.45.29.15.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.66-.15.27.1 1.7.8 1.99.95.29.15.48.22.56.34.07.12.07.7-.17 1.38z" />
            </svg>
          </span>
          <span className="uppercase tracking-wider text-[11px] font-retro font-bold">
            Chat WA
          </span>
          <RetroArrow className="w-3 h-3 transition-transform duration-150 group-hover:translate-x-0.5" />
        </a>
      </div>
    </>
  );
}
