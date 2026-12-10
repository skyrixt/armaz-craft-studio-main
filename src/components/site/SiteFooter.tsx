import { Mail, MapPin, Phone } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { NAV_LINKS } from "@/lib/site";
import logo from "@/assets/logo.jpg";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background py-10 sm:py-14">
      <div className="container-site grid gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-3">
        <div>
          <img
            src={logo}
            alt="Armaz Apparel"
            width={414}
            height={308}
            loading="lazy"
            decoding="async"
            className="h-14 w-auto max-w-[14rem] object-contain"
          />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Precision Printing. Industrial Scale. 32 years of garment manufacturing in Karachi —
            streetwear, cultural, western, eastern and viral fashion, made end to end.
          </p>
        </div>

        <div>
          <h3 className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Quick Links</h3>
          <ul className="mt-5 space-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-sm text-foreground transition-colors hover:text-ink"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Contact</h3>
          <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-ink" />
              Inside Akhtar Iqbal Compound, Block F 1st floor, Sohrab Goth, Federal B Area Ancholi
              Block 22 Gulberg Town, Karachi
            </li>
            <li className="flex items-center gap-3">
              <Phone className="size-4 shrink-0 text-ink" />
              <a href="tel:+923101132198" className="transition-colors hover:text-foreground">
                +92 310 1132198
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="size-4 shrink-0 text-ink" />
              <a
                href="mailto:sales@armazapparel.com"
                className="transition-colors hover:text-foreground"
              >
                sales@armazapparel.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-site mt-8 border-t border-border pt-6 sm:mt-12">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Armaz Apparel. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
