import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, Flame } from "lucide-react";
import { links } from "@/lib/siteConfig";

const Welcome = () => {
  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-center px-6 py-20 relative overflow-hidden"
      style={{ backgroundColor: "#FFF4EA", color: "#0a0a0a" }}
    >
      {/* subtle ambient glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(circle at 50% 30%, rgba(243,202,77,0.25), transparent 60%)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative max-w-4xl mx-auto text-center"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="flex justify-center mb-10"
        >
          <Flame className="w-8 h-8 text-amber-700" strokeWidth={1.2} />
        </motion.div>

        <h1
          className="font-serif italic text-3xl md:text-5xl lg:text-6xl leading-tight text-balance"
          style={{ color: "#0a0a0a" }}
        >
          “Look at how a single candle can both defy and define the darkness.”
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-8 text-sm tracking-[0.3em] uppercase text-black/60"
        >
          ― Anne Frank
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-16 flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center"
        >
          <Link
            to={links.routes.whoAmI}
            className="group inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-black bg-transparent text-black hover:bg-black hover:text-[#FFF4EA] transition-all duration-300 font-serif text-lg"
          >
            Who Am I
            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Link>
          <Link
            to={links.routes.home}
            className="group inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-black bg-black text-[#FFF4EA] hover:bg-transparent hover:text-black transition-all duration-300 font-serif text-lg"
          >
            What I Do
            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Welcome;