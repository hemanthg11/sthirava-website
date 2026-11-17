/** Decorative three-layer diamond stack in brand colours. */
export function StackIllustration({ className = "" }: { className?: string }) {
  const layer = (y: number, fill: string) => (
    <polygon points={`160,${y} 280,${y + 50} 160,${y + 100} 40,${y + 50}`} fill={fill} />
  );
  return (
    <svg viewBox="0 0 320 300" className={className} aria-hidden="true" focusable="false">
      {layer(170, "var(--site-ink)")}
      {layer(100, "var(--site-coral)")}
      {layer(30, "var(--site-blue)")}
    </svg>
  );
}
