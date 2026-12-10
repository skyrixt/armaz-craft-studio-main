import { useEffect, useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { NAV_LINKS, whatsappLink } from "@/lib/site";
import logo from "@/assets/logo.jpg";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`glass-bar fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "shadow-lift" : ""
      }`}
    >
      <div className="container-site relative flex h-16 items-center justify-between gap-3 sm:gap-4 md:h-20">
        <Link to="/" aria-label="Armaz Apparel home" className="flex min-w-0 items-center">
          <img
            src={logo}
            alt="Armaz Apparel"
            width={414}
            height={308}
            className="h-12 w-auto max-w-[10.5rem] object-contain sm:h-[3.5rem] sm:max-w-[13rem] md:h-[3.75rem] md:max-w-none"
          />
        </Link>

        <span className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-[0.55rem] font-extrabold uppercase tracking-[0.22em] text-foreground sm:text-[0.65rem] lg:hidden">
          Armaz Apparel
        </span>

        <nav className="hidden min-w-0 items-center gap-7 lg:flex" aria-label="Main">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              activeOptions={{ exact: link.to === "/" }}
              activeProps={{ className: "text-ink" }}
              inactiveProps={{ className: "text-muted-foreground" }}
              className="text-xs font-bold uppercase tracking-[0.18em] transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center justify-end gap-2">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-sm px-5 py-3 text-xs font-extrabold uppercase tracking-widest text-ink-foreground shadow-ink transition-transform duration-200 hover:-translate-y-0.5 sm:inline-flex"
            style={{ background: "var(--gradient-ink)" }}
          >
            <MessageCircle className="size-4" />
            Get a Quote
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="grid size-10 shrink-0 place-items-center rounded-sm border border-border bg-surface text-foreground transition-colors hover:bg-surface-2 lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="glass-bar animate-fade-in lg:hidden">
          <nav className="container-site flex flex-col py-4" aria-label="Mobile">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: link.to === "/" }}
                activeProps={{ className: "text-ink" }}
                inactiveProps={{ className: "text-muted-foreground" }}
                className="border-b border-border py-3 text-sm font-bold uppercase tracking-widest transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-sm px-5 py-3 text-xs font-extrabold uppercase tracking-widest text-ink-foreground"
              style={{ background: "var(--gradient-ink)" }}
            >
              <MessageCircle className="size-4" /> Get a Quote via WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
