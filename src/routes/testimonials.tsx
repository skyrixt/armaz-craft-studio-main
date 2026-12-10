import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Quote } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { TESTIMONIALS, whatsappLink } from "@/lib/site";

const title = "Testimonials & Reviews | Armaz Apparel";
const description =
  "Browse real client testimonials for Armaz Apparel: quick-turn production, low MOQ streetwear, jerseys, embroidery, and export-ready garment manufacturing.";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      {
        name: "keywords",
        content:
          "apparel testimonials, clothing manufacturer reviews, streetwear factory Pakistan, low MOQ production feedback, garment manufacturer reviews",
      },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/testimonials" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/testimonials" }],
  }),
  component: TestimonialsPage,
});

function TestimonialsPage() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [carouselApi, setCarouselApi] = useState<CarouselApi | null>(null);

  const handleCardSelect = (index: number) => {
    setSelectedIndex(index);
    carouselApi?.scrollTo(index);
  };

  return (
    <>
      <PageHeader
        eyebrow="Testimonials"
        title={
          <>
            Real feedback, presented like a <span className="text-neon-gradient">showcase</span>.
          </>
        }
      />

      <section className="light-section border-y border-border bg-white py-10 text-foreground sm:py-16 md:py-24">
        <div className="container-site">
          <Reveal>
            <div className="mx-auto max-w-3xl">
              <Carousel
                className="w-full px-8 sm:px-12"
                setApi={(api) => {
                  setCarouselApi(api ?? null);
                  if (!api) return;
                  api.on("select", () => setSelectedIndex(api.selectedScrollSnap()));
                  api.on("reInit", () => setSelectedIndex(api.selectedScrollSnap()));
                }}
              >
                <CarouselContent>
                  {TESTIMONIALS.map((item, index) => (
                    <CarouselItem key={`${item.name}-${index}`}>
                      <article className="flex min-h-[18rem] flex-col justify-between rounded-sm border border-border bg-surface p-4 sm:min-h-[22rem] sm:p-8 lg:p-10">
                        <div>
                          <Quote className="size-8 text-ink sm:size-10" />
                          <p className="mt-4 text-base leading-relaxed text-foreground sm:mt-6 sm:text-lg lg:text-2xl">
                            {item.quote}
                          </p>
                        </div>
                        <div className="mt-6 border-t border-border pt-4 sm:mt-8 sm:pt-5">
                          <p className="font-display text-base font-extrabold uppercase tracking-tight sm:text-lg">
                            {item.name}
                          </p>
                          <p className="mt-1 text-[0.65rem] uppercase tracking-[0.12em] text-muted-foreground sm:text-xs sm:tracking-[0.2em]">
                            {item.label}
                          </p>
                        </div>
                      </article>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="left-0 border-border bg-background text-foreground hover:bg-surface sm:-left-1" />
                <CarouselNext className="right-0 border-border bg-background text-foreground hover:bg-surface sm:-right-1" />
              </Carousel>

              <div className="mt-6 flex justify-center gap-2" aria-label="Testimonial slides">
                {TESTIMONIALS.map((item, index) => (
                  <button
                    key={`${item.name}-${index}-dot`}
                    type="button"
                    onClick={() => handleCardSelect(index)}
                    aria-label={`Show testimonial ${index + 1}`}
                    aria-current={index === selectedIndex ? "true" : undefined}
                    className={`h-2 rounded-full transition-all ${
                      index === selectedIndex ? "w-8 bg-ink" : "w-2 bg-border hover:bg-ink/50"
                    }`}
                  />
                ))}
              </div>

              <div className="mt-8 flex flex-wrap justify-center gap-3 sm:mt-10">
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-border px-5 py-3 text-xs font-extrabold uppercase tracking-widest text-foreground transition-colors hover:border-ink hover:bg-surface"
                >
                  View services
                </Link>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-sm px-5 py-3 text-xs font-extrabold uppercase tracking-widest text-ink-foreground shadow-neon transition-transform duration-200 hover:-translate-y-0.5"
                  style={{ background: "var(--gradient-ink)" }}
                >
                  Send a quote request
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
