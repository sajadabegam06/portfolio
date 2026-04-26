import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SettingsProvider } from "@/components/site/SettingsContext";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { ScrollToTop } from "@/components/site/ScrollToTop";
import Index from "./pages/Index.tsx";
import About from "./pages/About.tsx";
import GalleryPage from "./pages/GalleryPage.tsx";
import Contact from "./pages/Contact.tsx";
import NotFound from "./pages/NotFound.tsx";
import Splash from "./pages/Splash.tsx";
import Welcome from "./pages/Welcome.tsx";
import WhoAmI from "./pages/WhoAmI.tsx";

const queryClient = new QueryClient();

const ZenAuraLayout = ({ children }: { children: React.ReactNode }) => (
  <div className="min-h-screen bg-background text-foreground">
    <Nav />
    <main>{children}</main>
    <Footer />
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <SettingsProvider>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Splash />} />
            <Route path="/welcome" element={<Welcome />} />
            <Route path="/who-am-i" element={<WhoAmI />} />
            <Route path="/home" element={<ZenAuraLayout><Index /></ZenAuraLayout>} />
            <Route path="/about" element={<ZenAuraLayout><About /></ZenAuraLayout>} />
            <Route path="/gallery" element={<ZenAuraLayout><GalleryPage /></ZenAuraLayout>} />
            <Route path="/contact" element={<ZenAuraLayout><Contact /></ZenAuraLayout>} />
            <Route path="*" element={<ZenAuraLayout><NotFound /></ZenAuraLayout>} />
          </Routes>
        </SettingsProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
