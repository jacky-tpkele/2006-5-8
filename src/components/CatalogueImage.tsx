import Image from "next/image";
import type { CatalogueView } from "@/data/catalogue-views";
import { catalogueOutline } from "@/data/catalogue-outlines";
import styles from "./CatalogueImage.module.css";

export function CatalogueImage({ view, alt, size = "card", priority = false }: {
  view: CatalogueView;
  alt: string;
  size?: "card" | "main";
  priority?: boolean;
}) {
  const [x, y, width, height] = view.crop ?? [0, 0, 100, 100];
  const ratio = view.ratio ?? width / height;
  return (
    <span className={styles.stage}>
      <span className={styles.frame} style={{ aspectRatio: ratio, width: `min(100%, calc(100cqh * ${ratio}))` }}>
        <Image src={view.src} alt={alt} width={800} height={800}
          priority={priority} unoptimized={!!view.crop}
          sizes={size === "card" ? "285px" : "(max-width: 768px) 100vw, 550px"}
          style={{
            clipPath: catalogueOutline(view.src),
            position: "absolute", objectFit: "contain", maxWidth: "none", maxHeight: "none",
            width: 10000 / width + "%", height: 10000 / height + "%",
            left: -100 * x / width + "%", top: -100 * y / height + "%",
          }}
        />
      </span>
    </span>
  );
}
