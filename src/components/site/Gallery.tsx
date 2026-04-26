import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useSettings } from "./SettingsContext";
import { images, formatPrice } from "@/lib/siteConfig";
import { productBasePricesEUR } from "@/lib/i18n";

const imgs = [
  images.candles.noir,
  images.candles.ivory,
  images.candles.amber,
  images.candles.verde,
  images.candles.luna,
  images.botanicals,
];

export const Gallery = () => {
  const { t, currency } = useSettings();
  const items = t.gallery.items;
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({ target: ref });
  const x = useTransform(scrollYProgress, [0, 1], ["2%", "-72%"]);

  return (
    <section id="collection" ref={ref} className="relative h-[400vh] bg-background">
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        <div className="container mb-10 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8 }}
          >
            <p className="text-xs tracking-[0.3em] uppercase text-accent mb-4">{t.gallery.eyeline}</p>
            <div className="flex items-end justify-between gap-6 flex-wrap">
              <h2 className="font-serif text-5xl md:text-7xl leading-[1.05] tracking-tight">
                {t.gallery.title} <span className="italic text-accent">{t.gallery.titleItalic}</span>
              </h2>
              <p className="text-sm tracking-widest uppercase text-muted-foreground">{t.gallery.sub}</p>
            </div>
          </motion.div>
        </div>

        <motion.div style={{ x }} className="flex gap-6 md:gap-10 pl-6 md:pl-16 will-change-transform">
          {items.map((item, i) => {
            const price = formatPrice(productBasePricesEUR[item.key], currency);
            return (
              <div
                key={item.key}
                className="group relative shrink-0 w-[78vw] sm:w-[60vw] md:w-[40vw] lg:w-[32vw] aspect-[3/4] overflow-hidden rounded-sm bg-surface"
              >
                <img
                  src={imgs[i % imgs.length]} alt={item.name} loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-end text-white">
                  <div className="flex items-baseline justify-between gap-4 mb-2">
                    <h3 className="font-serif text-4xl md:text-5xl">{item.name}</h3>
                    <span className="font-serif text-xl text-white/80">{price}</span>
                  </div>
                  <p className="text-sm text-white/70 tracking-wide">{item.notes}</p>
                  <div className="mt-4 h-px w-12 bg-accent transition-all duration-500 group-hover:w-24" />
                </div>
                <div className="absolute top-6 left-6 text-[10px] tracking-[0.3em] text-white/60">
                  0{i + 1} / 0{items.length}
                </div>
              </div>
            );
          })}
          <div className="shrink-0 w-[20vw]" />
        </motion.div>
      </div>
    </section>
  );
};
