/** Direction mockup of the A2/A3 three-layer stack — not an exact reproduction of source assets. */
export function StackMark({ size = 40 }: { size?: number }) {
  // Outlined flat-top trapezoid cap + two separate solid bars, all centred on x=24.
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden>
      <path d="M15 9.5 H33 L41 18.5 H7 Z" stroke="var(--b-primary)" strokeWidth="2.4" strokeLinejoin="miter" />
      <rect x="7" y="24" width="34" height="5.5" rx="2.75" fill="var(--b-primary)" />
      <rect x="7" y="34" width="34" height="5.5" rx="2.75" fill="var(--b-ink)" />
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
