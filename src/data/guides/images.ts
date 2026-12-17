export function guideImage(slug: string, asset: "hero" | "quick-flow") {
  if (slug === "wifi-circuit-breaker-buying-guide") {
    return asset === "hero" ? "/images/blog/smart-distribution-monitoring-concept.webp"
      : "/assets/products/wifi-smart-mcb-2p/wifi-smart-mcb-2p-dimensions.webp";
  }
  const extension = slug === "dc-mcb-selection-guide" ? "webp" : "png";
  return `/images/guides/${slug}/${asset}.${extension}`;
}
