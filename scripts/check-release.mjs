// Inspect Next's built output, not the source routes. A rendered product can
// still be unreachable if a legacy redirect takes precedence over the page.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (file) => readFileSync(".next/" + file, "utf8");
const { redirects } = JSON.parse(read("routes-manifest.json"));
const redirectFor = (path) => redirects.find((rule) => new RegExp(rule.regex, "i").test(path));
const appPage = (locale, path) => read("server/app/" + locale + path + ".html");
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

for (const locale of ["en", "ru"]) {
  const prefix = locale === "en" ? "" : "/" + locale;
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
  for (const path of paths.filter((path) => path.startsWith("/guides/"))) {
    const article = appPage(locale, path);
    assert(article.includes('rel="canonical" href="https://www.tpkele.com' + path + '"'), "Guide canonical: " + prefix + path);
    assert.equal((article.match(/<h1\b/g) ?? []).length, 1, "Missing guide title: " + prefix + path);
    assert(!paths.includes("/ru" + path), "Duplicate English guide: " + path);
    if (/\/(wifi-circuit-breaker-buying|ac-mcb-selection|dc-mcb-selection|ats-selection|voltage-protector-selection)-guide$/.test(path)) {
      assert.equal((article.match(/<fieldset\b/g) ?? []).length, 1, "Missing or duplicate buyer checklist: " + path);
      assert(article.includes("Review quote request"), "Missing review action: " + path);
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
console.log("Checked " + paths.length + " sitemap routes, product pages, guides and legacy redirects.");
