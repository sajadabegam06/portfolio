import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { useSettings } from "./SettingsContext";
import { images, links } from "@/lib/siteConfig";

export const CTA = () => {
  const { t } = useSettings();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.2, 1]);

  return (
    <section id="contact" ref={ref} className="relative py-40 md:py-56 overflow-hidden">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <img src={images.hero} alt="" className="w-full h-full object-cover opacity-40" loading="lazy" />
        <div className="absolute inset-0 bg-background/70" />
        <div className="absolute inset-0 glow-bg" />
      </motion.div>

      <div className="container relative z-10 text-center max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
          className="text-xs tracking-[0.3em] uppercase text-accent mb-8"
        >
          {t.cta.eyeline}
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 1, delay: 0.1 }}
          className="font-serif text-6xl md:text-8xl lg:text-9xl leading-[0.95] tracking-tight text-balance"
        >
          {t.cta.title} <span className="italic text-accent">{t.cta.titleItalic}</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-10 text-muted-foreground text-lg max-w-xl mx-auto"
        >
          {t.cta.sub}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-14 flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <Link to={links.external.shop} className="group inline-flex items-center gap-3 bg-foreground text-background px-10 py-5 text-sm tracking-widest uppercase hover:bg-accent hover:text-accent-foreground transition-colors duration-500 rounded-sm">
            {t.cta.button}
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
          <Link to={links.external.customOrders} className="text-sm tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors underline underline-offset-4 decoration-border">
            {t.cta.secondary}
          </Link>
        </motion.div>
      </div>
    </section>
  );
};
