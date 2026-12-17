import { Link } from "@/i18n/navigation";
import { buyerGuide, inquiryGuides, standardProductPages } from "@/data/buyer-guides";
import { InquiryModal } from "./InquiryModal";
import styles from "./GuideProductLinks.module.css";

export function GuideProductLinks({ slug, locale }: { slug: string; locale: string }) {
  const guide = buyerGuide(slug);
  if (!guide) return null;
  const { product } = guide;
  const ru = locale === "ru";
  const [href, label, labelRu] = inquiryGuides[product];
  return (
    <aside className={styles.next} aria-label={ru ? "Подбор модели" : "Model selection"}>
      <div>
        <strong>{ru ? `Подбираете ${product}?` : `${product} selection and pricing`}</strong>
        <p>{ru
          ? "Укажите напряжение, ток и назначение. Если модель известна, добавьте её обозначение."
          : "Share the voltage, current and application. Include a model number if you have one."}</p>
      </div>
      <div className={styles.links}>
        <Link href={standardProductPages[product]}>
          {ru ? `Сравнить ${product}` : `Compare ${product} models`} →
        </Link>
        <Link href={href}>{ru ? labelRu + " (EN)" : label} →</Link>
        <InquiryModal product={product} intent="datasheet" triggerClassName="btn primary"
          triggerLabel={ru ? "Запросить техпаспорт" : "Request a datasheet"}
          title={ru ? `Техпаспорт ${product}` : `Request ${product} datasheet`} />
      </div>
    </aside>
  );
}
