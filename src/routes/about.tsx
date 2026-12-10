import { useState, useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { HeartHandshake, ShieldCheck, Users, Scale, ChevronLeft, ChevronRight } from "lucide-react";
import workforce1 from "@/assets/1 (6).jpg";
import workforce2 from "@/assets/1 (9).jpg";
import workforce3 from "@/assets/1 (1).jpg";
import workforce4 from "@/assets/1 (2).jpg";
import workforce5 from "@/assets/1 (5).jpg";
import workforce6 from "@/assets/1 (11).jpg";
import workforce7 from "@/assets/1 (5).jpg";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { Marquee } from "@/components/site/Marquee";
import { STATS } from "@/lib/site";

const title = "About Armaz Apparel | 32 Years of Ethical Garment Manufacturing";
const description =
  "32 years of craft and 50 artisans in Karachi. Fair labour practices, employee welfare, and strict business ethics behind every order we ship.";

const factoryImages = [
  {
    src: workforce1,
    alt: "Skilled garment workers at computerized sewing machines inside the Armaz Apparel factory",
  },
  { src: workforce2, alt: "Quality control inspection and garment finishing at Armaz Apparel" },
  { src: workforce3, alt: "Master artisans crafting custom apparel in our Karachi facility" },
  { src: workforce4, alt: "Sublimation printing and fabric heat transfer operations" },
  { src: workforce5, alt: "Multi-head computerized embroidery production setup" },
  { src: workforce6, alt: "Precision fabric cutting and pattern preparation department" },
  { src: workforce7, alt: "Final packaging and export staging area for European shipments" },
];

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      {
        name: "keywords",
        content:
          "ethical clothing manufacturer Pakistan, streetwear factory Pakistan, fair labour garment factory Karachi",
      },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/about" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const values = [
  {
    icon: Users,
    title: "50 Skilled Artisans",
    body: "Cutters, stitchers, embroiderers, printers, and QC staff — many with us for over a decade.",
  },
  {
    icon: Scale,
    title: "Strict Business Ethics",
    body: "Transparent costing, honest timelines, and confidentiality on every design we handle.",
  },
  {
    icon: HeartHandshake,
    title: "Fair Labour & Welfare",
    body: "Fair wages paid on time, safe working conditions, and support for our team's basic needs.",
  },
  {
    icon: ShieldCheck,
    title: "European Export Standards",
    body: "15 years of shipping to strict European buyers keeps our QC benchmarks high for everyone.",
  },
];

function ImageCarousel({ images }: { images: typeof factoryImages }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div
      className="group relative overflow-hidden rounded-sm border border-border"
      onTouchStart={(e: React.TouchEvent<HTMLDivElement>) => {
        const touch = e.touches.item(0);
        if (touch) touchStartX.current = touch.clientX;
      }}
      onTouchEnd={(e: React.TouchEvent<HTMLDivElement>) => {
        const touch = e.changedTouches.item(0);
        if (!touch) return;
        const touchEndX = touch.clientX;
        const diff = touchStartX.current - touchEndX;
        if (diff > 50) nextSlide();
        if (diff < -50) prevSlide();
      }}
    >
      <div
        className="flex transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {images.map((img, idx) => (
          <img
            key={idx}
            src={img.src}
            alt={img.alt}
            loading={idx === 0 ? "eager" : "lazy"}
            width={1600}
            height={1100}
            className="w-full flex-shrink-0 object-cover aspect-[4/3] sm:aspect-[16/11]"
          />
        ))}
      </div>

      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous image"
        className="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-border bg-background/80 text-foreground backdrop-blur-sm transition-all hover:bg-background focus-visible:outline-none"
      >
        <ChevronLeft className="size-5" />
      </button>

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next image"
        className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-border bg-background/80 text-foreground backdrop-blur-sm transition-all hover:bg-background focus-visible:outline-none"
      >
        <ChevronRight className="size-5" />
      </button>

      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-background/60 px-3 py-1.5 backdrop-blur-sm">
        {images.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setCurrentIndex(idx)}
            aria-label={`Go to image ${idx + 1}`}
            className={`h-2 rounded-full transition-all ${
              currentIndex === idx
                ? "w-5 bg-foreground"
                : "w-2 bg-muted-foreground/50 hover:bg-muted-foreground"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Us & Work Ethics"
        title={
          <>
            32 years of craft. <span className="text-neon-gradient">50 artisans.</span>
          </>
        }
        introClassName="max-w-5xl"
        intro="Armaz Apparel provides full-service custom garment manufacturing in Karachi, Pakistan, specializing in streetwear, cultural fashion, and activewear for clothing brands. The company offers a complete end-to-end production pipeline, including cut-and-sew manufacturing, precision pattern making, custom embroidery, and high-quality printing techniques like DTF and sublimation. To ensure every item arrives ready for retail or distribution, all finished pieces are carefully packaged by the team, paired with worldwide express delivery options. A key selling point for growing independent labels is flexible production scaling, featuring low MOQs starting at just 30 pieces per article to make custom manufacturing accessible for startups and small businesses."
        image={workforce1}
      />

      <section className="light-section border-y border-border bg-white py-10 text-foreground sm:py-16 md:py-24">
        <div className="container-site grid gap-6 sm:gap-8 lg:grid-cols-[2fr_3fr] lg:gap-12 lg:items-center">
          <Reveal>
            <ImageCarousel images={factoryImages} />
          </Reveal>
          <Reveal delay={120}>
            <h2 className="brutal-heading text-2xl sm:text-4xl">The human element</h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground sm:mt-5 sm:space-y-4 sm:text-base">
              <p>
                Three decades in, our advantage is not only machinery — it's a team of 50 skilled
                people who know how a garment should feel before it ever reaches QC.
              </p>
              <p>
                We hold to strict business ethics: fair wages paid on schedule, safe and clean
                working conditions, reasonable hours, and genuine support for our team's basic needs
                and welfare. No child labour, no shortcuts, no hidden subcontracting.
              </p>
              <p>
                That is also why brands trust us with their first 30-piece sample run and their
                10,000-piece export order alike. Responsibility scales the same way quality does.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <Marquee items={STATS} />

      <section className="py-10 sm:py-16 md:py-24">
        <div className="container-site grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {values.map((value, i) => (
            <Reveal key={value.title} delay={(i % 4) * 90}>
              <article className="group glass-card h-full rounded-sm p-3 transition-all duration-300 hover:-translate-y-1.5 hover:border-ink hover:shadow-lift sm:p-7">
                <span className="grid size-10 place-items-center rounded-sm border border-ink/20 bg-ink text-ink-foreground transition-colors group-hover:border-ink sm:size-11">
                  <value.icon className="size-5" strokeWidth={1.8} />
                </span>
                <h2 className="mt-4 text-xs font-display font-extrabold uppercase tracking-tight sm:mt-5 sm:text-base">
                  {value.title}
                </h2>
                <p className="mt-3 hidden text-sm leading-relaxed text-muted-foreground sm:block">
                  {value.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
