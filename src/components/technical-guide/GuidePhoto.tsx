"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Photo } from "@/data/guides/images";
import { productOutline } from "@/data/product-outlines";
import styles from "./GuidePhoto.module.css";

type View = "cover" | "detail" | "thumb" | "large" | "showcase";

function Frame({ photo, view }: { photo: Photo; view: View }) {
  const [x, y, width, height] = photo.crop ?? [0, 0, 100, 100];
  const ratio = photo.wide ? 1.7 : width / height;
  const limit = view === "thumb" ? "56px" : view === "large" ? "70dvh" : view === "showcase" ? "var(--product-height)" : "288px";
  return (
    <span className={styles.frame} style={{ aspectRatio: ratio, maxWidth: `calc(${limit} * ${ratio})` }}>
      <Image
        src={photo.src} alt={view === "thumb" ? "" : photo.alt}
        width={800} height={800} priority={view === "cover" || view === "showcase"}
        unoptimized={view === "large" || (view !== "thumb" && !!photo.crop)}
        sizes={view === "thumb" ? "112px" : view === "showcase" ? "480px" : "390px"}
        style={{
          clipPath: productOutline(photo.src),
          position: "absolute", objectFit: "contain", maxWidth: "none",
          width: 10000 / width + "%", height: 10000 / height + "%",
          left: -100 * x / width + "%", top: -100 * y / height + "%",
        }}
      />
    </span>
  );
}

export default function GuidePhoto({ photo, view, ru = false }: { photo: Photo; view: Exclude<View, "large">; ru?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [opened, setOpened] = useState(false);
  if (view === "thumb") return <Frame photo={photo} view={view} />;

  return (
    <>
      <button type="button" className={view === "showcase" ? styles.enlarge + " " + styles.showcase : styles.enlarge} onClick={() => { setOpened(true); dialog.current?.showModal(); }}
        aria-haspopup="dialog" aria-label={(ru ? "Увеличить изображение " : "Enlarge image: ") + photo.alt}>
        <Frame photo={photo} view={view} />
        <svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.75">
          <circle cx="10" cy="10" r="6.5" />
          <path d="M10 6.5v7M6.5 10h7M15 15l6 6" />
        </svg>
      </button>
      <dialog ref={dialog} className={styles.dialog} aria-label={ru ? "Увеличенное изображение" : "Enlarged image"}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div>
          <form method="dialog"><button type="submit">{ru ? "Закрыть" : "Close"} ×</button></form>
          {opened && <Frame photo={photo} view="large" />}
          <div className={styles.caption}>{photo.alt}</div>
        </div>
      </dialog>
    </>
  );
}
