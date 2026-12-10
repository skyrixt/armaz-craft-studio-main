import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/site";

export function WhatsappWidget() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Armaz Apparel on WhatsApp"
      className="group fixed bottom-5 right-5 z-50 inline-flex items-center gap-3 rounded-full py-3 pl-3 pr-4 text-xs font-extrabold uppercase tracking-widest text-ink-foreground shadow-neon transition-transform duration-200 hover:-translate-y-1"
      style={{ background: "var(--gradient-ink)" }}
    >
      <span className="grid size-8 place-items-center rounded-full bg-background/25">
        <MessageCircle className="size-5" />
      </span>
      <span className="hidden sm:inline">Chat Now</span>
    </a>
  );
}
