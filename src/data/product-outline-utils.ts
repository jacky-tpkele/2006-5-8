// Clockwise points on the full 800 × 800 gallery image, before any layout crop.
export type Point = [number, number];

export function outline(...points: Point[]) {
  return `polygon(${points.map(([x, y]) => `${x / 8}% ${y / 8}%`).join(", ")})`;
}
