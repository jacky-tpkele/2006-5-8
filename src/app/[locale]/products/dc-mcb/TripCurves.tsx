import Image from "next/image";

export function TripCurves({ ru }: { ru: boolean }) {
  return (
    <section className="section muted" style={{ paddingTop: 0 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 960, margin: "0 auto" }}>
        {["B", "C", "D"].map((curve) => (
          <Image
            key={curve}
            src={`/assets/landing/circuit-breakers/curve-chart-${curve.toLowerCase()}.png`}
            alt={ru ? `Время-токовая характеристика DC MCB типа ${curve}` : `DC MCB ${curve} curve trip characteristic chart`}
            width={1180}
            height={600}
            sizes="(max-width: 1024px) 100vw, 960px"
            style={{ width: "100%", height: "auto" }}
          />
        ))}
      </div>
    </section>
  );
}
