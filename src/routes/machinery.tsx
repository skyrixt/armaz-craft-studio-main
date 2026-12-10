import { createFileRoute } from "@tanstack/react-router";
import { Printer, Sparkles, Cpu, GitMerge, Slice, Flame, PenTool } from "lucide-react";
import machinery from "@/assets/printing.jpg";
import printing from "@/assets/sublimation printing.jpg";
import embroidery from "@/assets/embroidery machine.jpg";
import heatpress from "@/assets/heat press.webp";
import screen from "@/assets/screen printing.jpg";
import interlock from "@/assets/interlock.webp";
import sew from "@/assets/sewing machines.jpg";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { Marquee } from "@/components/site/Marquee";
import { STATS } from "@/lib/site";

const title = "Machinery & Infrastructure | Armaz Apparel Factory";
const description =
  "Inside our Karachi garment factory: sublimation printers, heat presses, multi-head computerized embroidery, interlock, overlock, flatlock and automated cutting machines.";

export const Route = createFileRoute("/machinery")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      {
        name: "keywords",
        content:
          "streetwear factory Pakistan, garment machinery Karachi, sublimation printing factory, multi-head embroidery machines",
      },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/machinery" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/machinery" }],
  }),
  component: MachineryPage,
});

const machines = [
  {
    icon: Printer,
    title: "Sublimation Printing",
    body: "High-definition dye-sub output for performance fabrics, jersey, and all-over artwork with rich, durable colors.",
    image: printing,
  },
  {
    icon: Flame,
    title: "Heat Press",
    body: "Precision heat application for transfers, vinyl, labels, and finishing details that need clean consistency.",
    image: heatpress,
  },
  {
    icon: PenTool,
    title: "Screen Printing",
    body: "Large-run graphic production with strong opacity, bold color placement, and repeatable print finishing.",
    image: screen,
  },
  {
    icon: Cpu,
    title: "Sewing Machines",
    body: "Exact seam control, efficient throughput, and repeatable finishing across bulk production runs.",
    image: sew,
  },
  {
    icon: Sparkles,
    title: "Embroidery Machine",
    body: "Multi-head precision stitching for logos, motifs, and signature branding details with clean finishing.",
    image: embroidery,
  },
  {
    icon: GitMerge,
    title: "Interlock, Overlock & Flatlock",
    body: "Durable seams and finishing lines for jerseys, fleece, activewear, and structured streetwear builds.",
    image: interlock,
  },
];

function MachineryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Machinery & Infrastructure"
        title={
          <>
            Built like a factory. <span className="text-neon-gradient">Tuned like a studio.</span>
          </>
        }
        intro="Our floor is equipped for both micro drops and full export containers — the same machines, the same tolerances, at any quantity."
        image={machinery}
      />

      <section className="light-section border-y border-border bg-white py-10 text-foreground sm:py-16 md:py-24">
        <div className="container-site">
          <div className="mb-10 text-center">
            <p className="eyebrow">Production floor</p>
            <h2 className="mt-4 text-2xl font-black uppercase tracking-tight text-foreground sm:text-4xl">
              Every process, separately equipped
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-3">
            {machines.map((machine, i) => (
              <Reveal key={machine.title} delay={(i % 3) * 90}>
                <article className="group overflow-hidden rounded-sm border border-border bg-surface/70 transition-all duration-300 hover:-translate-y-1.5 hover:border-ink hover:shadow-lift">
                  <div className="relative h-36 overflow-hidden border-b border-border bg-surface-2 sm:h-56">
                    <img
                      src={machine.image}
                      alt={machine.title}
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 grid size-11 place-items-center rounded-sm border border-white/30 bg-ink/90 text-white backdrop-blur-sm">
                      <machine.icon className="size-5" strokeWidth={1.8} />
                    </span>
                  </div>
                  <div className="p-3 sm:p-6">
                    <h3 className="text-xs font-display font-extrabold uppercase tracking-tight sm:text-base">
                      {machine.title}
                    </h3>
                    <p className="mt-3 hidden text-sm leading-relaxed text-muted-foreground sm:block">
                      {machine.body}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Marquee items={STATS} />
    </>
  );
}
