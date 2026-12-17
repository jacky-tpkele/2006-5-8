export function guideImage(slug: string, asset: "hero" | "quick-flow") {
  const extension = slug === "dc-mcb-selection-guide" ? "webp" : "png";
  return `/images/guides/${slug}/${asset}.${extension}`;
}
