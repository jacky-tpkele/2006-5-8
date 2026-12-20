// Clockwise points on the full 800 × 800 gallery image, before any layout crop.
export type Point = [number, number];

export function outline(...points: Point[]) {
  return `polygon(${points.map(([x, y]) => `${x / 8}% ${y / 8}%`).join(", ")})`;
}

// Percentages keep the same silhouette at every responsive card size.
export function squareOutline(side: number, ...points: Point[]) {
  const pct = (value: number) => Math.round(value * 100000 / side) / 1000 + "%";
  return `polygon(${points.map(([x, y]) => `${pct(x)} ${pct(y)}`).join(",")})`;
}
