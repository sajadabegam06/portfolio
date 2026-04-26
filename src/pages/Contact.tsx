import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { useSettings } from "@/components/site/SettingsContext";
import { PageHeader } from "@/components/site/PageHeader";
import { toast } from "sonner";
import { images, links as siteLinks } from "@/lib/siteConfig";

const Contact = () => {
  const { t } = useSettings();
  const c = t.contact;
  const [sending, setSending] = useState(false);
  const [subject, setSubject] = useState<string>(c.form.subjectOptions[0]);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast.success(c.form.success);
      (e.target as HTMLFormElement).reset();
    }, 900);
  };

  const inputCls =
    "w-full bg-transparent border-0 border-b border-border focus:border-accent outline-none py-3 text-base placeholder:text-muted-foreground/60 transition-colors";

  return (
    <>
      <PageHeader
        kicker={c.kicker}
        title={<>{c.title} <span className="italic text-accent">{c.titleItalic}</span></>}
        sub={c.sub}
        image={images.craft}
      />

      <section className="py-24 md:py-36">
        <div className="container grid lg:grid-cols-12 gap-16 lg:gap-24">
          {/* Form */}
          <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-10"
          >
            <div className="grid sm:grid-cols-2 gap-10">
              <label className="block">
                <span className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground">{c.form.name}</span>
                <input required name="name" className={inputCls} />
              </label>
              <label className="block">
                <span className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground">{c.form.email}</span>
                <input required type="email" name="email" className={inputCls} />
              </label>
            </div>

            <label className="block">
              <span className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground">{c.form.subject}</span>
              <div className="flex flex-wrap gap-2 mt-3">
                {c.form.subjectOptions.map((opt) => (
                  <button
                    type="button"
                    key={opt}
                    onClick={() => setSubject(opt)}
                    className={`px-4 py-2 text-xs tracking-[0.2em] uppercase rounded-full border transition-all ${
                      subject === opt
                        ? "bg-foreground text-background border-foreground"
                        : "border-border text-muted-foreground hover:text-foreground hover:border-foreground"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
              <input type="hidden" name="subject" value={subject} />
            </label>

            <label className="block">
              <span className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground">{c.form.message}</span>
              <textarea required name="message" rows={5} className={inputCls + " resize-none"} />
            </label>

            <button
              type="submit"
              disabled={sending}
              className="group inline-flex items-center gap-3 bg-foreground text-background px-10 py-5 text-sm tracking-widest uppercase hover:bg-accent hover:text-accent-foreground transition-colors duration-500 rounded-sm disabled:opacity-60"
            >
              {sending ? c.form.sending : c.form.send}
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </button>
          </motion.form>

          {/* Info */}
          <motion.aside
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.15 }}
            className="lg:col-span-5 space-y-10 lg:border-l lg:border-border lg:pl-16"
          >
            {[
              { icon: MapPin, label: c.info.atelier, value: c.info.address },
              { icon: Clock, label: c.info.hours, value: c.info.hoursValue },
              { icon: Mail, label: c.info.reach, value: `${c.info.email}\n${c.info.phone}` },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label}>
                <div className="flex items-center gap-3 mb-3">
                  <Icon className="h-4 w-4 text-accent" />
                  <span className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground">{label}</span>
                </div>
                <p className="font-serif text-2xl leading-snug whitespace-pre-line">{value}</p>
              </div>
            ))}

            <div className="pt-8 border-t border-border flex items-center gap-6 text-xs tracking-[0.2em] uppercase text-muted-foreground">
              <a href={siteLinks.social.instagram} target="_blank" rel="noreferrer" className="hover:text-accent transition-colors">Instagram</a>
              <a href={siteLinks.social.pinterest} target="_blank" rel="noreferrer" className="hover:text-accent transition-colors">Pinterest</a>
              <a href={siteLinks.social.journal} className="hover:text-accent transition-colors">Journal</a>
            </div>
          </motion.aside>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="relative h-[400px] md:h-[500px] overflow-hidden bg-surface">
        <div className="absolute inset-0 grid grid-cols-8 grid-rows-6 opacity-30">
          {Array.from({ length: 48 }).map((_, i) => (
            <div key={i} className="border border-border" />
          ))}
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="inline-flex items-center justify-center h-14 w-14 rounded-full bg-accent shadow-glow mb-6">
              <MapPin className="h-6 w-6 text-accent-foreground" />
            </div>
            <p className="font-serif text-3xl md:text-4xl">Pune</p>
            <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mt-2">18.6298° N · 73.8987° E · Dighi</p>
          </div>
        </div>
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-background to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
      </section>
    </>
  );
};

export default Contact;
