/** Direction mockup of the A2/A3 three-layer stack — not an exact reproduction of source assets. */
export function StackMark({ size = 40 }: { size?: number }) {
  const layer = (y: number) => `M4 ${y} L24 ${y - 7} L44 ${y} L24 ${y + 7} Z`;
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden>
      <path d={layer(36)} stroke="var(--b-ink)" strokeWidth="2.2" strokeLinejoin="miter" />
      <path d={layer(25)} stroke="var(--b-secondary)" strokeWidth="2.2" strokeLinejoin="miter" />
      <path d={layer(14)} fill="var(--b-primary)" stroke="var(--b-primary)" strokeWidth="2.2" strokeLinejoin="miter" />
    </svg>
  );
}

export function Lockup({
  variant,
  accentVa,
  divider,
  size = "md",
}: {
  variant: "A2" | "A3";
  accentVa: boolean;
  divider: boolean;
  size?: "sm" | "md" | "lg";
}) {
  const mark = size === "lg" ? 64 : size === "sm" ? 26 : 40;
  const text = size === "lg" ? "text-5xl" : size === "sm" ? "text-xl" : "text-3xl";
  return (
    <div className="flex items-center gap-3">
      <StackMark size={mark} />
      {divider && <span className="h-[0.9em] w-px bg-b-ink/30" style={{ fontSize: mark }} />}
      <span className={`${variant === "A2" ? "wordmark-a2" : "wordmark-a3"} ${text} leading-none text-b-ink`}>
        sthira<span className={accentVa ? "text-b-va" : ""}>va</span>
      </span>
    </div>
  );
}
