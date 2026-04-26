import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useSettings } from "./SettingsContext";
import { images, links } from "@/lib/siteConfig";

export const Hero = () => {
  const { t } = useSettings();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -80]);

  return (
    <section ref={ref} id="top" className="relative h-[100vh] min-h-[700px] overflow-hidden">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <img src={images.hero} alt="Handmade candle" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/20 to-background" />
        <div className="absolute inset-0 glow-bg flicker" />
      </motion.div>

      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 h-full container flex flex-col justify-end pb-20 md:pb-28"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8 }}
          className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-6"
        >
          {t.hero.eyeline}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 1 }}
          className="font-serif text-6xl md:text-8xl lg:text-[9rem] leading-[0.95] tracking-tight text-balance max-w-5xl"
        >
          {t.hero.title}<br />
          <span className="italic text-accent">{t.hero.titleItalic}</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 1 }}
          className="mt-8 max-w-md text-muted-foreground text-base md:text-lg leading-relaxed"
        >
          {t.hero.sub}
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 1 }}
          className="mt-10 flex items-center gap-6"
        >
          <a href={`${links.routes.home}#collection`} className="group inline-flex items-center gap-3 text-sm tracking-widest uppercase border-b border-foreground pb-1 hover:border-accent hover:text-accent transition-colors">
            {t.hero.cta}
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3 text-[10px] tracking-[0.3em] uppercase text-muted-foreground"
      >
        {t.hero.scroll}
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }} className="h-10 w-px bg-gradient-to-b from-foreground/60 to-transparent" />
      </motion.div>
    </section>
  );
};
