import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useSettings } from "./SettingsContext";
import { images } from "@/lib/siteConfig";

export const Craft = () => {
  const { t } = useSettings();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.15, 0.35, 0.35, 0.15]);

  return (
    <section id="craft" ref={ref} className="relative py-32 md:py-48 bg-surface overflow-hidden">
      <motion.div style={{ y: bgY, opacity: bgOpacity }} className="absolute inset-0 pointer-events-none">
        <img src={images.craft} alt="" className="w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-surface/60" />
      </motion.div>

      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 1 }}
          className="max-w-2xl mb-20 md:mb-32"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-accent mb-6">{t.craft.eyeline}</p>
          <h2 className="font-serif text-5xl md:text-7xl leading-[1.05] tracking-tight text-balance">
            {t.craft.title}
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-px bg-border">
          {t.craft.steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: i * 0.15 }}
              className="group bg-surface p-10 md:p-12 hover:bg-surface-elevated transition-colors duration-500"
            >
              <div className="font-serif text-6xl md:text-7xl text-accent/40 group-hover:text-accent transition-colors duration-500 mb-8">
                {s.n}
              </div>
              <h3 className="font-serif text-2xl md:text-3xl mb-4">{s.t}</h3>
              <p className="text-muted-foreground leading-relaxed">{s.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
