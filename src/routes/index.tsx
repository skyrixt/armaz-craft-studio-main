import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Flame,
  Scissors,
  Zap,
  Globe2,
  Boxes,
  Layers,
  Eye,
  X,
  Handshake,
  Sparkles,
  Factory,
  ShieldCheck,
  Truck,
  Leaf,
  Clock3,
  MessageSquareQuote,
} from "lucide-react";
import heroImage from "@/assets/hero-factory.jpg";
import animeJersey from "@/assets/anime-jersey.jpg";
import y2k from "@/assets/y2k.jpg";
import jacketsImage from "@/assets/leathere jacket.jpg";
import Fusion from "@/assets/Fusion.jpg";
import sourcingImage from "@/assets/fabric sorucing.webp";
import planningImage from "@/assets/planning.jpg";
import printingImage from "@/assets/printing and embroidery.jpg";
import sewImage from "@/assets/cutting and sewing.jpg";
import packagingImage from "@/assets/person-packing-clothes-into-cardboard-box-for-shipping-orders-free-photo.jpg";
import deliveryImage from "@/assets/delivery.jpg";
import { Marquee } from "@/components/site/Marquee";
import { Reveal } from "@/components/site/Reveal";
import { STATS, TESTIMONIALS, whatsappLink } from "@/lib/site";

const title = "Armaz Apparel | Low MOQ Streetwear & Apparel Manufacturer";
const description =
  "All-in-one apparel manufacturing in Pakistan: streetwear factory, custom anime jerseys, Y2K apparel, punk clothing supplier. MOQ 30 pieces, samples provided, 10-15 day turnover.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      {
        name: "keywords",
        content:
          "Y2K apparel manufacturing, streetwear factory Pakistan, low MOQ clothing manufacturer, custom anime jerseys, punk clothing supplier",
      },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const badges = [
  { icon: Flame, label: "MOQ: 30 Pieces" },
  { icon: Scissors, label: "Pre-Production Samples" },
  { icon: Zap, label: "10–15 Day Turnaround" },
];

const pipeline = [
  {
    id: "fabric-sourcing",
    title: "Fabric Sourcing",
    description:
      "Premium woven and knitted textiles selected for hand-feel, durability, drape, and color consistency.",
    image: sourcingImage,
    imageLabel: "Fabric sourcing",
    keywords: [
      "Polyester",
      "Irish Cotton",
      "Combed Cotton",
      "Cotton Blends",
      "Mesh",
      "Rib Knit",
      "French Terry",
      "Fleece",
      "Denim",
      "Spandex blends",
    ],
    detail:
      "We source the right material for every product—polyester in various GSMs, premium Irish cotton, combed cotton, cotton blends, mesh, rib-knit, French terry, fleece, denim, twill, satin, and stretch fabrics for sportswear and streetwear. We match quality, feel, weight, and finish to your design brief and can request lab dips, swatches, and mill references before production begins.",
  },
  {
    id: "custom-designing",
    title: "Custom Designing",
    description:
      "Brand-led concept development, technical sketches, and trend-forward styling built around your collection.",
    image: planningImage,
    imageLabel: "Design studio",
    keywords: [
      "Illustrator files",
      "Jersey design",
      "Patchwork",
      "Trend forecasting",
      "Tech packs",
      "Silhouette design",
      "Artwork setup",
      "Brand development",
    ],
    detail:
      "Our design support covers illustrator artwork setup, jersey and sportswear concepts, patchwork design, print placement, trend-led styling, mockups, and full technical development for modern collections. We help shape fits, graphics, layout planning, trims, and finishing details so your product feels current, premium, and aligned with market demand.",
  },
  {
    id: "printing-embroidery",
    title: "Printing & Embroidery",
    description:
      "High-definition decoration for cotton, blends, knits, and performance fabrics with production-ready finish quality.",
    image: printingImage,
    imageLabel: "Print lab",
    keywords: [
      "Sublimation",
      "DTF",
      "Screen Printing",
      "Embroidery",
      "Automatic embroidery",
      "Puff print",
      "High-density print",
      "300 DPI artwork",
      "Fabric decoration",
    ],
    detail:
      "We handle all major garment decoration methods including sublimation, DTF, screen printing, direct print, high-density print, puff print, and automatic and manual embroidery. Every file is reviewed for production quality with high-resolution 300 DPI output, precise color matching, clean registration, and durable finishing for apparel, uniforms, jerseys, and custom streetwear.",
  },
  {
    id: "cut-sew",
    title: "Cut & Sew",
    description:
      "Precise pattern execution, garment assembly, and finish work across structured and fashion-driven pieces.",
    image: sewImage,
    imageLabel: "Cut & sew",
    keywords: [
      "1000+ patterns",
      "Sized templates",
      "Computerized sewing",
      "Hand sewing",
      "Hemming",
      "Sleeve construction",
      "Accurate cutting",
      "0.5 inch hem allowance",
      "Precision finish",
    ],
    detail:
      "Our production floor works from more than 1000 article templates and size sets, with a wide range of sewing techniques from computerized machine finishing to handwork, hemming, sleeve insertion, neckline construction, patch attachment, and detailed finishing. Cutting is done with precision, including 0.5 inch hem allowance and exact seam tolerances, to maintain consistency, sizing accuracy, and premium construction across every batch.",
  },
  {
    id: "packaging",
    title: "Packaging",
    description:
      "Provide your own packaging, and we'll pack your finished apparel for you, ready for retail or distribution.",
    image: packagingImage,
    imageLabel: "Packaging",
    keywords: ["Your own packaging", "Apparel packing", "Retail-ready", "Ready for dispatch"],
    detail:
      "Just provide the packaging you want to use, and our team will pack your finished apparel for you. We prepare every piece for retail or distribution using your own packaging.",
  },
  {
    id: "global-delivery",
    title: "Global Delivery",
    description:
      "Final shipment coordination, inspection, and dispatch support for domestic and export orders.",
    image: deliveryImage,
    imageLabel: "Dispatch",
    keywords: [
      "Door-to-door",
      "Export shipment",
      "Checked before dispatch",
      "Client-borne freight",
      "Logistics support",
      "Packaging dispatch",
    ],
    detail:
      "We provide end-of-line dispatch handling for ready-to-ship goods, including final inspection, packing, labeling, and export coordination. Door-to-door delivery is available, and shipping expenses are borne by the client as per the agreed logistics plan and destination requirements.",
  },
];

const why = [
  {
    icon: Handshake,
    title: "Low-MOQ friendly from day one",
    body: "We design for emerging labels, small-batch launches, and fast-moving capsule collections without forcing large minimums.",
    bullets: ["30-piece MOQ", "Sample-first production", "Client-friendly communication"],
  },
  {
    icon: Sparkles,
    title: "Trend-led design thinking",
    body: "We keep pace with what sells now—punk, Y2K, oversized essentials, statement graphics, and fresh streetwear silhouettes.",
    bullets: [
      "Punk & Y2K specialists",
      "Reference-based recreation",
      "Modern streetwear execution",
    ],
  },
  {
    icon: Factory,
    title: "A complete production pipeline",
    body: "From fabric sourcing to packaging and dispatch, every step is managed in one place to reduce friction and delays.",
    bullets: ["Fabric sourcing", "Printing & embroidery", "Cut & sew", "Packaging & delivery"],
  },
  {
    icon: ShieldCheck,
    title: "32 years of hard-won expertise",
    body: "Long-term manufacturing experience helps us navigate fit, finish, quality control, and export requirements with fewer surprises.",
    bullets: [
      "Export-grade consistency",
      "Production problem solving",
      "Smarter commercial decisions",
    ],
  },
  {
    icon: Truck,
    title: "Worldwide shipping capability",
    body: "We support international brands with dispatch planning, labeling, and shipping coordination built for global supply chains.",
    bullets: [
      "Global delivery support",
      "Documentation-ready dispatch",
      "Reliable export workflow",
    ],
  },
  {
    icon: Leaf,
    title: "Sustainable and practical production",
    body: "We focus on efficient production planning and responsible material choices that protect quality while reducing waste.",
    bullets: ["Efficient cut planning", "Eco-minded materials", "Smart packaging"],
  },
];

const dropCards = [
  { src: animeJersey, label: "Viral Anime & E-Sports Jerseys", meta: "All-over sublimation" },
  { src: y2k, label: "Y2K & Gen-Z StreetWear Sets", meta: "Mesh, Rugged Denim, Jerseys" },
  {
    src: Fusion,
    label: "Cultural Fusion",
    meta: "Urdu Calligraphy & Patchwork Service • Contemporary Appliqué Manufacturing • Irish Cotton Fusion Apparel Production",
  },
  { src: jacketsImage, label: "Leather Jackets", meta: "Custom outerwear production" },
];

function Home() {
  const [active, setActive] = useState<string | null>(null);
  const current = pipeline.find((step) => step.id === active) ?? null;

  return (
    <>
      <section className="relative isolate overflow-hidden">
        <img
          src={heroImage}
          alt="Models wearing oversized custom hoodies and baggy cargo pants under neon lighting"
          width={1600}
          height={1100}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 -z-20 size-full object-cover"
        />
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "linear-gradient(to right, color-mix(in oklab, var(--background) 94%, transparent), color-mix(in oklab, var(--background) 55%, transparent))",
          }}
        />

        <div className="container-site flex min-h-[80svh] flex-col justify-center pt-24 pb-12 sm:py-32 md:min-h-[92svh] md:py-40">
          <div className="max-w-3xl">
            <p className="eyebrow animate-fade-in">Karachi · Garment Manufacturers</p>
            <h1 className="brutal-heading animate-fade-in mt-4 text-3xl leading-tight sm:mt-5 sm:text-5xl lg:text-7xl">
              <span className="sm:hidden">
                Your Vision <span className="text-neon-gradient">Manufactured.</span>
              </span>
              <span className="hidden sm:inline">
                Your Vision <span className="text-neon-gradient">Manufactured.</span> The Ultimate
                All-In-One Apparel Pipeline.
              </span>
            </h1>
            <p className="animate-fade-in mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg">
              Custom apparel from fabric sourcing to worldwide delivery. Launch with a 30-piece MOQ
              and a 10–15 day production turnaround.
            </p>

            <ul className="animate-fade-in mt-5 flex flex-wrap gap-2 sm:mt-8 sm:gap-3">
              {badges.map((badge) => (
                <li
                  key={badge.label}
                  className="glass-card flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.6rem] font-extrabold uppercase tracking-widest text-foreground sm:gap-2 sm:px-4 sm:py-2 sm:text-[0.68rem]"
                >
                  <badge.icon className="size-3.5 shrink-0 text-ink sm:size-4" />
                  {badge.label}
                </li>
              ))}
            </ul>

            <div className="animate-fade-in mt-6 flex flex-col gap-2.5 sm:mt-10 sm:flex-row sm:gap-3">
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3 text-xs font-extrabold uppercase tracking-widest text-ink-foreground shadow-neon transition-transform duration-200 hover:-translate-y-0.5 sm:px-7 sm:py-4 sm:text-sm"
                style={{ background: "var(--gradient-ink)" }}
              >
                Explore Services Catalog
                <ArrowRight className="size-4" />
              </Link>
              <Link
                to="/incubator"
                className="inline-flex items-center justify-center gap-2 rounded-sm px-4 py-2 text-xs font-extrabold uppercase tracking-widest text-foreground transition-colors hover:text-ink sm:border sm:border-border sm:px-7 sm:py-4 sm:text-sm sm:hover:bg-surface"
              >
                Start Your Brand
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Marquee items={STATS} />

      <section className="light-section bg-white py-12 text-foreground sm:py-16 md:py-28">
        <div className="container-site">
          <Reveal>
            <p className="eyebrow">The All-In-One Pipeline</p>
            <h2 className="brutal-heading mt-4 max-w-2xl text-2xl sm:text-4xl">
              Six stages. One factory. Zero handoffs.
            </h2>
          </Reveal>

          <ol className="relative mt-7 grid grid-cols-2 items-stretch gap-3 sm:mt-14 sm:gap-8 lg:grid-cols-6 lg:gap-4">
            <span
              className="absolute left-0 top-6 hidden h-px w-full bg-border lg:block"
              aria-hidden="true"
            />
            {pipeline.map((step, i) => (
              <Reveal key={step.title} delay={i * 90} className="relative h-full">
                <li className="list-none h-full">
                  <button
                    type="button"
                    onClick={() => setActive(step.id)}
                    className="group block h-full w-full overflow-hidden rounded-sm border border-border bg-transparent text-left transition-all duration-300 hover:-translate-y-1.5 hover:border-ink hover:shadow-lift"
                  >
                    <article className="glass-card flex h-full flex-col overflow-hidden">
                      <div className="relative aspect-square overflow-hidden border-b border-border bg-surface-2 sm:aspect-[4/3]">
                        <img
                          src={step.image}
                          alt={step.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                        <span
                          className="absolute left-2 top-2 grid size-9 place-items-center rounded-sm font-display text-sm font-extrabold text-ink-foreground shadow-ink transition-transform duration-300 group-hover:scale-105 sm:left-4 sm:top-4 sm:size-12 sm:text-lg"
                          style={{ background: "var(--gradient-ink)" }}
                        >
                          {i + 1}
                        </span>
                      </div>
                      <div className="flex flex-1 flex-col p-3 sm:p-5">
                        <h3 className="text-xs uppercase tracking-wide text-foreground sm:text-sm">
                          {step.title}
                        </h3>
                        <p className="mt-3 hidden text-sm leading-relaxed text-muted-foreground sm:block">
                          {step.description}
                        </p>
                        <span className="mt-4 inline-flex items-center gap-2 text-[0.62rem] font-extrabold uppercase tracking-[0.18em] text-ink opacity-100 transition-opacity duration-300 sm:mt-5 sm:tracking-[0.22em] sm:opacity-0 sm:group-hover:opacity-100">
                          <Eye className="size-3.5" /> View Details
                        </span>
                      </div>
                    </article>
                  </button>
                </li>
              </Reveal>
            ))}
          </ol>

          {current && (
            <div
              className="fixed inset-0 z-[60] flex items-center justify-center bg-background/80 p-3 backdrop-blur-sm sm:p-6"
              role="dialog"
              aria-modal="true"
              aria-label={current.title}
              onClick={() => setActive(null)}
            >
              <div
                className="animate-scale-in glass-card max-h-[62svh] w-full max-w-2xl overflow-y-auto rounded-sm sm:max-h-[85svh]"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative">
                  <img
                    src={current.image}
                    alt={current.title}
                    className="h-36 w-full object-cover sm:aspect-[16/9] sm:h-auto"
                    loading="lazy"
                  />
                  <button
                    type="button"
                    onClick={() => setActive(null)}
                    aria-label="Close details"
                    className="absolute right-3 top-3 grid size-10 place-items-center rounded-sm border border-border bg-background/80 text-foreground transition-colors hover:bg-surface"
                  >
                    <X className="size-5" />
                  </button>
                </div>
                <div className="p-3 sm:p-8">
                  <p className="eyebrow">Pipeline Detail</p>
                  <h3 className="brutal-heading mt-2 text-xl sm:mt-3 sm:text-3xl">
                    {current.title}
                  </h3>
                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground sm:mt-4 sm:text-base">
                    {current.detail}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2 sm:mt-6">
                    {current.keywords.map((kw) => (
                      <li
                        key={kw}
                        className="rounded-sm border border-border bg-surface px-2 py-1 text-[0.6rem] font-bold uppercase tracking-widest text-foreground sm:px-3 sm:py-1.5 sm:text-[0.65rem]"
                      >
                        {kw}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-col gap-2 sm:mt-8 sm:flex-row sm:gap-3">
                    <Link
                      to="/services"
                      className="inline-flex items-center justify-center gap-2 rounded-sm px-4 py-3 text-[0.65rem] font-extrabold uppercase tracking-widest text-ink-foreground shadow-neon transition-transform duration-200 hover:-translate-y-0.5 sm:px-6 sm:py-3.5 sm:text-xs"
                      style={{ background: "var(--gradient-ink)" }}
                      onClick={() => setActive(null)}
                    >
                      Explore service catalog
                    </Link>
                    <a
                      href={whatsappLink(`Hi Armaz Apparel, I'd like to discuss ${current.title}.`)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-sm border border-border px-4 py-3 text-[0.65rem] font-extrabold uppercase tracking-widest text-foreground transition-colors hover:border-ink hover:bg-surface sm:px-6 sm:py-3.5 sm:text-xs"
                    >
                      Ask for a quote
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="border-y border-border bg-white py-12 text-ink sm:py-16 md:py-28">
        <div className="container-site">
          <Reveal>
            <p className="eyebrow">Why Choose Us</p>
            <h2 className="brutal-heading mt-4 max-w-2xl text-2xl sm:text-4xl">
              Built for brands that want speed, style, and production depth
            </h2>
          </Reveal>

          <div className="mt-8 flex flex-wrap gap-3">
            {[
              "30-piece MOQ",
              "Sample provided before production",
              "Fast 10–15 day turnaround",
              "Worldwide shipping",
              "Trend-led production",
              "Full pipeline under one roof",
            ].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-border bg-background px-3 py-1.5 text-[0.64rem] font-extrabold uppercase tracking-[0.2em] text-foreground"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 md:mt-12 md:gap-5 xl:grid-cols-3">
            {why.map((item, i) => (
              <Reveal key={item.title} delay={i * 90}>
                <article className="group relative h-full overflow-hidden rounded-sm border border-border bg-background p-3 transition-all duration-300 hover:-translate-y-1.5 hover:border-ink hover:shadow-lift sm:p-7">
                  <div
                    className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-ink to-transparent opacity-80"
                    aria-hidden="true"
                  />
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid size-11 place-items-center rounded-sm border border-ink/20 bg-ink text-ink-foreground transition-colors group-hover:border-ink">
                      <item.icon className="size-5" strokeWidth={1.8} />
                    </span>
                    <span className="text-[0.6rem] font-extrabold uppercase tracking-[0.22em] text-muted-foreground">
                      0{i + 1}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xs font-display uppercase tracking-[0.1em] text-foreground sm:mt-5 sm:text-base sm:tracking-[0.14em]">
                    {item.title}
                  </h3>
                  <p className="mt-3 hidden text-sm leading-relaxed text-muted-foreground sm:block">
                    {item.body}
                  </p>

                  <ul className="mt-4 space-y-2 sm:mt-5 sm:space-y-2.5">
                    {item.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-1.5 text-xs text-foreground/90 sm:gap-2 sm:text-sm"
                      >
                        <span className="mt-1.5 grid size-4 shrink-0 place-items-center rounded-full border border-ink/40 bg-ink/5 text-[0.55rem] font-black text-ink">
                          ✓
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-white py-12 text-ink sm:py-16 md:py-28">
        <div className="container-site">
          <Reveal>
            <p className="eyebrow">Off The Line</p>
            <h2 className="brutal-heading mt-4 max-w-2xl text-2xl sm:text-4xl">
              Trends we build every week
            </h2>
          </Reveal>
          <div className="mt-6 grid grid-cols-2 gap-3 md:mt-12 md:gap-5 xl:grid-cols-4">
            {dropCards.map((item, i) => (
              <Reveal key={item.label} delay={i * 100}>
                <figure className="group relative overflow-hidden rounded-sm border border-border">
                  <img
                    src={item.src}
                    alt={item.label}
                    loading="lazy"
                    width={1200}
                    height={1200}
                    className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background via-background/70 to-transparent p-3 sm:p-5">
                    <p className="font-display text-[0.7rem] font-extrabold uppercase tracking-widest text-foreground sm:text-sm">
                      {item.label}
                    </p>
                    <p className="mt-1 hidden text-xs text-muted-foreground sm:block">
                      {item.meta}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border py-12 md:py-24">
        <div className="container-site">
          <Reveal>
            <div className="overflow-hidden rounded-sm border border-ink/20 bg-gradient-to-br from-ink to-neon p-5 text-white shadow-ink sm:p-12">
              <h2 className="brutal-heading max-w-2xl text-2xl sm:text-4xl">
                Ready to drop your next collection?
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
                Send your artwork or moodboard. We'll come back with fabric options, costing, and a
                sample timeline.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row">
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-white px-6 py-3 text-xs font-extrabold uppercase tracking-widest text-ink shadow-lift transition-transform duration-200 hover:-translate-y-0.5 sm:px-7 sm:py-4 sm:text-sm"
                >
                  Get a Quote via WhatsApp
                </a>
                <Link
                  to="/machinery"
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/35 px-6 py-3 text-xs font-extrabold uppercase tracking-widest text-white transition-colors hover:border-white hover:bg-white/10 sm:px-7 sm:py-4 sm:text-sm"
                >
                  See Our Machinery
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-28">
        <div className="container-site">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <Reveal>
              <div>
                <p className="eyebrow">Testimonials</p>
                <h2 className="brutal-heading mt-4 max-w-2xl text-3xl sm:text-4xl">
                  Quick reactions from brands we’ve helped ship
                </h2>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <Link
                to="/testimonials"
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-ink/30 px-5 py-3 text-xs font-extrabold uppercase tracking-widest text-ink transition-colors hover:border-ink hover:bg-ink/10"
              >
                See all testimonials
                <ArrowRight className="size-4" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 md:mt-12 md:grid-cols-2 md:gap-5 xl:grid-cols-3">
            {TESTIMONIALS.slice(0, 6).map((item, index) => (
              <Reveal key={item.name} delay={(index % 3) * 90}>
                <article className="glass-card flex h-full min-h-[13rem] flex-col justify-between rounded-sm p-3 transition-transform duration-300 hover:-translate-y-1 hover:shadow-lift sm:min-h-[16rem] sm:p-6">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <MessageSquareQuote className="size-8 text-ink" />
                      <span className="text-[0.6rem] font-extrabold uppercase tracking-[0.24em] text-ink/80">
                        0{index + 1}
                      </span>
                    </div>
                    <p className="mt-4 line-clamp-4 text-xs leading-relaxed text-muted-foreground sm:mt-5 sm:line-clamp-none sm:text-sm">
                      “{item.quote}”
                    </p>
                  </div>
                  <div className="mt-6 border-t border-border pt-4">
                    <p className="font-display text-sm font-extrabold uppercase tracking-tight text-foreground">
                      {item.name}
                    </p>
                    <p className="mt-1 text-[0.65rem] uppercase tracking-[0.18em] text-muted-foreground">
                      {item.label}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to="/testimonials"
                className="inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3 text-xs font-extrabold uppercase tracking-widest text-ink-foreground shadow-neon transition-transform duration-200 hover:-translate-y-0.5"
                style={{ background: "var(--gradient-ink)" }}
              >
                Browse the full testimonials page
                <ArrowRight className="size-4" />
              </Link>
              <a
                href={whatsappLink("Hi Armaz Apparel, I’d like to talk about a new order.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-ink/30 px-6 py-3 text-xs font-extrabold uppercase tracking-widest text-ink transition-colors hover:border-ink hover:bg-ink/10"
              >
                Ask for a quote
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
