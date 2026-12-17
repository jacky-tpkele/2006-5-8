import { Link } from "@/i18n/navigation";
import type { ProjectSource } from "./project-inquiry";
import styles from "./projects.module.css";

export function ProjectInquiryActions({ source, locale }: { source: ProjectSource; locale: string }) {
  const ru = locale === "ru";
  return (
    <div className={styles.inquiryOptions}>
      <div>
        <h3>{ru ? "Есть схема или список оборудования?" : "Have a diagram or parts list?"}</h3>
        <p>{ru
          ? "Прикрепите до 3 файлов, не более 1 МБ каждый, и заполните форму под ними. Для схем подойдут PDF, PNG, JPG или WebP."
          : "Attach up to 3 files, 1 MB each, then complete the form below them. Use PDF, PNG, JPG or WebP for drawings."}</p>
        <Link className={styles.primaryButton} href={`/resources/buyer-support?from=${source}#upload`}>
          {ru ? "Прикрепить схему или список" : "Upload a Diagram or Parts List"}
        </Link>
      </div>
      <div>
        <h3>{ru ? "Пока нет схемы?" : "No diagram yet?"}</h3>
        <p>{ru
          ? "Выберите тип щита и комплектующие в конфигураторе. Если нужна помощь с выбором, опишите задачу инженеру."
          : "Choose a box type and components in the configurator. If you need help choosing, describe your project to an engineer there."}</p>
        <Link className={styles.outlineButton} href={`/products/distribution-boxes/configurator?from=${source}`}>
          {ru ? "Открыть конфигуратор" : "Configure a Distribution Box"}
        </Link>
      </div>
    </div>
  );
}
