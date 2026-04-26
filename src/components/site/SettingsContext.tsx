import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { translations, type Lang } from "@/lib/i18n";
import { type CurrencyCode } from "@/lib/siteConfig";

type Theme = "light" | "dark" | "system";

type Dict = typeof translations.en;
interface Ctx {
  theme: Theme;
  setTheme: (t: Theme) => void;
  lang: Lang;
  setLang: (l: Lang) => void;
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  t: Dict;
}

const SettingsContext = createContext<Ctx | null>(null);

export const SettingsProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setThemeState] = useState<Theme>(() => (localStorage.getItem("theme") as Theme) || "dark");
  const [lang, setLangState] = useState<Lang>(() => (localStorage.getItem("lang") as Lang) || "en");
  const [currency, setCurrencyState] = useState<CurrencyCode>(
    () => (localStorage.getItem("currency") as CurrencyCode) || "EUR"
  );

  useEffect(() => {
    const root = document.documentElement;
    const apply = (t: Theme) => {
      const resolved = t === "system"
        ? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
        : t;
      root.classList.toggle("dark", resolved === "dark");
    };
    apply(theme);
    if (theme === "system") {
      const mq = window.matchMedia("(prefers-color-scheme: dark)");
      const handler = () => apply("system");
      mq.addEventListener("change", handler);
      return () => mq.removeEventListener("change", handler);
    }
  }, [theme]);

  const setTheme = (t: Theme) => { setThemeState(t); localStorage.setItem("theme", t); };
  const setLang = (l: Lang) => { setLangState(l); localStorage.setItem("lang", l); };
  const setCurrency = (c: CurrencyCode) => { setCurrencyState(c); localStorage.setItem("currency", c); };

  return (
    <SettingsContext.Provider
      value={{ theme, setTheme, lang, setLang, currency, setCurrency, t: translations[lang] as Dict }}
    >
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings must be used inside SettingsProvider");
  return ctx;
};
