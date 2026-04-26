import { useSettings } from "./SettingsContext";

export const Footer = () => {
  const { t } = useSettings();
  return (
    <footer className="border-t border-border py-12">
      <div className="container flex flex-col md:flex-row items-center justify-between gap-4 text-xs tracking-widest uppercase text-muted-foreground">
        <div className="text-lg tracking-wider text-foreground normal-case">
          <span className="font-tan-pearl">Zen Aura</span><span className="text-accent font-serif">.</span>
        </div>
        <div>{t.footer.made}</div>
        <div>© {new Date().getFullYear()} Zen Aura — {t.footer.rights}</div>
      </div>
    </footer>
  );
};
