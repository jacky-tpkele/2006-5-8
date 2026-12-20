// Keep these destinations locale-neutral. The site's Link supplies the language prefix.
export function productSeriesPath(category: string, series: string) {
  if (category === "mcb" && (series === "ac-mcb" || series === "dc-mcb")) {
    return `/products/${series}`;
  }
  return `/products/category/${category}/${series}`;
}
