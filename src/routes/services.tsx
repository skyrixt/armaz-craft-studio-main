import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Printer, Sparkles, Scissors, Footprints, Layers, Eye, X } from "lucide-react";
import animeJersey from "@/assets/anime-jersey.jpg";
import printing from "@/assets/printed shirts 11.jpg";
import punk from "@/assets/punk-gothic.jpg";
import y2k from "@/assets/y2k.jpg";
import Fusion from "@/assets/Fusion.jpg";
import machinery from "@/assets/machinery.jpg";
import kidswear from "@/assets/kidswear.jpg";
import menswear from "@/assets/menswear.jpg";
import womensWear from "@/assets/womens wear.jpg";
import embroidery from "@/assets/printing and embroidery.jpg";
import delivery from "@/assets/delivery.jpg";
import packaging from "@/assets/person-packing-clothes-into-cardboard-box-for-shipping-orders-free-photo.jpg";
import sourcing from "@/assets/fabric sorucing.webp";
import consultation from "@/assets/Consultation.jpg";
import customLabels from "@/assets/Custom Labelling.jpg";
import thesisSupport from "@/assets/University Thesis.jpg";
import jackets from "@/assets/Jacekts abd hoodiies.jpg";
import leatherJackets from "@/assets/leathere jacket.jpg";
import bottoms from "@/assets/Cargos and pants.jpg";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { Marquee } from "@/components/site/Marquee";
import { whatsappLink } from "@/lib/site";

const title =
  "Services Catalog | Apparel Manufacturing, Branding & Global Delivery — Armaz Apparel";
const description =
  "Custom apparel manufacturing in Pakistan for menswear, womenswear, kidswear, leather jackets, hoodies, cargos, packaging, labels, brand consultation, thesis support, and export-ready production.";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      {
        name: "keywords",
        content:
          "custom apparel manufacturer Pakistan, kidswear manufacturer, menswear production, womenswear manufacturing, leather jackets, hoodies and jackets supplier, cargo bottoms manufacturer, packaging solutions, custom labels, brand consultation, thesis project support, low MOQ clothing manufacturer, fashion design consultation",
      },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/services" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

const services = [
  {
    id: "printing",
    icon: Printer,
    image: printing,
    title: "Advanced Printing",
    focus: "Viral anime jerseys, comic trends, football and e-sports integrations.",
    keywords: [
      "Sublimation (all-over print)",
      "DTF (Direct-to-Film)",
      "Screen Printing",
      "High-Density Print",
      "Puff Print",
      "Acid Wash",
      "Distressing",
    ],
    detail:
      "Edge-to-edge sublimation on every mesh type, DTF for cotton and blends, and heavy screen work for large runs. Acid wash and distressing finishing are done in-house so colorways stay consistent across the batch.",
  },
  {
    id: "embroidery",
    icon: Sparkles,
    image: embroidery,
    title: "Embroidery & Detailing",
    focus: "Intricate craft work for premium streetwear and gothic detailing.",
    keywords: [
      "Computerized Multi-head Embroidery",
      "Premium Hand Embroidery",
      "3D Puff Embroidery",
      "Chenille Patches",
      "Rhinestone Applications",
      "Custom Patchwork",
    ],
    detail:
      "Multi-head machines handle volume logos while our hand-embroidery artisans deliver couture-level detail. Chenille, rhinestone and patchwork programs are built from your artwork with digitizing included.",
  },
  {
    id: "kidswear",
    icon: Scissors,
    image: kidswear,
    title: "Kidswear",
    focus:
      "Comfort-first children’s apparel made for everyday wear, school-ready basics, and playful youth styles.",
    keywords: [
      "Kidswear Manufacturing",
      "Children's Apparel",
      "Schoolwear",
      "Casual Kidswear",
      "Playwear",
      "Fit Development",
      "Small Batch Production",
    ],
    detail:
      "We create comfortable, durable, and easy-to-wear kidswear for school, play, and casual everyday use. Our production process focuses on soft fabrics, practical construction, safe finishes, and sizing consistency for growing children and youth collections.",
  },
  {
    id: "menswear",
    icon: Scissors,
    image: menswear,
    title: "Menswear",
    focus:
      "Modern essentials and statement silhouettes for men’s casualwear, streetwear, and fashion basics.",
    keywords: [
      "Menswear Manufacturing",
      "Casual Menswear",
      "Streetwear Apparel",
      "Premium T-Shirts",
      "Hoodies",
      "Cargo Sets",
      "Fit Development",
    ],
    detail:
      "Our menswear production includes premium basics, relaxed fits, statement streetwear, and smart-casual silhouettes. We support brand owners with concept development, pattern refinement, sample approval, and production planning built around quality, consistency, and trend-led design.",
  },
  {
    id: "womenswear",
    icon: Scissors,
    image: womensWear,
    title: "Womenswear",
    focus:
      "Fashion-forward women’s silhouettes designed for trend appeal, comfort, and polished finishing.",
    keywords: [
      "Womenswear Production",
      "Women’s Fashion",
      "Modern Silhouettes",
      "Premium Knitwear",
      "Casual Dresses",
      "Streetwear Looks",
      "Fit Development",
    ],
    detail:
      "We produce womenswear that balances trend awareness with practicality — from elevated casualwear to statement silhouettes and modern street styles. Every garment is developed with an eye on fit, proportions, material feel, and a refined finish that supports a strong brand identity.",
  },
  {
    id: "streetwear",
    icon: Layers,
    image: y2k,
    title: "Y2K & Streetwear",
    focus:
      "Trend-native streetwear built around Y2K silhouettes, graphic energy, and statement-ready styling.",
    keywords: [
      "Y2K Apparel",
      "Streetwear Production",
      "Graphic Tees",
      "Oversized Fits",
      "Mesh & Denim Sets",
      "Statement Silhouettes",
      "Trend Styling",
    ],
    detail:
      "We design and manufacture Y2K and streetwear pieces that feel current, wearable, and market-relevant. From oversized silhouettes and mesh-heavy looks to rugged denim, graphic-led pieces, and club-inspired fits, we help bring trend direction into production with sample-first development and fit-focused execution.",
  },
  {
    id: "outerwear",
    icon: Layers,
    image: jackets,
    title: "Jackets, Hoodies & Layering",
    focus: "Outerwear and elevated layering built for comfort, durability, and visual impact.",
    keywords: [
      "Hoodies",
      "Zip Jackets",
      "Varsity Jackets",
      "Puffer Jackets",
      "Windbreakers",
      "Overshirts",
      "Fleece Layers",
    ],
    detail:
      "Our outerwear capability covers everyday hoodies, heavyweight jackets, puffer construction, fleece layers, and structured soft-shell products. We help with fabric choice, insulation, finishing details, and production samples before final manufacturing.",
  },
  {
    id: "leather-jackets",
    icon: Layers,
    image: leatherJackets,
    title: "Leather Jackets",
    focus:
      "Custom leather jacket styles for brands adding statement outerwear to their collections.",
    keywords: [
      "Leather Jackets",
      "Custom Design",
      "Fit Development",
      "Color & Finish",
      "Small-Batch Production",
    ],
    detail:
      "We develop leather jacket styles around your brand's design direction, fit, and finish. Share your concept and requirements, and we'll help bring the piece through sampling and production.",
  },
  {
    id: "bottoms",
    icon: Footprints,
    image: bottoms,
    title: "Cargos, Bottoms & Streetwear Silhouettes",
    focus:
      "Cargo pants, parachute fits, relaxed trousers and trend-led bottoms for modern streetwear.",
    keywords: [
      "Cargo Pants",
      "Parachute Pants",
      "Bellbottoms",
      "Tracksuit Bottoms",
      "Relaxed Trousers",
      "Y2K Silhouettes",
      "Punk Cuts",
    ],
    detail:
      "We develop bold, wearable bottom silhouettes including cargos, parachute styles, wide-leg trousers, relaxed fits, and statement streetwear pants. Pattern accuracy, pocket detailing, drawcord systems, and construction quality are controlled before bulk production.",
  },
  {
    id: "cultural-fusion",
    icon: Sparkles,
    image: Fusion,
    title: "Cultural Fusion",
    focus:
      "Urdu calligraphy, appliqué and Irish cotton fusion styling for contemporary heritage-driven apparel.",
    keywords: [
      "Urdu Calligraphy",
      "Patchwork Service",
      "Contemporary Appliqué",
      "Irish Cotton Fusion",
      "Heritage Storytelling",
      "Statementwear",
      "Premium Detail Work",
    ],
    detail:
      "We blend modern streetwear silhouettes with cultural storytelling through Urdu calligraphy applications, patchwork compositions, and premium Irish cotton-based construction. This approach is ideal for brands that want heritage, identity, and elevated detailing in one collection.",
  },
  {
    id: "fabric",
    icon: Layers,
    image: sourcing,
    title: "Fabric Sourcing (Custom & Standard)",
    focus: "We source custom fabrics on demand.",
    keywords: [
      "Polyester (all mesh types)",
      "Premium Irish Cotton",
      "Combed Cotton",
      "French Terry",
      "Heavyweight Fleece",
      "Denim",
      "Spandex / Elastane Blends",
    ],
    detail:
      "Standard stock qualities are available immediately; anything else we source to your GSM, hand-feel and colour reference. Lab dips and fabric swatches are shared before cutting.",
  },
  {
    id: "brand-consultation",
    icon: Sparkles,
    image: consultation,
    title: "Brand Consultation & Product Direction",
    focus: "Creative guidance for founders, emerging labels, and university fashion projects.",
    keywords: [
      "Brand Development",
      "Fashion Consulting",
      "Product Strategy",
      "Design Direction",
      "Label Positioning",
      "Moodboards",
      "Collection Planning",
    ],
    detail:
      "We work with brands, startups, and students who need direction beyond stitching. From collection planning and moodboards to product selection, styling, and manufacturing strategy, our team helps shape a concept that is commercially viable and visually sharp.",
  },
  {
    id: "thesis-support",
    icon: Layers,
    image: thesisSupport,
    title: "Thesis & University Fashion Projects",
    focus:
      "Support for fashion students building practical collections, prototypes and concept-led garments.",
    keywords: [
      "Fashion Thesis Support",
      "University Projects",
      "Prototype Development",
      "Concept Garments",
      "Fabric Sampling",
      "Production Planning",
      "Design Research",
    ],
    detail:
      "We support university students and research-led creative teams in turning concepts into wearable production samples. This includes practical prototype guidance, material recommendations, silhouette development, and production planning for academic or final collection presentations.",
  },
  {
    id: "custom-labels",
    icon: Layers,
    image: customLabels,
    title: "Custom Labelling & Finish Details",
    focus:
      "Woven labels, printed tags, neck labels, stickers, and finishing that makes each order retail-ready.",
    keywords: [
      "Woven Labels",
      "Printed Labels",
      "Neck Labels",
      "Hang Tags",
      "Brand Stickers",
      "Heat Transfers",
      "Retail Finish",
    ],
    detail:
      "We handle labeling and finishing details that make garments presentation-ready. From woven labels and printed neck tags to hang tags, stickers, barcode solutions, and final packaging, everything can be coordinated in-house for a clean brand presentation.",
  },
  {
    id: "packaging",
    icon: Layers,
    image: packaging,
    title: "Packaging, Dispatch & Ready-to-Sell Finish",
    focus: "Packaging built for retail presentation, protection, and export-ready dispatch.",
    keywords: [
      "Custom Packaging",
      "Garment Bags",
      "Mailing Sleeves",
      "Hang Tags",
      "Packaging Inserts",
      "Retail-Ready Finish",
      "Ironed & Packed",
      "Global Dispatch",
    ],
    detail:
      "We provide packaging solutions that protect the product and elevate the brand before it reaches the customer. Garments can be ironed, packed, labeled, and prepared for dispatch in a retail-ready state with packaging options that suit small-batch and export orders alike.",
  },
  {
    id: "global-delivery",
    icon: Footprints,
    image: delivery,
    title: "Global Delivery & Export Coordination",
    focus: "Smarter logistics support for international shipping and branded dispatch.",
    keywords: [
      "Global Shipping",
      "Export Support",
      "Door-to-Door Delivery",
      "Dispatch Coordination",
      "International Logistics",
      "Final Inspection",
      "Shipping Documentation",
    ],
    detail:
      "We support international delivery through coordinated dispatch, inspection, labeling, and export-ready finishing. Each order can be prepared for global distribution with clear communication, shipping documentation, and a smooth handoff to the destination logistics partner.",
  },
];

function ServicesPage() {
  const [active, setActive] = useState<string | null>(null);
  const current = services.find((s) => s.id === active) ?? null;

  return (
    <>
      <PageHeader
        eyebrow="Services Catalog"
        title={
          <>
            Every process, <span className="text-neon-gradient">under one roof.</span>
          </>
        }
        intro="Tap any capability to see the full keyword list, media, and how we run it on the floor."
        image={animeJersey}
      />

      <section className="light-section border-y border-border bg-white py-10 text-foreground sm:py-16 md:py-24">
        <div className="container-site">
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {services.map((service, i) => (
              <Reveal key={service.id} delay={(i % 3) * 90}>
                <button
                  type="button"
                  onClick={() => setActive(service.id)}
                  className="group relative block h-full w-full overflow-hidden rounded-sm border border-border text-left transition-all duration-300 hover:-translate-y-1.5 hover:border-ink hover:shadow-lift"
                >
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    width={1200}
                    height={1200}
                    className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:aspect-[4/3]"
                  />
                  <div className="relative -mt-12 p-3 sm:-mt-16 sm:p-6">
                    <span className="grid size-9 place-items-center rounded-sm border border-ink/20 bg-ink text-ink-foreground sm:size-11">
                      <service.icon className="size-4 sm:size-5" strokeWidth={1.8} />
                    </span>
                    <h2 className="mt-3 text-xs font-display font-extrabold uppercase tracking-tight sm:mt-5 sm:text-lg">
                      {service.title}
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:mt-3 sm:text-sm">
                      {service.focus}
                    </p>
                    <ul className="mt-3 hidden flex-wrap gap-2 sm:mt-5 sm:flex">
                      {service.keywords.slice(0, 4).map((kw) => (
                        <li
                          key={kw}
                          className="rounded-sm border border-border px-2.5 py-1 text-[0.63rem] font-bold uppercase tracking-widest text-muted-foreground"
                        >
                          {kw}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-4 inline-flex items-center gap-2 text-[0.62rem] font-extrabold uppercase tracking-[0.16em] text-ink opacity-100 transition-opacity duration-300 sm:mt-6 sm:text-xs sm:tracking-widest sm:opacity-0 sm:group-hover:opacity-100">
                      <Eye className="size-4" /> View Details
                    </span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Marquee
        items={[
          "Sublimation",
          "DTF",
          "Chenille",
          "Acid Wash",
          "Patchwork",
          "Urdu Calligraphy",
          "Irish Cotton Fusion",
          "Kidswear",
          "Menswear",
          "Womenswear",
          "Export Ready",
          "Custom Labels",
        ]}
      />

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
                loading="lazy"
                width={1200}
                height={800}
                className="h-36 w-full object-cover sm:aspect-[16/9] sm:h-auto"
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
              <h2 className="brutal-heading text-xl sm:text-3xl">{current.title}</h2>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground sm:mt-4 sm:text-base">
                {current.detail}
              </p>
              <p className="mt-3 text-xs font-semibold text-ink sm:mt-4 sm:text-sm">
                {current.focus}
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
              <a
                href={whatsappLink(`Hi Armaz Apparel, I'd like a quote for ${current.title}.`)}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-sm px-4 py-3 text-[0.65rem] font-extrabold uppercase tracking-widest text-ink-foreground shadow-neon transition-transform duration-200 hover:-translate-y-0.5 sm:mt-8 sm:px-6 sm:py-3.5 sm:text-xs"
                style={{ background: "var(--gradient-ink)" }}
              >
                Quote this service
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
