import { logoAssets } from "./logo-assets";

/** Renders the supplied logo image, preserving its 5:2 ratio without cropping. */
export function SiteLogo({
  tone = "light",
  className = "h-10",
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <img
      src={tone === "dark" ? logoAssets.dark : logoAssets.light}
      alt="Sthirava"
      style={{ aspectRatio: logoAssets.aspectRatio }}
      className={`w-auto object-contain ${className}`}
      width={300}
      height={120}
    />
  );
}
