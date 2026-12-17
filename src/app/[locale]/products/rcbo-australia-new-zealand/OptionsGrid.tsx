import Image from "next/image";
import { InquiryModal } from "@/components/InquiryModal";
import { Link } from "@/i18n/navigation";

export function OptionsGrid({ locale }: { locale: string }) {
  const ru = locale === "ru";
  const options = [
    {
      type: "A",
      name: ru ? "Дифавтомат типа A" : "Type A RCBO",
      description: ru
        ? "Реагирует на синусоидальный переменный и пульсирующий постоянный дифференциальный ток. Уточните, какие документы есть для конкретной модели 1P+N."
        : "Covers sinusoidal AC and pulsating DC residual currents. Ask which documents cover the exact 1P+N model you need.",
      image: "/assets/products/rcbo-1pn-18mm/rcbo-1pn-18mm-front.webp",
    },
    {
      type: "AC",
      name: ru ? "Дифавтомат типа AC" : "Type AC RCBO",
      description: ru
        ? "Рассчитан на синусоидальный переменный дифференциальный ток. В таблице приведено сравнение типов и ссылка на австралийские ограничения для типа AC."
        : "Covers sinusoidal AC residual current only. See the comparison table and the Australian notice on Type AC restrictions.",
      image: "/assets/products/rcbo-1pn-18mm/rcbo-1pn-18mm-side.webp",
    },
  ];

  return (
    <section className="section">
      <div className="section-heading centered">
        <p className="eyebrow">{ru ? "Сравнение типов" : "Residual current types"}</p>
        <h2>{ru ? "Чем отличаются дифавтоматы типов A и AC?" : "Type A vs Type AC RCBO"}</h2>
        <p style={{ color: "var(--muted)", marginTop: 12, maxWidth: 720, marginInline: "auto" }}>
          {ru ? "Для проверки предложения укажите тип, номинальный ток и чувствительность. " : "Check the type, current rating and sensitivity on your quote. "}
          <Link className="text-link" href="/products/1pn-rcbo">
            {ru ? "Характеристики дифавтомата 1P+N, 18 мм →" : "View 1P+N 18mm RCBO specifications →"}
          </Link>
        </p>
      </div>
      <div style={{ maxWidth: 1000, margin: "48px auto 0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))", gap: 32 }}>
        {options.map((o) => (
          <div key={o.name} style={{ border: "1px solid var(--border)", borderRadius: 8, overflow: "hidden", background: "white" }}>
            <div style={{ position: "relative", width: "100%", aspectRatio: "1", background: "#f8f8f8" }}>
              <Image src={o.image} alt={`TPKELE ${o.name}`} fill sizes="(max-width: 640px) 100vw, 500px" style={{ objectFit: "contain", padding: 24 }} />
            </div>
            <div id={o.type === "A" ? "type-a-documents" : undefined} style={{ padding: 24, scrollMarginTop: 110 }}>
              <h3 style={{ fontSize: 20, fontWeight: 600, marginBottom: 12 }}>{o.name}</h3>
              <p style={{ color: "var(--muted)", lineHeight: 1.6, marginBottom: 16 }}>{o.description}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
                {["1P+N", ru ? "18 мм" : "18mm", ru ? "1–40 А" : "1–40A", ru ? "6 кА" : "6kA"].map((spec) => (
                  <span key={spec} style={{ padding: "4px 12px", background: "var(--muted-bg)", borderRadius: 4, fontSize: 14, color: "var(--muted)" }}>{spec}</span>
                ))}
              </div>
              {o.type === "A" ? (
                <InquiryModal
                  triggerLabel={ru ? "Уточнить наличие документов" : "Ask about Type A documents"}
                  triggerClassName="btn primary"
                  product="1P+N 18mm Type A RCBO"
                  intent="datasheet"
                  title={ru ? "Документы на дифавтомат 1P+N типа A" : "Documents for a 1P+N Type A RCBO"}
                  initialMessage={ru
                    ? "Какие технические описания и протоколы испытаний доступны для этой модели?\nСтрана поставки: \nНоминальный ток (А): \nЧувствительность (мА): "
                    : "Which datasheet and test reports are available for this model?\nDestination country: \nRated current (A): \nSensitivity (mA): "}
                />
              ) : (
                <Link className="btn ghost dark" href="/blog/rcbo-australia-new-zealand-selection-guide#type-a">
                  {ru ? "Сравнить типы A и AC (англ.)" : "Compare Type A and Type AC"}
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
