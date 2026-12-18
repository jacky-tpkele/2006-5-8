// Inspect Next's built output, not the source routes. A rendered product can
// still be unreachable if a legacy redirect takes precedence over the page.
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";

const read = (file) => readFileSync(".next/" + file, "utf8");
const { redirects } = JSON.parse(read("routes-manifest.json"));
const redirectFor = (path) => redirects.find((rule) => new RegExp(rule.regex, "i").test(path));
const appPage = (locale, path) => read("server/app/" + locale + path + ".html");
const rendered = (html) => html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");

// Only rendered image sources count. A serialized product list can contain unused assets.
function imageSources(html) {
  const sources = [];
  for (const [, src] of rendered(html).matchAll(/<img\b[^>]*?\ssrc="([^"]+)"/gi)) {
    const url = new URL(src.replaceAll("&amp;", "&"), "https://www.tpkele.com");
    // Next Image wraps a percent-encoded path in /_next/image?url=...&w=...
    const asset = url.pathname === "/_next/image" ? url.searchParams.get("url") : url.pathname;
    if (asset) sources.push(asset.replace(/%2f/gi, "/").split(/[?#]/)[0]);
  }
  return sources;
}

// Include model pages that Next prerendered even if they have no sitemap entry.
let modelPages = 0;
for (const file of readdirSync(".next/server/app", { recursive: true })) {
  if (!file.endsWith(".html")) continue;
  const html = read("server/app/" + file);
  if (!html.includes('class="product-detail-info"')) continue;
  const markup = rendered(html);
  if (!markup.includes('class="product-detail-info"')) continue;
  modelPages++;
  assert.equal((markup.match(/\sdata-model-gallery(?=[=\s>])/g) ?? []).length, 1, "Missing or duplicate model gallery: " + file);
  assert.equal((markup.match(/\sid="model-documents"/g) ?? []).length, 1, "Missing or duplicate model documents: " + file);
}
assert(modelPages > 0, "No rendered product detail pages found");

const companyPages = [
  "", "/about", "/mcb-manufacturer", "/spd-manufacturer", "/ats-manufacturer",
  "/combiner-box-manufacturer", "/energy-meter-manufacturer", "/voltage-protector-manufacturer",
];
const retiredPhoto = /\/assets\/(?:factory-home|blog\/exhibition|about\/building|(?:about|landing\/circuit-breakers)\/(?:factory-(?:building|\d+)|exhibition-\d+))\.(?:webp|png|jpe?g)$/i;
const liveProducts = [
  "ac-spd-4p", "dc-spd-2p", "ats-panel", "ats-st-2p", "ats-st-4p",
  "ats-w2r-2p", "ats-w2r-3p", "ats-w2r-4p",
];

const sitemap = read("server/app/sitemap.xml.body");
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
assert(paths.length > 0, "Empty sitemap");
const retiredPaths = new Set([
  "/products/dc-isolator", "/products/rccb-rcbo", "/products/dc-mcb-1p-2p-3p-4p",
  "/products/products/metal-box-series", "/solutions", "/blog/pv-combiner-box-components",
  "/blog/pv-combiner-box-selection", "/blog/dc-spd-installation",
  "/blog/surge-protection-basics", "/blog/solar-pv-protection-guide",
]);
const { routes } = JSON.parse(read("prerender-manifest.json"));
for (const path of paths) {
  const redirect = redirectFor(path);
  assert(!redirect, path + " is shadowed by " + redirect?.source);
  const route = path === "/" ? "/en" : /^\/ru(?:\/|$)/.test(path) ? path : "/en" + path;
  // Live CMS posts can be generated on demand and have no local HTML at build time.
  if (!routes[route]) continue;
  const html = read("server/app" + route + ".html");
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  assert(title && (title.match(/\bTPKELE\b/gi) ?? []).length <= 1, "Missing or duplicated title: " + path);
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1, "Expected one main heading on " + path);
  assert(!html.includes("https://www.tpkele.com/logo.png") && !html.includes("https://www.tpkele.com/search?q="),
    "Invalid organization or search URL: " + path);
  assert(!html.includes('"@type":"AggregateOffer"') && !html.includes("https://schema.org/InStock"),
    "Unverified price or availability on quote-only page: " + path);
  if (!/^\/(?:ru\/)?(?:guides|projects|blog)\//.test(path)) continue;
  for (const [, href] of html.matchAll(/<a\b[^>]*?\bhref="(\/[^"]*)"/g)) {
    const target = href.split(/[?#]/)[0].replace(/^\/(?:ru|en)\//, "/");
    assert(!retiredPaths.has(target) || paths.includes(target), path + " links to " + target);
  }
  const journey = html.match(/<nav\b[^>]*class="blog-rich__journey"[^>]*>([\s\S]*?)<\/nav>/)?.[1] ?? "";
  for (const [tag] of journey.matchAll(/<a\b[^>]*>/g)) {
    const id = tag.match(/href="#([^"]+)"/)?.[1];
    assert(id && html.includes('id="' + id + '"'), path + " has a broken step: " + tag);
  }
}
for (const family of ["ats", "ac-spd", "dc-spd"]) {
  const path = "/products/" + family;
  assert.equal(redirectFor(path + "-123")?.destination, path, "Lost legacy redirect for " + path);
}

const guidePaths = paths.filter(path => path.startsWith("/guides/"));
const checklistGuides = new Set([
  "/guides/wifi-circuit-breaker-buying-guide", "/guides/ac-mcb-selection-guide",
  "/guides/dc-mcb-selection-guide", "/guides/ats-selection-guide",
  "/guides/voltage-protector-selection-guide", "/guides/dc-spd-selection-guide",
  "/guides/din-rail-energy-meter-guide", "/guides/pv-combiner-box-guide",
  "/guides/solar-pv-protection-system-guide",
]);
assert.equal(new Set(guidePaths).size, 11, "Expected 11 canonical guide routes");
for (const path of checklistGuides) assert(guidePaths.includes(path), "Missing buyer guide: " + path);

for (const locale of ["en", "ru"]) {
  const prefix = locale === "en" ? "" : "/" + locale;
  const companyRoutes = [...companyPages];
  if (paths.includes(prefix + "/blog/tpkele-snec-2026")) companyRoutes.push("/blog/tpkele-snec-2026");
  for (const path of companyRoutes) {
    for (const src of imageSources(appPage(locale, path))) {
      assert(!retiredPhoto.test(src), "Retired factory or exhibition photo on /" + locale + path + ": " + src);
    }
  }
  for (const path of ["/projects", "/projects/mongolia-ulaanbaatar-battery-storage", "/projects/zimbabwe-sirdc-solar-project"]) {
    for (const src of imageSources(appPage(locale, path))) {
      assert(!src.endsWith("/mongolia-layout-2.webp"), "Retired project image on /" + locale + path);
    }
  }
  const solar = appPage(locale, "/solar-dc-protection");
  const dc = appPage(locale, "/products/dc-mcb");
  for (const slug of ["dc-mcb", "dc-mcb-2p", "dc-spd", "dc-spd-2p", "category/combiner-box"]) {
    assert(solar.includes('href="' + prefix + '/products/' + slug + '"'), "Missing solar product link: " + slug);
  }
  for (const slug of liveProducts) {
    const path = "/products/" + slug;
    const html = appPage(locale, path);
    assert(paths.includes(prefix + path), "Missing product in sitemap: " + prefix + path);
    assert.match(html, /<h1\b[^>]*>[^<]+/, "Missing product title: " + slug);
    assert(html.includes('rel="canonical" href="https://www.tpkele.com' + prefix + path + '"'),
      "Unexpected product canonical: " + prefix + path);
  }
  for (const [family, model] of [["ac-spd", "ac-spd-4p"], ["dc-spd", "dc-spd-2p"]]) {
    const html = appPage(locale, "/products/" + family);
    assert(html.includes('href="#selection-guide"') && html.includes('id="selection-guide"'),
      "Broken series guide: " + family);
    assert(html.includes('href="' + prefix + '/products/' + model + '"'), "Missing product link: " + model);
  }
  const guide = "/guides/pv-combiner-box-guide";
  // Category pages use the request's series filter. Check them via HTTP after startup.
  for (const slug of ["wifi-smart-mcb-1p", "wifi-smart-mcb-2p", "wifi-earthleakage-mcb"]) {
    const model = appPage(locale, "/products/" + slug);
    assert(model.includes("/guides/wifi-circuit-breaker-buying-guide") && model.includes("0–9999 kWh"),
      "Missing model-specific metering data or guide " + slug);
  }
  assert(paths.includes(guide), "Missing canonical combiner box guide");
  // The /ru navigation shell and legacy redirects still work while the
  // article itself is in English. Only the canonical article is advertised.
  for (const path of guidePaths) {
    // Count actual rendered elements, excluding data serialized by React.
    const article = rendered(appPage(locale, path));
    const address = prefix + path;
    assert(article.includes('rel="canonical" href="https://www.tpkele.com' + path + '"'), "Guide canonical: " + prefix + path);
    assert.equal((article.match(/<h1\b/g) ?? []).length, 1, "Missing guide title: " + prefix + path);
    assert(!paths.includes("/ru" + path), "Duplicate English guide: " + path);
    assert.equal((article.match(/\sid="model-details"/g) ?? []).length, 1, "Missing or duplicate model details: " + address);
    assert.equal((article.match(/<a\b[^>]*\sclass="next-step-card"[^>]*>/g) ?? []).length, 4,
      "Expected four next-step cards: " + address);
    assert.match(article, /<a\b[^>]*\shref="\/resources\/buyer-support#upload"/, "Missing file upload link: " + address);
    assert.doesNotMatch(article.replace(/%2f/gi, "/"), /\/images\/(?:guides\/|blog\/smart-distribution-monitoring-concept\.webp)/i,
      "Retired guide image: " + address);
    if (checklistGuides.has(path)) {
      assert.equal((article.match(/<fieldset\b/g) ?? []).length, 1, "Missing or duplicate buyer checklist: " + address);
      assert(article.includes("Review quote request"), "Missing review action: " + address);
    }
  }
  for (const family of ["dc-spd", "ac-spd", "smart-circuit-breaker"]) {
    const parent = family === "smart-circuit-breaker" ? "mcb" : "spd";
    const catalog = appPage(locale, "/products/category/" + parent + "/" + family);
    const series = appPage(locale, "/products/" + family);
    const title = (markup) => markup.match(/<title>([^<]+)<\/title>/)?.[1];
    assert.notEqual(title(catalog), title(series), "Repeated catalog title: " + family);
    const id = parent === "mcb" ? "manufacturer-questions" : "replacement";
    assert(series.includes('href="' + prefix + '/products/category/' + parent + '/' + family + '#' + id + '"')
      && catalog.includes('id="' + id + '"'), "Broken catalog link: " + prefix + "/" + family);
  }
  for (const old of ["/blog/pv-combiner-box-guide", "/guides/pv-combiner-box-selection-guide"]) {
    const dest = redirectFor(prefix + old)?.destination;
    assert.equal(dest?.replace("/:locale/", "/" + locale + "/"), prefix + guide, "Broken redirect: " + old);
  }
  for (let poles = 1; poles <= 4; poles++) {
    assert(dc.includes('href="' + prefix + '/products/dc-mcb-' + poles + 'p"'), "Missing DC MCB model: " + poles);
    const html = appPage(locale, "/products/dc-mcb-" + poles + "p");
    assert(!html.includes('"120V / 230V / 400V AC"'), "AC metadata on DC MCB " + poles + "P");
  }
}
console.log("Checked " + paths.length + " sitemap routes, " + modelPages + " model pages, company and project images, guides and legacy redirects.");
