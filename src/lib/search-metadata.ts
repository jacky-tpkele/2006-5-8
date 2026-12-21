import { site } from "@/data/site";

// The locale layout appends the brand to plain titles. A supplied title can
// already carry it in a suffix, in a translation, or in the article subject.
export function pageTitle(title: string) {
  return /\bTPKELE\b/i.test(title) ? { absolute: title } : title;
}

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${site.url}/#organization`,
  name: site.name,
  alternateName: "Wenzhou TPKELE Electric Co., Ltd",
  url: site.url,
  logo: new URL("/icon-512.png", site.url).href,
  description: site.description,
  email: site.email,
  telephone: site.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Wenzhou",
    addressRegion: "Zhejiang",
    streetAddress: site.address,
    addressCountry: "CN",
  },
  sameAs: [
    site.social.linkedin,
    "https://www.enfsolar.com/tpkele-electric?directory=component&list=combiner_box",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "Sales",
    email: site.email,
    telephone: site.phone,
  },
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
  publisher: { "@id": organizationSchema["@id"] },
};
