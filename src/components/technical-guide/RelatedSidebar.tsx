import GuidePhoto from "./GuidePhoto";
import type { Photo } from "@/data/guides/images";
import Link from "next/link";

type RelatedProduct = {
  name: string;
  href: string;
  desc: string;
  photo?: Photo;
};

type RelatedSidebarProps = {
  items: RelatedProduct[];
  ru?: boolean;
};

export default function RelatedSidebar({ items, ru = false }: RelatedSidebarProps) {
  return (
    <div className="tpk-guide__sidebarCard">
      <div className="tpk-guide__sidebarTitleRow">
        <h3>{ru ? "По теме" : "Related Products"}</h3>
        <Link href={ru ? "/ru/products" : "/products"}>{ru ? "Все товары →" : "View All →"}</Link>
      </div>
      <div className="tpk-guide__productList">
        {items.map((item) => (
          <Link key={item.name} href={ru ? "/ru" + item.href : item.href} className="tpk-guide__productItem">
            {item.photo && (
              <div className="tpk-guide__productThumb">
                <GuidePhoto photo={item.photo} view="thumb" />
              </div>
            )}
            <div style={item.photo ? undefined : { gridColumn: "1 / -1" }}>
              <strong>{item.name}</strong>
              <p>{item.desc}</p>
              <span>{ru ? "О товаре →" : "View Product →"}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
