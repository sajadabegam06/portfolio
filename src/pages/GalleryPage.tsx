import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useSettings } from "@/components/site/SettingsContext";
import { PageHeader } from "@/components/site/PageHeader";
import { images, formatPrice, links } from "@/lib/siteConfig";
import { productBasePricesEUR, type ProductKey } from "@/lib/i18n";

type Family = "warm" | "fresh" | "floral" | "smoky";

type Item = { key: ProductKey; img: string; family: Family; size: "sm" | "md" | "lg" };

const items: Item[] = [
  { key: "noir",    img: images.candles.noir,    family: "smoky",  size: "lg" },
  { key: "ivory",   img: images.candles.ivory,   family: "fresh",  size: "md" },
  { key: "amber",   img: images.candles.amber,   family: "warm",   size: "md" },
  { key: "verde",   img: images.candles.verde,   family: "fresh",  size: "lg" },
  { key: "luna",    img: images.candles.luna,    family: "floral", size: "md" },
  { key: "rosso",   img: images.candles.rosso,   family: "floral", size: "md" },
  { key: "fumo",    img: images.candles.fumo,    family: "smoky",  size: "md" },
  { key: "mare",    img: images.candles.mare,    family: "fresh",  size: "lg" },
  { key: "tabacco", img: images.candles.tabacco, family: "warm",   size: "md" },
  { key: "miele",   img: images.candles.miele,   family: "warm",   size: "md" },
  { key: "notte",   img: images.candles.notte,   family: "floral", size: "md" },
  { key: "bosco",   img: images.candles.bosco,   family: "smoky",  size: "lg" },
];

const GalleryPage = () => {
  const { t, currency } = useSettings();
  const g = t.galleryPage;
  const [filter, setFilter] = useState<"all" | Family>("all");

  const filters: { key: "all" | Family; label: string }[] = [
    { key: "all", label: g.filter.all },
    { key: "warm", label: g.filter.warm },
    { key: "fresh", label: g.filter.fresh },
    { key: "floral", label: g.filter.floral },
    { key: "smoky", label: g.filter.smoky },
  ];

  const visible = items.filter((i) => filter === "all" || i.family === filter);

  return (
    <>
      <PageHeader
        kicker={g.kicker}
        title={<>{g.title} <span className="italic text-accent">{g.titleItalic}</span></>}
        sub={g.sub}
        image={images.candles.noir}
      />

      <section className="py-20 md:py-28">
        <div className="container">
          {/* Filters */}
          <div className="flex flex-wrap items-center gap-2 md:gap-4 mb-16 pb-8 border-b border-border">
            {filters.map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`px-5 py-2 text-xs tracking-[0.2em] uppercase rounded-full border transition-all ${
                  filter === f.key
                    ? "bg-foreground text-background border-foreground"
                    : "border-border text-muted-foreground hover:text-foreground hover:border-foreground"
                }`}
              >
                {f.label}
              </button>
            ))}
            <span className="ml-auto text-xs tracking-[0.2em] uppercase text-muted-foreground">
              {String(visible.length).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </span>
          </div>

          {/* Asymmetric grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 auto-rows-[280px] md:auto-rows-[360px]">
            {visible.map((item, i) => {
              const tx = g.items[item.key];
              const price = formatPrice(productBasePricesEUR[item.key], currency);
              return (
                <motion.div
                  key={item.key}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: (i % 6) * 0.06 }}
                  className={`group relative overflow-hidden rounded-sm bg-surface ${
                    item.size === "lg" ? "md:row-span-2" : ""
                  }`}
                >
                  <img
                    src={item.img} alt={tx.name} loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <div className="absolute top-5 left-5 text-[10px] tracking-[0.3em] uppercase text-white/60">
                    {item.family}
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 text-white">
                    <div className="flex items-baseline justify-between gap-4 mb-1">
                      <h3 className="font-serif text-3xl md:text-4xl">{tx.name}</h3>
                      <span className="font-serif text-lg text-white/80">{price}</span>
                    </div>
                    <p className="text-sm text-white/70 max-h-0 overflow-hidden group-hover:max-h-20 transition-all duration-500">
                      {tx.notes}
                    </p>
                    <div className="mt-3 h-px w-10 bg-accent transition-all duration-500 group-hover:w-20" />
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-24 text-center">
            <Link to={links.routes.contact} className="group inline-flex items-center gap-3 text-sm tracking-widest uppercase border-b border-foreground pb-1 hover:border-accent hover:text-accent transition-colors">
              {g.cta}
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default GalleryPage;
