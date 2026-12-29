import { categorySlugMap, products, site, type ProductCategory } from "@/data/site";
import { getProducts } from "@/lib/i18n";
import { categoryLabel } from "@/lib/category-label";

export const CONSENT_CHANGED = "tpkele:cookie-consent";
type Consent = "accepted" | "rejected";
type TagWindow = Window & { gtag?: (...args: unknown[]) => void };
type Fields = Record<string, string | number | boolean>;
export type InquirySource = { surface: "modal" | "contact" | "configurator" | "trade_support"; intent?: string };

export function cookieConsent(): Consent | null {
  try {
    const value = window.localStorage.getItem("cookie-consent");
    return value === "accepted" || value === "rejected" ? value : null;
  } catch {
    return null;
  }
}

export function chooseConsent(value: Consent) {
  try {
    window.localStorage.setItem("cookie-consent", value);
    window.dispatchEvent(new Event(CONSENT_CHANGED));
  } catch {
    // Storage can be unavailable. Do not turn on analytics without a saved choice.
  }
}

// Never use query parameters, arbitrary URL segments, product labels or free text as tags.
const productCodes = new Map<string, string>([
  ...products.map(({ name, slug }) => [name, slug] as const),
  ...["en", "ru"].flatMap(locale => getProducts(locale).map(({ name, slug }) => [name, slug] as const)),
  ...Object.entries(categorySlugMap).map(([key, slug]) => [categoryLabel(key as ProductCategory, true), slug] as const),
  ...Object.entries(categorySlugMap),
  ["AC MCB", "ac-mcb"], ["DC MCB", "dc-mcb"], ["Smart Wi-Fi MCB", "smart-circuit-breaker"],
  ["RCBO Australia NZ", "rcbo-australia-new-zealand"], ["Solar DC & LV Protection", "solar-dc-protection"],
  ["1P+N 18mm Type A RCBO", "1pn-rcbo"],
  ["Solar DC Protection", "solar-dc-protection"],
  // DC SPD and Energy Meter already match the catalog and category above.
  ["PV Combiner Box", "combiner-box"], ["PV Protection System", "distribution-boxes"],
  ["Distribution Boxes", "distribution-boxes"], ["Распределительные щиты", "distribution-boxes"],
  ["Distribution Box Configurator", "distribution-boxes"], ["AC Distribution Box", "ac-distribution-box"],
  ["DC Distribution Box", "dc-distribution-box"], ["ATS Panel", "ats-panel"],
  ["Щит постоянного тока", "dc-distribution-box"], ["Щит переменного тока", "ac-distribution-box"], ["Щит АВР", "ats-panel"],
  // Keep the long bilingual enclosure specifications out of the analytics client bundle.
  ["Enclosures", "enclosures"], ["Корпуса щитов", "enclosures"],
  ["HT Waterproof Distribution Box", "enclosure-ht"], ["Влагозащищённый щит HT", "enclosure-ht"],
  ["HA Waterproof Distribution Box", "enclosure-ha"], ["Влагозащищённый щит HA", "enclosure-ha"],
  ["HV Waterproof Distribution Box", "enclosure-hv"], ["Влагозащищённый щит HV", "enclosure-hv"],
  ["TPMS / TPMF Indoor Distribution Box", "enclosure-ms-mf"], ["Щиты для помещений TPMS / TPMF", "enclosure-ms-mf"],
  ["PZ30 Metal Distribution Box", "enclosure-pz30"], ["Металлический щит PZ30", "enclosure-pz30"],
  ["OEM/ODM Project", "oem"], ["Проект OEM/ODM", "oem"],
]);
const intents = new Set(["quote", "factory", "catalog", "datasheet", "specs", "technical", "technical-support", "support"]);
const knownPaths = new Set([
  "/tools/wifi-breaker-oem-checklist",
  "/", "/contact", "/about", "/privacy-policy", "/solar-dc-protection", "/blog", "/projects", "/products",
  "/projects/mongolia-ulaanbaatar-battery-storage", "/projects/zimbabwe-sirdc-solar-project",
  "/guides/dc-spd-selection-guide", "/guides/din-rail-energy-meter-guide",
  "/guides/pv-combiner-box-guide", "/guides/solar-pv-protection-system-guide",
  "/blog/complete-guide-to-dc-circuit-breaker-how-it-works-and-selection-tips",
  "/blog/how-to-choose-a-dc-circuit-breaker-for-solar-pv-and-battery-storage-systems",
  "/blog/ac-miniature-circuit-breaker-mcb-technical-guide-to-ratings-curves-selection-202",
  "/resources/standards-database/iec-61643-12", "/resources/standards-database/iec-62053-21",
  "/blog/application-scenarios", "/blog/comparisons", "/blog/faqs", "/blog/product-knowledge", "/blog/selection-guides",
  "/products/distribution-boxes/configurator", "/products/enclosures", "/products/category/spd/ac-spd",
  "/products/category/mcb/smart-circuit-breaker",
  "/products/category/spd/dc-spd", "/resources", "/resources/application-solutions", "/resources/buyer-support",
  "/resources/faq", "/resources/technical-guides", "/resources/market-access-advisor", "/resources/standards-database",
  ...Array.from(productCodes.values(), (slug) => "/products/" + slug),
  ...Object.values(categorySlugMap).flatMap((slug) => ["/products/category/" + slug, "/" + slug + "-manufacturer"]),
]);

function pathWithoutLocale(path: string) {
  return path.split(/[?#]/, 1)[0].replace(/^\/(en|ru)(?=\/|$)/, "").replace(/\/$/, "") || "/";
}

// Published articles have a site-provided canonical. A preview, arbitrary slug,
// opaque identifier or unknown URL must not become an analytics dimension.
function publishedPath(path: string) {
  if (!/^\/(blog|guides|resources\/standards-database)\/[a-z][a-z0-9-]{2,160}$/.test(path)) return false;
  if (/\d{7}|[a-f0-9]{8}-[a-f0-9]{4}-|[a-f0-9]{16}/.test(path)) return false;
  const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.getAttribute("href");
  if (!canonical) return false;
  try {
    const url = new URL(canonical, site.url);
    return url.origin === site.url && !url.search && !url.hash && pathWithoutLocale(url.pathname) === path;
  } catch {
    return false;
  }
}

function safePath(path: string, currentPage = false) {
  const clean = pathWithoutLocale(path);
  if (knownPaths.has(clean) || (currentPage && publishedPath(clean))) return clean;
  if (clean.startsWith("/blog/")) return "/blog/article";
  if (clean.startsWith("/guides/")) return "/guides/article";
  if (clean.startsWith("/products/")) return "/products/other";
  if (clean.startsWith("/resources/")) return "/resources/other";
  return "/other";
}

const knownReferrers = new Set([
  "google.com", "www.google.com", "bing.com", "www.bing.com", "yandex.ru", "yandex.com", "ya.ru",
  "duckduckgo.com", "search.yahoo.com", "www.linkedin.com", "www.facebook.com", "www.youtube.com",
  "enfsolar.com", "www.enfsolar.com", "enf.com.cn", "www.enf.com.cn", "thepvindex.com", "www.thepvindex.com",
]);

function safeReferrer() {
  if (!document.referrer) return "";
  try {
    const url = new URL(document.referrer);
    if (url.origin === site.url) return site.url + safePath(url.pathname);
    if (knownReferrers.has(url.hostname)) return "https://" + url.hostname + "/";
  } catch {
    // Unknown referrers do not contribute any URL data.
  }
  return "";
}

export function safePage() {
  const path = safePath(window.location.pathname, true);
  const language = /^\/ru(\/|$)/.test(window.location.pathname) ? "ru" : "en";
  const prefix = language === "ru" ? "/ru" : "";
  return {
    source_path: path,
    site_language: language,
    page_location: site.url + prefix + path,
    page_referrer: safeReferrer(),
    page_title: "TPKELE " + path,
  };
}

function emit(name: string, fields: Fields) {
  try {
    if (cookieConsent() === "accepted") (window as TagWindow).gtag?.("event", name, fields);
  } catch {
    // Analytics failures must never block a contact action or alter a submission result.
  }
}

export function inquiryIntent(intent?: string) {
  return intent && intents.has(intent) ? intent : "general";
}

export function trackInquiry(event: "inquiry_open" | "inquiry_start" | "inquiry_submit", source: InquirySource, product?: string) {
  try {
    if (cookieConsent() !== "accepted") return;
    const fields = {
      ...safePage(),
      inquiry_surface: source.surface,
      inquiry_intent: inquiryIntent(source.intent),
      product_code: productCodes.get(product ?? "") ?? "other",
    };
    emit(event, fields);
    // Keep the original page when navigation happens while the request is pending.
    if (event === "inquiry_submit") {
      return (confirmed: boolean) => emit(confirmed ? "generate_lead" : "inquiry_error", fields);
    }
  } catch {
    // No tracking if the page context is unavailable.
  }
}

// Count the first edit of an inquiry, not a modal view, focus, prefill or retry.
// The lead form resets on success. Other form instances expire when unmounted.
const startedForms = new WeakSet<HTMLFormElement>();

export function trackInquiryStart(event: Event) {
  try {
    const control = event.target;
    if (!(control instanceof HTMLInputElement || control instanceof HTMLSelectElement || control instanceof HTMLTextAreaElement)) return;
    const form = control.form;
    if (!form || startedForms.has(form)) return;
    const surface = form.matches(".lead-form") ? (form.closest(".inquiry-modal") ? "modal" : "contact")
      : form.hasAttribute("data-configurator") ? "configurator"
      : form.matches(".bts-form-shell") ? "trade_support" : null;
    if (!surface || cookieConsent() !== "accepted") return;
    startedForms.add(form);
    form.addEventListener("reset", () => startedForms.delete(form), { once: true });
    const intent = surface === "trade_support" ? "quote" : form.dataset.inquiryIntent;
    // Only the catalog selector can supply a label for the existing product allowlist.
    const product = surface === "configurator" ? "Distribution Box Configurator"
      : form.querySelector<HTMLSelectElement>("select[name=product]")?.value;
    trackInquiry("inquiry_start", { surface, intent }, product);
  } catch {
    // A blocked tracker must not interrupt editing.
  }
}

export function trackContactClick(event: MouseEvent) {
  try {
    if (cookieConsent() !== "accepted" || !(event.target instanceof Element)) return;
    const link = event.target.closest<HTMLAnchorElement>("a[href]");
    if (!link) return;
    const channel = link.protocol === "mailto:" ? "email" : link.protocol === "tel:" ? "phone"
      : link.protocol === "https:" && ["wa.me", "api.whatsapp.com"].includes(link.hostname) ? "whatsapp" : null;
    if (!channel) return;
    const form = link.closest("form");
    const surface = link.closest(".inquiry-modal") ? "modal" : form?.matches(".lead-form") ? "contact"
      : link.closest(".bts-page") ? "trade_support"
      : form?.hasAttribute("data-configurator") ? "configurator" : link.closest("header") ? "header"
      : link.closest("footer") ? "footer" : "page";
    const product = form?.querySelector<HTMLSelectElement>("select[name=product]")?.value;
    emit("contact_click", {
      ...safePage(),
      contact_channel: channel,
      inquiry_surface: surface,
      inquiry_intent: inquiryIntent(form?.dataset.inquiryIntent),
      product_code: surface === "configurator" ? "distribution-boxes" : productCodes.get(product ?? "") ?? "other",
      link_url: "",
    });
  } catch {
    // No tracking for malformed or inaccessible links.
  }
}

export function trackConfigurator(event: string, params: Record<string, unknown>) {
  try {
    if (cookieConsent() !== "accepted" || !["configurator_start", "configurator_step", "configurator_add", "configurator_submit"].includes(event)) return;
    const fields: Fields = { ...safePage() };
    if (typeof params.source === "string") {
      const source = params.source;
      if (source === "direct" || source === "projects" || source === "mongolia-ulaanbaatar-battery-storage") fields.source = source;
      else fields.source = safePath(source);
    }
    if (typeof params.flow === "string" && ["empty", "ac", "dc", "help"].includes(params.flow)) fields.flow = params.flow;
    if (params.mode === "help" || params.mode === "config") fields.mode = params.mode;
    if (params.preset === true) fields.preset = true;
    for (const key of ["step", "items"]) {
      const value = params[key];
      if (typeof value === "number" && Number.isSafeInteger(value) && value >= 0) fields[key] = value;
    }
    emit(event, fields);
  } catch {
    // Keep the configurator usable if analytics is blocked.
  }
}
