import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useSettings } from "./SettingsContext";
import { images } from "@/lib/siteConfig";

export const Story = () => {
  const { t } = useSettings();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], [-60, 80]);
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.05]);

  return (
    <section ref={ref} className="relative py-32 md:py-48 overflow-hidden">
      <div className="container grid md:grid-cols-12 gap-12 md:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1 }}
          className="md:col-span-6 order-2 md:order-1"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-accent mb-6">{t.story.eyeline}</p>
          <h2 className="font-serif text-5xl md:text-7xl leading-[1.05] tracking-tight text-balance mb-8">
            {t.story.title}
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed max-w-lg mb-12">{t.story.body}</p>
          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
            {[
              { v: t.story.stat1, l: t.story.stat1Label },
              { v: t.story.stat2, l: t.story.stat2Label },
              { v: t.story.stat3, l: t.story.stat3Label },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-serif text-3xl md:text-4xl text-accent">{s.v}</div>
                <div className="text-xs tracking-widest uppercase text-muted-foreground mt-2">{s.l}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="md:col-span-6 order-1 md:order-2 relative h-[500px] md:h-[700px] overflow-hidden rounded-sm">
          <motion.img
            src={images.botanicals} alt="Botanicals" loading="lazy"
            style={{ y: imgY, scale: imgScale }}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 ring-1 ring-inset ring-border/30" />
        </div>
      </div>
    </section>
  );
};
