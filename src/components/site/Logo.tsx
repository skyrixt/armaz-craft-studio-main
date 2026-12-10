export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <span
        className="grid size-9 place-items-center rounded-sm text-ink-foreground"
        style={{ background: "var(--gradient-ink)" }}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 24 24"
          className="size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
        >
          <path d="M4 20L12 4l8 16" strokeLinecap="square" />
          <path d="M8.5 14h7" strokeLinecap="square" />
        </svg>
      </span>
      {!compact && (
        <span className="font-display text-base font-extrabold uppercase tracking-[0.18em] text-foreground">
          Armaz<span className="text-ink"> Apparel</span>
        </span>
      )}
    </span>
  );
}
