import { breakerCardOutlines } from "./breaker-card-outlines";
import { meterCardOutlines } from "./meter-card-outlines";
import { outline, squareOutline } from "./product-outline-utils";
import { productOutline } from "./product-outlines";

// Use the full square artwork as the coordinate system. These CSS silhouettes
// apply only to product previews, never the original files in model galleries.
const previewOutlines: Record<string, string> = {
  ...breakerCardOutlines,
  ...meterCardOutlines,
  "dc-mcb-3p-1.webp": squareOutline(1240,
    [290, 312], [493, 312], [500, 316], [507, 311], [713, 311], [719, 315],
    [726, 310], [932, 310], [937, 315], [937, 460], [948, 461], [953, 467],
    [953, 936], [948, 942], [937, 943], [937, 1113], [933, 1119],
    [721, 1120], [496, 1120], [288, 1119], [283, 1114], [282, 943],
    [273, 942], [267, 937], [267, 469], [272, 462], [283, 460], [283, 318]
  ),
  "stats-03-1.webp": outline(
    [93, 105], [617, 105], [621, 110], [622, 242], [627, 267], [627, 504],
    [622, 540], [622, 672], [619, 677], [92, 677], [89, 674], [89, 549],
    [82, 507], [82, 270], [90, 241], [90, 110]
  ),
  "stats-04-1.webp": outline(
    [93, 101], [623, 101], [626, 106], [627, 240], [632, 267], [632, 509],
    [627, 544], [627, 674], [624, 679], [92, 679], [89, 675], [88, 547],
    [81, 507], [81, 270], [89, 239], [89, 105]
  ),
  "stats-05-1.webp": outline(
    [105, 100], [637, 100], [641, 105], [642, 239], [647, 269], [647, 505],
    [642, 542], [641, 676], [638, 680], [104, 680], [101, 677], [100, 550],
    [93, 508], [93, 269], [101, 241], [101, 105]
  ),
  "stats-06-1.webp": outline(
    [97, 98], [631, 98], [634, 102], [635, 236], [641, 265], [641, 507],
    [635, 543], [635, 675], [632, 681], [97, 681], [93, 677], [93, 547],
    [86, 507], [86, 267], [94, 237], [94, 102]
  ),
};

export function catalogueOutline(src: string): string | undefined {
  const file = /^\/assets\/products\/gallery\/([^/]+\.webp)$/.exec(src)?.[1];
  return (file && previewOutlines[file]) || productOutline(src);
}
