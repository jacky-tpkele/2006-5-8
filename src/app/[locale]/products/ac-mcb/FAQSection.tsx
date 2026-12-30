import { useLocale } from "next-intl";
import { faq as enRows } from "./data";
import { faq as ruRows } from "./data.ru";

export function FAQSection() {
  const ru = useLocale() === "ru";
  const faq = ru ? ruRows : enRows;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section className="section product-faq-section">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="section-heading centered">
        <p className="eyebrow">{ru ? "Вопросы покупателей" : "Buyer FAQ"}</p>
        <h2>{ru ? "Частые вопросы о модульных автоматах переменного тока" : "AC MCB — Common Questions"}</h2>
      </div>
      <div className="faq-list">
        {faq.map((item) => (
          <details className="faq-item" key={item.question}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
