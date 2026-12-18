import { CatalogueImage } from "@/components/CatalogueImage";
import { catalogueViews } from "@/data/catalogue-views";
import { InquiryModal } from "@/components/InquiryModal";
import { options } from "./data";

export function OptionsGrid() {
  return (
    <section className="section">
      <div className="section-heading centered">
        <p className="eyebrow">Available Options</p>
        <h2>AC MCB Pole Configurations</h2>
      </div>
      <div className="cb-options-grid">
        {options.map((o) => (
          <InquiryModal
            key={o.name}
            triggerLabel={o.name}
            triggerClassName="cb-option-card"
            triggerContent={
              <>
                <div className="cb-option-media">
                  <CatalogueImage view={catalogueViews(o.slug, o.image)[0]} alt={o.name} />
                </div>
                <div className="cb-option-body">
                  <h3>{o.name}</h3>
                  <p>{o.description}</p>
                </div>
              </>
            }
            product={o.name}
            intent="quote"
          />
        ))}
      </div>
    </section>
  );
}
