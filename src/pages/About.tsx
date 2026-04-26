import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { useSettings } from "@/components/site/SettingsContext";
import { PageHeader } from "@/components/site/PageHeader";
import { images, links } from "@/lib/siteConfig";

const About = () => {
  const { t } = useSettings();
  const a = t.about;

  const refA = useRef<HTMLDivElement>(null);
  const { scrollYProgress: spA } = useScroll({ target: refA, offset: ["start end", "end start"] });
  const yA = useTransform(spA, [0, 1], [-80, 80]);

  const refB = useRef<HTMLDivElement>(null);
  const { scrollYProgress: spB } = useScroll({ target: refB, offset: ["start end", "end start"] });
  const yB = useTransform(spB, [0, 1], [80, -80]);

  const teamImages = [images.craft, images.botanicals, images.hero];

  return (
    <>
      <PageHeader
        kicker={a.kicker}
        title={<>{a.title} <span className="italic text-accent">{a.titleItalic}</span></>}
        sub={a.sub}
        image={images.craft}
      />

      {/* Section A */}
      <section ref={refA} className="relative py-32 md:py-48 overflow-hidden">
        <div className="container grid md:grid-cols-12 gap-12 md:gap-20 items-center">
          <div className="md:col-span-6 relative h-[500px] md:h-[680px] overflow-hidden rounded-sm">
            <motion.img
              src={images.botanicals} alt="Atelier" loading="lazy" style={{ y: yA, scale: 1.1 }}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-border/30" />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1 }}
            className="md:col-span-6"
          >
            <p className="text-xs tracking-[0.3em] uppercase text-accent mb-6">{a.sectionA.eyeline}</p>
            <h2 className="font-serif text-5xl md:text-6xl leading-[1.05] tracking-tight text-balance mb-8">
              {a.sectionA.title}
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed max-w-lg">{a.sectionA.body}</p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-surface py-32 md:py-40">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-px bg-border">
            {a.values.map((v, i) => (
              <motion.div
                key={v.n}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.7, delay: i * 0.1 }}
                className="bg-surface p-10 md:p-14 hover:bg-surface-elevated transition-colors duration-500 group"
              >
                <div className="flex items-baseline gap-6 mb-6">
                  <span className="font-serif text-2xl text-accent/60 group-hover:text-accent transition-colors">{v.n}</span>
                  <h3 className="font-serif text-3xl md:text-4xl">{v.t}</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed max-w-md">{v.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section B */}
      <section ref={refB} className="relative py-32 md:py-48 overflow-hidden">
        <div className="container grid md:grid-cols-12 gap-12 md:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1 }}
            className="md:col-span-6 order-2 md:order-1"
          >
            <p className="text-xs tracking-[0.3em] uppercase text-accent mb-6">{a.sectionB.eyeline}</p>
            <h2 className="font-serif text-5xl md:text-6xl leading-[1.05] tracking-tight text-balance mb-8">
              {a.sectionB.title}
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed max-w-lg">{a.sectionB.body}</p>
          </motion.div>
          <div className="md:col-span-6 order-1 md:order-2 relative h-[500px] md:h-[680px] overflow-hidden rounded-sm">
            <motion.img
              src={images.hero} alt="Materials" loading="lazy" style={{ y: yB, scale: 1.1 }}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-border/30" />
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-32 md:py-40 bg-surface">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8 }}
            className="max-w-2xl mb-20"
          >
            <p className="text-xs tracking-[0.3em] uppercase text-accent mb-6">{a.team.eyeline}</p>
            <h2 className="font-serif text-5xl md:text-6xl leading-[1.05] tracking-tight">{a.team.title}</h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-10">
            {a.team.members.map((m, i) => (
              <motion.div
                key={m.name}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.7, delay: i * 0.12 }}
                className="group"
              >
                <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-background mb-6">
                  <img
                    src={teamImages[i]} alt={m.name} loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-105 grayscale group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                </div>
                <h3 className="font-serif text-2xl">{m.name}</h3>
                <p className="text-sm tracking-widest uppercase text-muted-foreground mt-2">{m.role}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-24 text-center">
            <Link to={links.routes.contact} className="group inline-flex items-center gap-3 text-sm tracking-widest uppercase border-b border-foreground pb-1 hover:border-accent hover:text-accent transition-colors">
              {t.contact.kicker}
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
