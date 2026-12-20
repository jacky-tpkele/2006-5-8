"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import styles from "./ProductGallery.module.css";

type ProductGalleryProps = {
  images: string[];
  product: string;
  ru: boolean;
};

// Keep the full artwork and original order here. Catalogue card masks and
// close-ups are separate from a model's own gallery, even for the same file.
export function ProductGallery({ images, product, ru }: ProductGalleryProps) {
  const [index, setIndex] = useState(0);
  const [opened, setOpened] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const current = images[index];
  const position = (i: number) => ru
    ? `Изображение ${i + 1} из ${images.length}`
    : `Image ${i + 1} of ${images.length}`;
  const label = product + " · " + position(index);
  const enlarge = ru ? "Увеличить" : "Enlarge";
  const step = (delta: number) => setIndex(i => (i + delta + images.length) % images.length);

  return (
    <figure className={styles.gallery} data-model-gallery="">
      <button type="button" aria-haspopup="dialog" className={styles.main}
        aria-label={enlarge + " " + label}
        onClick={() => { setOpened(true); dialog.current?.showModal(); }}>
        <span className={styles.stage}>
          <Image src={current} alt={label} fill unoptimized priority={index === 0} />
        </span>
        <span className={styles.caption}>
          <span aria-live="polite">{position(index)}</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
            <circle cx="10" cy="10" r="6.5" /><path d="M10 6.5v7M6.5 10h7M15 15l6 6"/>
          </svg>
          {enlarge}
        </span>
      </button>
      {images.length > 1 && (
        <div className={styles.choices} role="group" aria-label={ru ? "Изображения изделия" : "Product images"}>
          {images.map((src, i) => (
            <button key={src + i} type="button" aria-pressed={i === index}
              aria-label={position(i)} onClick={() => setIndex(i)}>
              <Image src={src} alt="" width={60} height={60} />
            </button>
          ))}
        </div>
      )}
      <dialog ref={dialog} className={styles.zoom} aria-label={label}
        onClose={() => setOpened(false)}
        onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}
        onKeyDown={e => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}>
        <div className={styles.toolbar}>
          <a href={current} target="_blank" rel="noopener noreferrer">{ru ? "Открыть оригинал" : "Open original"}</a>
          <form method="dialog"><button type="submit">{ru ? "Закрыть" : "Close"} ×</button></form>
        </div>
        {opened && (
          <div className={styles.large}>
            <Image src={current} alt={label} fill unoptimized loading="eager" />
          </div>
        )}
        {images.length > 1 && (
          <div className={styles.controls}>
            <button type="button" aria-label={ru ? "Предыдущее изображение" : "Previous image"} onClick={() => step(-1)}>←</button>
            <span aria-live="polite">{position(index)}</span>
            <button type="button" aria-label={ru ? "Следующее изображение" : "Next image"} onClick={() => step(1)}>→</button>
          </div>
        )}
      </dialog>
    </figure>
  );
}
