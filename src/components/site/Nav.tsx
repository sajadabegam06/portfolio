import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Moon, Sun, Monitor, Globe, Menu, X, Coins } from "lucide-react";
import { useSettings } from "./SettingsContext";
import { links as siteLinks, currencies, type CurrencyCode } from "@/lib/siteConfig";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export const Nav = () => {
  const { theme, setTheme, lang, setLang, currency, setCurrency, t } = useSettings();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [location.pathname]);

  const navLinks = [
    { to: siteLinks.routes.home, label: t.nav.home },
    { to: siteLinks.routes.about, label: t.nav.about },
    { to: siteLinks.routes.gallery, label: t.nav.gallery },
    { to: siteLinks.routes.contact, label: t.nav.contact },
  ];

  const ThemeIcon = theme === "dark" ? Moon : theme === "light" ? Sun : Monitor;
  const currencyCodes = Object.keys(currencies) as CurrencyCode[];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled || open ? "backdrop-blur-xl bg-background/70 border-b border-border/50" : "bg-transparent"
      }`}
    >
      <div className="container flex items-center justify-between h-16 md:h-20">
        <Link to={siteLinks.routes.home} className="text-xl md:text-2xl tracking-wider">
          <span className="font-tan-pearl">Zen Aura</span><span className="text-accent font-serif">.</span>
        </Link>
        <nav className="hidden md:flex items-center gap-10 text-sm tracking-wide">
          {navLinks.map((l) => {
            const active = location.pathname === l.to;
            return (
              <Link
                key={l.to}
                to={l.to}
                className={`relative transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:bg-accent after:transition-all ${
                  active ? "text-foreground after:w-full" : "text-muted-foreground hover:text-foreground after:w-0 hover:after:w-full"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-1">
          {/* Currency */}
          <DropdownMenu>
            <DropdownMenuTrigger className="h-9 px-2 inline-flex items-center justify-center gap-1 rounded-full hover:bg-secondary transition-colors text-xs tracking-widest">
              <Coins className="h-4 w-4" />
              <span className="hidden sm:inline">{currency}</span>
              <span className="sr-only">{t.currency.label}</span>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-[10rem]">
              {currencyCodes.map((code) => (
                <DropdownMenuItem
                  key={code}
                  onClick={() => setCurrency(code)}
                  className={currency === code ? "text-accent" : ""}
                >
                  <span className="font-serif mr-2 w-4 text-center">{currencies[code].symbol}</span>
                  {currencies[code].label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Language */}
          <DropdownMenu>
            <DropdownMenuTrigger className="h-9 w-9 inline-flex items-center justify-center rounded-full hover:bg-secondary transition-colors">
              <Globe className="h-4 w-4" />
              <span className="sr-only">Language</span>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-[8rem]">
              <DropdownMenuItem onClick={() => setLang("en")} className={lang === "en" ? "text-accent" : ""}>English</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setLang("it")} className={lang === "it" ? "text-accent" : ""}>Italiano</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Theme */}
          <DropdownMenu>
            <DropdownMenuTrigger className="h-9 w-9 inline-flex items-center justify-center rounded-full hover:bg-secondary transition-colors">
              <ThemeIcon className="h-4 w-4" />
              <span className="sr-only">Theme</span>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-[8rem]">
              <DropdownMenuItem onClick={() => setTheme("light")} className={theme === "light" ? "text-accent" : ""}>
                <Sun className="h-4 w-4 mr-2" /> {t.theme.light}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTheme("dark")} className={theme === "dark" ? "text-accent" : ""}>
                <Moon className="h-4 w-4 mr-2" /> {t.theme.dark}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTheme("system")} className={theme === "system" ? "text-accent" : ""}>
                <Monitor className="h-4 w-4 mr-2" /> {t.theme.system}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden h-9 w-9 inline-flex items-center justify-center rounded-full hover:bg-secondary transition-colors"
            aria-label="Menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-border/50">
          <nav className="container py-6 flex flex-col gap-4">
            {navLinks.map((l) => (
              <Link key={l.to} to={l.to} className="text-lg font-serif tracking-wide hover:text-accent transition-colors">
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
