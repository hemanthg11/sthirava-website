import sharingImage from "@/assets/sthirava-trust-assurance.jpg.asset.json";

// The unpublished preview origin serves this immutable asset before a public domain exists.
const sharingImageUrl = new URL(
  sharingImage.url,
  "https://id-preview--48cbedfe-f454-4c84-aae6-1dfd3c5a91bf.lovable.app",
).href;

export function pageHead(title: string, description: string, path: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: path },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: sharingImageUrl },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "Sthirava three-layer brand monogram — AI Trust & Assurance",
      },
      { name: "twitter:image", content: sharingImageUrl },
    ],
    links: [{ rel: "canonical", href: path }],
  };
}
