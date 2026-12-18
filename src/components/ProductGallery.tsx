"use client";

import { useRef, useState } from "react";
import { viewCaption, type CatalogueView } from "@/data/catalogue-views";
import { CatalogueImage } from "./CatalogueImage";
import styles from "./ProductGallery.module.css";

export function ProductGallery({ views, product, ru }: { views: CatalogueView[]; product: string; ru: boolean }) {
  const [index, setIndex] = useState(0);
  const [opened, setOpened] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const current = views[index] ?? views[0];
  const caption = viewCaption(current, ru);
  const label = product + " · " + caption;
  return (
    <figure className={styles.gallery} data-model-gallery="">
      <button type="button" aria-haspopup="dialog" className={styles.main}
        aria-label={(ru ? "Увеличить изображение " : "Enlarge ") + label}
        onClick={() => { setOpened(true); dialog.current?.showModal(); }}>
        <CatalogueImage view={current} alt={label} size="main" priority={index === 0} />
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
          <circle cx="10" cy="10" r="6.5" /><path d="M10 6.5v7M6.5 10h7M15 15l6 6"/>
        </svg>
      </button>
      <figcaption aria-live="polite">{caption}</figcaption>
      {views.length > 1 && (
        <div className={styles.choices} role="group" aria-label={ru ? "Виды изделия" : "Product views"}>
          {views.map((view, i) => (
            <button key={view.src + view.label} type="button" aria-pressed={i === index}
              aria-label={viewCaption(view, ru)} onClick={() => setIndex(i)}>
              <CatalogueImage view={view} alt="" size="thumb" />
            </button>
          ))}
        </div>
      )}
      <dialog ref={dialog} className={styles.zoom} aria-label={label}
        onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
        <div>
          <form method="dialog"><button type="submit">{ru ? "Закрыть" : "Close"} ×</button></form>
          {opened && <div className={styles.large}><CatalogueImage view={current} alt={label} size="large" /></div>}
          <p>{label}</p>
        </div>
      </dialog>
    </figure>
  );
}
