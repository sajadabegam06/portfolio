import { Link } from "react-router-dom";
import { ArrowLeft, MapPin, Instagram, Linkedin, Download, Sparkles } from "lucide-react";
import { images, links } from "@/lib/siteConfig";

const banner = images.banner;
const avatar = images.avatar;

const skills = [
  "Operational Management",
  "Digital Marketing",
  "Data Analysis with Excel",
  "Interpersonal Communication",
  "Creative Problem Solving",
  "Adaptability in Dynamic Environments",
  "Managing End-to-End Business Operations",
  "Organising Events and Workshops",
];

const experience = [
  {
    role: "Founder | Zen Aura",
    period: "2024 – Present · Pune, India",
    active: true,
    points: [
      "Founded and managed Zen Aura, a small-scale home décor brand specialising in candles, macramé, and handcrafted décor products.",
      "Designed and promoted creative products through social media and digital platforms, increasing brand visibility and customer engagement.",
      "Managed end-to-end business operations, including customer service, sales, and promotional activities, ensuring smooth business execution.",
      "Built hands-on experience in branding, marketing, product presentation, and creative design, strengthening entrepreneurial and business management skills.",
    ],
  },
  {
    role: "Operations Executive | Mulberry Garden House",
    period: "2022 - 2024 · Pune, India",
    active: false,
    points: [
      "Managed daily store operations, including sales, inventory control, and customer handling, ensuring smooth workflow and consistent service delivery.",
      "Monitored stock levels and coordinated timely replenishment, reducing inventory gaps and maintaining accurate records.",
      "Recorded expenses, purchases, and financial transactions with high accuracy, supporting better financial tracking and reporting.",
      "Coordinated with suppliers and managed procurement activities, helping maintain uninterrupted operations and efficient material flow.",
      "Organised sales, inventory, and expense documentation for reporting and decision-making, improving operational transparency.",
    ],
  },
];

const education = [
  { date: "2017 – 2019", title: "CBSE", subtitle: "Kendriya Vidyalaya B.E.G" },
  { date: "2019 – 2022", title: "Bachelor's of Commerce", subtitle: "Savitribai Phule Pune University" },
];

const featured = [
  {
    title: "Zen Aura — Handmade Candles",
    roles: ["Brand Design", "Product"],
    image: images.whoAmI.tinCandle,
    alt: "Zen Aura handmade tin candle product",
  },
  {
    title: "Candle Art Storytelling Series",
    roles: ["Craft", "Home Décor"],
    image: images.whoAmI.bookCandle,
    alt: "Handcrafted decor candle styled with flowers and a book",
  },
  {
    title: "Mulberry Garden House Collection",
    roles: ["Plants", "Material Study"],
    image: images.whoAmI.mulberryStall,
    alt: "Handmade decor and material display at Mulberry Garden House",
  },
  {
    title: "Festival Pop-up Experience",
    roles: ["Events", "Retail"],
    image: images.whoAmI.eventStall,
    alt: "Festival pop-up stall experience with Zen Aura products",
  },
];

const caseStudies = [
  { name: "Building Zen Aura from a kitchen to exports" },
  { name: "Hand-poured candle production system" },
];

const sideProjects = [
  { name: "Workshop series — Pune", coming: false },
  { name: "Subscription scent box", coming: true },
];

const WhoAmI = () => {
  return (
    <div className="min-h-screen w-full" style={{ backgroundColor: "#FFF4EA", color: "#0a0a0a" }}>
      {/* Top promo strip */}
      <div className="w-full bg-black text-[#FFF4EA] text-sm py-3 px-4 text-center font-serif">
        Flat 10% Off to all first-time customers at Zen Aura. →
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-7">
        {/* Back button */}
        <div className="border-x border-black/10">
          <div className="flex items-center justify-between px-4 sm:px-7 py-4">
            <Link
              to={links.routes.welcome}
              className="inline-flex items-center gap-2 border-2 border-black text-black hover:bg-black hover:text-[#FFF4EA] transition-all duration-150 px-5 py-2 font-serif"
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </Link>
            <Link
              to={links.routes.home}
              className="text-sm font-serif underline-offset-4 hover:underline"
            >
              View Zen Aura →
            </Link>
          </div>
        </div>

        {/* Banner */}
        <div className="border-x border-black/10">
          <div className="w-full h-56 sm:h-72 overflow-hidden">
            <img
              src={banner}
              alt="Misty mountains with autumn maple leaves"
              className="w-full h-full object-cover"
              loading="lazy"
              width={1920}
              height={640}
            />
          </div>

          {/* Profile header */}
          <div className="relative flex flex-col xs:flex-row items-center xs:items-start justify-between max-w-3xl mx-auto gap-6 px-4 sm:px-7 pt-20 pb-10">
            <div className="absolute top-0 left-1/2 xs:left-7 -translate-x-1/2 xs:translate-x-0 -translate-y-1/2">
              <div className="relative">
                <img
                  src={avatar}
                  alt="Sajada Begam"
                  className="w-32 h-32 sm:w-36 sm:h-36 rounded-full border-4 border-[#FFF4EA] object-cover"
                  width={512}
                  height={512}
                />
                <span className="absolute bottom-3 right-4 w-4 h-4 bg-green-500 border-2 border-[#FFF4EA] rounded-full" />
              </div>
            </div>

            <div className="flex flex-col gap-2 items-center text-center xs:items-start xs:text-left mt-4 xs:mt-0">
              <h1 className="font-serif text-3xl sm:text-4xl">Sajada Begam</h1>
              <p className="text-violet-700 font-medium">
                Ideator, Designer and Founder of <span className="font-tan-pearl">Zen Aura</span>
              </p>
              <div className="flex items-center gap-2 text-black/70">
                <MapPin className="w-4 h-4" />
                <p>Pune, Maharashtra, India</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <a href={links.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="p-3 hover:bg-black/5 border border-black/15 rounded-full">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href={links.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="p-3 hover:bg-black/5 border border-black/15 rounded-full">
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="mailto:sajada.ans0002@gmail.com"
                className="inline-flex items-center gap-2 bg-black text-[#FFF4EA] px-5 py-3 rounded-full font-serif hover:bg-black/85"
              >
                <Sparkles className="w-4 h-4" /> Get in touch
              </a>
            </div>
          </div>
        </div>

        {/* About */}
        <section className="border-x border-black/10">
          <div className="max-w-3xl mx-auto px-4 sm:px-7 py-12 sm:py-20 flex flex-col gap-10">
            <div className="flex flex-col gap-4">
              <p className="text-sm tracking-[2px] uppercase font-medium">About Me</p>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-[32px] leading-snug">
                Hey there. I'm Sajada — Founder of <span className="border-b-2 border-black">Zen Aura</span> based in Pune, India,
                currently{" "}
                <span className="bg-[linear-gradient(90deg,rgba(243,202,77,0.5)_0%,rgba(243,202,77,0.05)_100%)] px-1">
                  crafting home décor products,
                </span>{" "}
                home-made candles and actively looking for collaborations.
              </h2>
              <p className="text-black/60 font-normal">
                Previously at Mulberry Garden House.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <p className="text-sm uppercase tracking-wider font-medium">Skills</p>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {skills.map((s) => (
                  <span
                    key={s}
                    className="py-1.5 px-3 rounded-lg border border-black/15 text-xs sm:text-sm font-medium"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Featured work */}
        <section className="border-x border-black/10">
          <div className="max-w-3xl mx-auto px-4 sm:px-7 py-10 flex flex-col xs:flex-row gap-5 items-center justify-between">
            <p className="text-sm tracking-[2px] uppercase font-medium">My Resume in One Click!</p>
            <a
              href={links.external.resumeDownload}
              className="inline-flex items-center gap-2 border-2 border-black px-5 py-3 hover:bg-black hover:text-[#FFF4EA] transition-all duration-150 font-serif"
            >
              <Download className="w-4 h-4" /> Download
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-black/10">
            {featured.map((value, i) => {
              const right = i % 2 === 1;
              return (
                <div
                  key={value.title}
                  className={`group flex flex-col gap-4 p-5 sm:p-7 ${right ? "md:border-l md:border-black/10" : ""}`}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-black/5">
                    <img
                      src={value.image}
                      alt={value.alt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-col gap-1 px-1">
                    <h4 className="font-serif text-xl">{value.title}</h4>
                    <p className="text-black/60 text-sm">{value.roles.join(", ")}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Experience */}
        <section className="border-x border-black/10">
          <div className="max-w-3xl mx-auto px-4 sm:px-7 py-10">
            <p className="text-sm tracking-[2px] uppercase font-medium">Experience</p>
          </div>
          <div className="border-t border-black/10">
            <div className="max-w-3xl mx-auto px-4 sm:px-7 py-10 sm:py-16 flex flex-col">
              {experience.map((exp) => (
                <div
                  key={exp.role}
                  className="flex flex-col gap-5 border-dashed border-b border-black/15 last:border-b-0 pt-8 pb-8 first:pt-0 last:pb-0"
                >
                  <Sparkles className="w-6 h-6 text-amber-700" strokeWidth={1.2} />
                  <div className="flex flex-wrap gap-4 items-center justify-between">
                    <h5 className="font-serif text-xl">{exp.role}</h5>
                    <div className="flex items-center gap-2.5 border border-black/15 rounded-lg py-1.5 px-3">
                      <span className={`w-3 h-2 rounded-sm ${exp.active ? "bg-black" : "bg-black/15"}`} />
                      <p className="text-sm">{exp.period}</p>
                    </div>
                  </div>
                  <ul className="flex flex-col gap-2">
                    {exp.points.map((p) => (
                      <li key={p} className="flex items-start gap-2 text-black/70">
                        <span className="mt-2 inline-block w-1.5 h-1.5 rounded-full bg-black/40" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="border-x border-black/10">
          <div className="max-w-3xl mx-auto px-4 sm:px-7 py-10">
            <p className="text-sm tracking-[2px] uppercase font-medium">Education</p>
          </div>
          <div className="border-t border-black/10">
            <div className="relative max-w-3xl mx-auto px-4 sm:px-0 py-10">
              <div className="hidden sm:flex absolute left-[15.9rem] top-0 bottom-0 w-px bg-black/10" />
              {education.map((item, idx) => (
                <div
                  key={item.title}
                  className={`relative flex flex-col sm:flex-row sm:items-start gap-4 ${
                    idx !== education.length - 1 ? "mb-10 sm:mb-16" : ""
                  }`}
                >
                  <div className="relative pl-8 sm:pl-0 sm:w-64 sm:text-right sm:pr-16">
                    <p className="text-base">{item.date}</p>
                    <div className="absolute left-1.5 sm:left-auto sm:-right-3 top-0 z-10 p-1.5 border border-black/15 rounded-full bg-[#FFF4EA]">
                      <div className="w-3 h-3 bg-black rounded-full" />
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 flex-1 sm:pl-16 ml-2 sm:ml-0">
                    <h5 className="font-serif text-xl">{item.title}</h5>
                    <p className="text-black/70">{item.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Project overview */}
        <section className="border-x border-black/10">
          <div className="max-w-3xl mx-auto px-4 sm:px-7 py-10 sm:py-16 flex flex-col gap-12">
            <div className="flex flex-col xs:flex-row items-start gap-5 xs:gap-10">
              <p className="xs:w-56 text-sm tracking-[2px] uppercase font-medium">Case Studies</p>
              <div className="flex flex-col gap-3">
                {caseStudies.map((c) => (
                  <a key={c.name} href="#" className="group flex items-center gap-2">
                    <h4 className="font-serif text-lg">{c.name}</h4>
                    <span className="group-hover:translate-x-1.5 transition-transform">↗</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="flex flex-col xs:flex-row items-start gap-5 xs:gap-10">
              <p className="xs:w-56 text-sm tracking-[2px] uppercase font-medium">Side Projects</p>
              <div className="flex flex-col gap-3">
                {sideProjects.map((s) => (
                  <div key={s.name} className="group flex flex-wrap items-center gap-2">
                    <h4 className={`font-serif text-lg ${s.coming ? "text-black/40" : ""}`}>
                      {s.name}
                    </h4>
                    {s.coming ? (
                      <span className="py-1 px-3 bg-black/5 rounded-lg text-xs text-black/50">
                        Coming Soon
                      </span>
                    ) : (
                      <span className="group-hover:translate-x-1.5 transition-transform">↗</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <div className="border-x border-y border-black/10">
          <div className="max-w-3xl mx-auto px-4 sm:px-7 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-black/60">© {new Date().getFullYear()} Sajada Begam · Zen Aura</p>
            <Link to={links.routes.home} className="text-sm font-serif underline-offset-4 hover:underline">
              Explore Zen Aura →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhoAmI;