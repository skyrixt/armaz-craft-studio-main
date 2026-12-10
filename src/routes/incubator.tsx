import { createFileRoute, Link } from "@tanstack/react-router";
import { FileText, Palette, Factory, Megaphone, Briefcase, TrendingUp } from "lucide-react";
import incubator from "@/assets/incubator.jpg";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { whatsappLink } from "@/lib/site";

const title = "Start-Up & Brand Consulting | Armaz Apparel";
const description =
  "We build brands, not just clothes. Tech-pack creation, design innovation, low MOQ manufacturing, marketing guidance and business setup support for clothing startups.";

export const Route = createFileRoute("/incubator")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      {
        name: "keywords",
        content:
          "clothing brand startup manufacturer, low MOQ clothing manufacturer, tech pack service, streetwear brand consulting",
      },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/incubator" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/incubator" }],
  }),
  component: IncubatorPage,
});

const steps = [
  {
    icon: Palette,
    title: "Concept & Design Innovation",
    body: "We translate your moodboard into production-ready designs — including traditional-to-western crossovers that make a collection stand out.",
  },
  {
    icon: FileText,
    title: "Tech-Pack Creation",
    body: "Spec sheets, measurement charts, stitch callouts, and BOMs so nothing gets lost between your idea and the sewing line.",
  },
  {
    icon: Factory,
    title: "Low-MOQ Manufacturing",
    body: "Launch with 30 pieces per style, review a pre-production sample, then scale into bulk with the same team.",
  },
  {
    icon: Megaphone,
    title: "Marketing Guidance",
    body: "Product photography direction, drop planning, and positioning advice drawn from 4000+ client launches.",
  },
  {
    icon: Briefcase,
    title: "Business Procedure Assistance",
    body: "Guidance on costing, labels and packaging compliance, export documentation, and shipping options.",
  },
  {
    icon: TrendingUp,
    title: "Scaling Support",
    body: "As orders grow, we plan capacity, fabric booking, and repeat-run consistency so quality never drifts.",
  },
];

function IncubatorPage() {
  return (
    <>
      <PageHeader
        eyebrow="Start-Up"
        title={
          <>
            We build <span className="text-neon-gradient">brands</span>, not just clothes.
          </>
        }
        intro="If you have an idea and no supply chain, we become your production partner, design studio, and business advisor in one."
        image={incubator}
      >
        <div className="mt-6 flex flex-col gap-2.5 sm:mt-9 sm:flex-row sm:gap-3">
          <a
            href={whatsappLink("Hi Armaz Apparel, I want help launching my clothing brand.")}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3 text-xs font-extrabold uppercase tracking-widest text-ink-foreground shadow-neon transition-transform duration-200 hover:-translate-y-0.5 sm:px-7 sm:py-4 sm:text-sm"
            style={{ background: "var(--gradient-ink)" }}
          >
            Start Your Brand
          </a>
          <Link
            to="/services"
            className="inline-flex items-center justify-center gap-2 rounded-sm px-4 py-2 text-xs font-extrabold uppercase tracking-widest text-foreground transition-colors hover:text-ink sm:border sm:border-border sm:px-7 sm:py-4 sm:text-sm sm:hover:bg-surface"
          >
            Browse Capabilities
          </Link>
        </div>
      </PageHeader>

      <section className="light-section border-y border-border bg-white py-10 text-foreground sm:py-16 md:py-24">
        <div className="container-site">
          <div className="mb-12 text-center">
            <p className="eyebrow">How the launch grows</p>
            <h2 className="mt-4 text-2xl font-black uppercase tracking-tight text-foreground sm:text-4xl">
              A brand system that branches into every move
            </h2>
          </div>

          <div className="tree-layout">
            <div className="tree-hub">
              <span className="tree-hub-badge">Start-Up</span>
              <strong>Brand launch system</strong>
            </div>

            {steps.map((step, i) => (
              <div
                key={step.title}
                className={`tree-branch ${i % 2 === 0 ? "tree-branch-left" : "tree-branch-right"}`}
              >
                <Reveal delay={(i % 3) * 90} className="w-full">
                  <article className="tree-node">
                    <span className="tree-node-icon">
                      <step.icon className="size-5" strokeWidth={1.8} />
                    </span>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </article>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
