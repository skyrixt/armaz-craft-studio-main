export function Marquee({ items }: { items: string[] }) {
  const loop = [...items, ...items];
  return (
    <div
      className="relative overflow-hidden border-y border-border bg-surface py-4"
      aria-label={items.join(", ")}
    >
      <div className="marquee-track">
        {loop.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex shrink-0 items-center gap-6 whitespace-nowrap px-6 font-display text-sm font-extrabold uppercase tracking-[0.18em] text-foreground sm:text-base"
          >
            {item}
            <span className="text-ink" aria-hidden="true">
              ◆
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
