export interface ShopStatusInfo {
  isOpen: boolean;
  mobileText: string;
  desktopText: string;
}

export const WORKSHOP_CONTACT = {
  brandName: "Sinisudah.Kusikat",
  waNumberDisplay: "0853-4808-5177",
  waBaseUrl: "https://wa.me/6285348085177",
  igHandle: "@sinisudah.kusikat",
  igUrl: "https://www.instagram.com/sinisudah.kusikat",
  address: "Jl. Lestari No. 24, Balikpapan",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=-1.200306,116.850389",
  hoursShort: "Sel–Min • 17.00–22.00 WITA",
  holidayShort: "Senin Libur",
} as const;

export const DEFAULT_SHOP_STATUS: ShopStatusInfo = {
  isOpen: false,
  mobileText: "17.00–22.00 WITA",
  desktopText: "Sel–Min • 17.00–22.00 WITA",
};

export function buildWorkshopWaUrl(message: string): string {
  return `${WORKSHOP_CONTACT.waBaseUrl}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WA_URL = buildWorkshopWaUrl(
  "Halo Sinisudah.Kusikat, saya mau tanya/order cuci sepatu, tas, atau topi."
);

export const PICKUP_WA_URL = buildWorkshopWaUrl(
  "Halo Sinisudah.Kusikat, saya mau cek ongkir & jadwal antar-jemput untuk lokasi saya."
);

export function computeWitaShopStatus(): ShopStatusInfo {
  const now = new Date();
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
  const wita = new Date(utcMs + 8 * 3600000);
  const day = wita.getDay();
  const hour = wita.getHours();
  const minute = wita.getMinutes();
  const timeDecimal = hour + minute / 60;

  if (day === 1) {
    return {
      isOpen: false,
      mobileText: "Senin Libur",
      desktopText: "Senin Libur • Buka Selasa 17.00",
    };
  }

  if (timeDecimal >= 17 && timeDecimal < 22) {
    return {
      isOpen: true,
      mobileText: "Buka • s/d 22.00",
      desktopText: "Buka Sekarang • s/d 22.00 WITA",
    };
  }

  if (timeDecimal < 17) {
    return {
      isOpen: false,
      mobileText: "Buka 17.00 WITA",
      desktopText: "Buka Hari Ini • 17.00–22.00 WITA",
    };
  }

  if (day === 0) {
    return {
      isOpen: false,
      mobileText: "Buka Selasa 17.00",
      desktopText: "Tutup • Buka Selasa 17.00 WITA",
    };
  }

  return {
    isOpen: false,
    mobileText: "Buka Besok 17.00",
    desktopText: "Tutup • Buka Besok 17.00 WITA",
  };
}
