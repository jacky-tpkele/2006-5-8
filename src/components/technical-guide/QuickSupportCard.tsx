import { InquiryModal } from "@/components/InquiryModal";

export default function QuickSupportCard({ product, ru = false }: { product?: string; ru?: boolean }) {
  return (
    <div className="tpk-guide__supportCard">
      <h3>{ru ? "Нужна помощь?" : "Need Help?"}</h3>
      <InquiryModal
        triggerLabel={ru ? "Написать инженеру" : "Contact Technical Support"}
        triggerClassName="tpk-guide__button tpk-guide__button--full"
        intent="technical-support"
        product={product}
      />
      <p>{ru ? "Наши инженеры помогут подобрать оборудование для вашего проекта и подготовиться к экспортной поставке." : "Our engineers are ready to support your project with product selection, application matching and export preparation."}</p>
      <ul>
        <li>{ru ? "Подбор оборудования" : "Product selection support"}</li>
        <li>{ru ? "Консультации по применению" : "Application consultation"}</li>
        <li>{ru ? "Быстрый ответ для закупщиков" : "Fast response for B2B buyers"}</li>
      </ul>
    </div>
  );
}
