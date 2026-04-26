import { useSettings } from "./SettingsContext";

export const Marquee = () => {
  const { lang } = useSettings();
  const words = lang === "en"
    ? ["Crafting lights", "Coconut-soy wax", "50-hour burn", "Essential oils", "Hand poured", "Pune"]
    : ["Creare luci", "Cera cocco-soia", "50 ore", "Oli essenziali", "Colato a mano", "Pune"];
  const loop = [...words, ...words, ...words, ...words];
  return (
    <div className="relative py-10 border-y border-border overflow-hidden bg-surface">
      <div className="marquee flex gap-16 whitespace-nowrap w-max">
        {loop.map((w, i) => (
          <span key={i} className="font-serif italic text-3xl md:text-5xl text-muted-foreground flex items-center gap-16">
            {w} <span className="text-accent">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
};
