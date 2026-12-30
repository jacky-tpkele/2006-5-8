import { Link } from "@/i18n/navigation";
import { blogProductLabel } from "@/lib/blog-links";
import { buyerGuide, inquiryGuides, standardProductPages } from "@/data/buyer-guides";
import { InquiryModal } from "./InquiryModal";
import styles from "./GuideProductLinks.module.css";

export function GuideProductLinks({ slug, locale }: { slug: string; locale: string }) {
  const guide = buyerGuide(slug);
  if (!guide) return null;
  const { product } = guide;
  const ru = locale === "ru";
  const productLabel = blogProductLabel(product, locale);
  const comparison = "comparison" in guide ? guide.comparison : undefined;
  const [href, label, labelRu] = inquiryGuides[product];
  return (
    <aside className={styles.next} aria-label={ru ? "Подбор модели" : "Model selection"}>
      {comparison ? (
        <div>
          <strong>{comparison.heading[ru ? 1 : 0]}</strong>
          <p className={styles.links}>
            {comparison.links.map(([url, en, russian]) => (
              <Link key={url} href={url}>{ru ? russian : en} →</Link>
            ))}
          </p>
        </div>
      ) : (
        <div>
          <strong>{ru ? `${productLabel} · подбор и цены` : `${product} selection and pricing`}</strong>
          <p>{ru
            ? "Укажите напряжение, ток и назначение. Если модель известна, добавьте её обозначение."
            : "Share the voltage, current and application. Include a model number if you have one."}</p>
        </div>
      )}
      <div className={styles.links}>
        <Link href={standardProductPages[product]}>
          {ru ? "Сравнить модели" : `Compare ${product} models`} →
        </Link>
        <Link href={href}>{ru ? labelRu : label} →</Link>
        <InquiryModal product={productLabel} intent="datasheet" triggerClassName="btn primary"
          triggerLabel={comparison
            ? (ru ? `Запросить техпаспорт · ${productLabel}` : `Request a ${product} datasheet`)
            : (ru ? "Запросить техпаспорт" : "Request a datasheet")}
          title={ru ? `Запросить техпаспорт · ${productLabel}` : `Request ${product} datasheet`} />
      </div>
    </aside>
  );
}
