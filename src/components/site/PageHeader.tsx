import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function PageHeader({
  eyebrow,
  title,
  intro,
  introClassName,
  image,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  introClassName?: string;
  image?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden border-b border-border">
      <div aria-hidden="true" className="absolute left-0 top-0 h-1 w-24 bg-white sm:w-36" />
      <div
        aria-hidden="true"
        className="absolute -right-24 top-0 z-[-5] h-full w-1/3 skew-x-[-18deg] border-l border-white/10 bg-white/[0.045]"
      />
      {image && (
        <>
          <img
            src={image}
            alt=""
            aria-hidden="true"
            width={1600}
            height={1100}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 -z-20 size-full object-cover opacity-45"
          />
          <div
            className="absolute inset-0 -z-10"
            style={{
              background:
                "linear-gradient(to top, var(--background), color-mix(in oklab, var(--background) 65%, transparent))",
            }}
          />
        </>
      )}
      <div className="container-site pt-24 pb-10 sm:py-28 md:py-36">
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="brutal-heading mt-4 max-w-4xl text-3xl leading-tight sm:mt-5 sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {intro && (
            <p
              className={cn(
                "mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg",
                introClassName,
              )}
            >
              {intro}
            </p>
          )}
          {children}
        </Reveal>
      </div>
    </section>
  );
}
