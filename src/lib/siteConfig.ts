/**
 * ============================================================================
 *  SITE CONFIG — single source of truth for images, links, contact & socials.
 *  Edit this file to swap images or update URLs across the entire website.
 * ============================================================================
 */

import botanicals from "@/assets/botanicals.jpg";
import candleAmber from "@/assets/candle-amber.jpg";
import candleIvory from "@/assets/candle-ivory.jpg";
import candleLuna from "@/assets/candle-luna.jpg";
import candleNoir from "@/assets/candle-noir.jpg";
import candleVerde from "@/assets/candle-verde.jpg";
import craftPour from "@/assets/craft-pour.jpg";
import heroCandle from "@/assets/hero-candle.jpg";
import portfolioBanner from "@/assets/portfolio-banner.jpg";
import sajadaAvatar from "@/assets/sajada-avatar.jpg";
import whoamiBookCandle from "@/assets/whoami-book-candle.jpg";
import whoamiEventStall from "@/assets/whoami-event-stall.jpg";
import whoamiMulberryStall from "@/assets/whoami-mulberry-stall.jpg";
import whoamiTinCandle from "@/assets/whoami-tin-candle.jpg";

/* ---------- IMAGES ---------- */
export const images = {
  hero: heroCandle,
  botanicals,
  craft: craftPour,
  banner: portfolioBanner,
  avatar: sajadaAvatar,
  whoAmI: {
    tinCandle: whoamiTinCandle,
    bookCandle: whoamiBookCandle,
    mulberryStall: whoamiMulberryStall,
    eventStall: whoamiEventStall,
  },
  candles: {
    noir: candleNoir,
    ivory: candleIvory,
    amber: candleAmber,
    verde: candleVerde,
    luna: candleLuna,
    rosso: botanicals,
    fumo: craftPour,
    mare: heroCandle,
    tabacco: candleNoir,
    miele: candleAmber,
    notte: candleLuna,
    bosco: candleVerde,
  },
};

/* ---------- LINKS ---------- */
export const links = {
  routes: {
    home: "/home",
    about: "/about",
    gallery: "/gallery",
    contact: "/contact",
    splash: "/",
    welcome: "/welcome",
    whoAmI: "/who-am-i",
  },
  social: {
    instagram: "https://www.instagram.com/itszenaura_?igsh=eTRzdTdyMXd6enA4",
    linkedin: "https://linkedin.com/in/sajada-begam-633234213",
    pinterest: "https://pinterest.com/zenaura06",
    journal: "#",
    twitter: "#",
    behance: "#",
    dribbble: "#",
  },
  external: {
    shop: "/gallery",
    customOrders: "/contact",
    resumeDownload: "#",
  },
};

/* ---------- CONTACT ---------- */
export const contactInfo = {
  email: "zenaura06@gmail.com",
  phone: "+91 84466 22546",
  city: "Pune",
  region: "Maharashtra, India",
  coords: "18.6298° N · 73.8987° E",
};

/* ---------- CURRENCY ---------- */
export type CurrencyCode = "EUR" | "USD" | "INR";

export const currencies: Record<CurrencyCode, { symbol: string; label: string; rate: number }> = {
  // rate = multiplier applied to the EUR base price
  EUR: { symbol: "€", label: "EUR", rate: 1 },
  USD: { symbol: "$", label: "USD", rate: 1.08 },
  INR: { symbol: "₹", label: "INR", rate: 92 },
};

export const formatPrice = (eurBase: number, code: CurrencyCode) => {
  const c = currencies[code];
  const value = Math.round(eurBase * c.rate);
  return `${c.symbol}${value.toLocaleString()}`;
};
