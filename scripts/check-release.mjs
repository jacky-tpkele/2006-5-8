// Inspect Next's built output, not the source routes. A rendered product can
// still be unreachable if a legacy redirect takes precedence over the page.
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { JSDOM } from "jsdom";
import sharp from "sharp";

// A full-size source icon on every page can outweigh all of the CSS and JS combined.
for (const [file, size] of [
  ["src/app/icon.png", 48], ["public/favicon.png", 48],
  ["src/app/apple-icon.png", 180], ["public/apple-icon.png", 180],
  ["public/icon-192.png", 192], ["public/icon-512.png", 512],
]) {
  const bytes = readFileSync(file);
  const info = await sharp(bytes).metadata();
  assert.equal(info.format, "png");
  assert.deepEqual([info.width, info.height], [size, size], "Unexpected icon dimensions: " + file);
  assert(bytes.length < (size === 48 ? 8192 : 200000), "Unexpectedly large icon: " + file);
}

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

const homeBanner = "/assets/factory-home.webp";
const retiredPhoto = /\/assets\/(?:factory-home|blog\/exhibition|about\/building|(?:about|landing\/circuit-breakers)\/(?:factory-(?:building|\d+)|exhibition-\d+))\.(?:webp|png|jpe?g)$/i;

// Compare against the approved 7f45abf5 banner, independently of changes to the translations.
const homeCopy = {
  en: {
    title: "Your Solar DC & Low Voltage Supply Partner",
    tracks: ["SOLAR DC PROTECTION", "LOW VOLTAGE PROTECTION"],
    actions: ["Explore Solar DC Range", "Request Catalog & Quote"],
    stats: [["10+", "Years Manufacturing"], ["100+", "Countries Served"], ["1500V", "Solar DC Range"], ["72h", "Quotation SLA"]],
  },
  ru: {
    title: "Ваш поставщик решений для защиты на постоянном токе и низком напряжении",
    tracks: ["ЗАЩИТА НА ПОСТОЯННОМ ТОКЕ", "ЗАЩИТА НИЗКОГО НАПРЯЖЕНИЯ"],
    actions: ["Смотреть DC-решения", "Запросить каталог и цену"],
    stats: [["10+", "Лет производства"], ["100+", "Стран обслуживания"], ["1500V", "DC-диапазон"], ["72ч", "Срок расчёта"]],
  },
};

function checkHome(html, locale, prefix) {
  const page = JSDOM.fragment(rendered(html));
  const copy = homeCopy[locale];
  const hero = page.querySelector("main > section.hero-banner");
  assert(hero, "Missing homepage banner: " + locale);
  const bg = hero.querySelector('img.hero-banner-bg[aria-hidden="true"][alt=""]');
  assert(bg && imageSources(bg.outerHTML)[0] === homeBanner, "Missing decorative homepage image: " + locale);
  assert.equal(hero.querySelector("h1")?.textContent.trim(), copy.title, "Homepage title: " + locale);
  const tracks = [...hero.querySelectorAll("a.hero-banner-track")];
  assert.deepEqual(tracks.map(link => link.getAttribute("href")), [prefix + "/solar-dc-protection", prefix + "/products"],
    "Homepage product destinations: " + locale);
  assert.deepEqual(tracks.map(link => link.textContent.trim()), copy.tracks, "Homepage product labels: " + locale);
  const actions = hero.querySelector(".hero-banner-cta");
  assert.equal(actions?.querySelector("a")?.getAttribute("href"), prefix + "/solar-dc-protection", "Homepage range link: " + locale);
  assert.equal(actions.querySelector("a").textContent.trim(), copy.actions[0], "Homepage range label: " + locale);
  assert.equal(actions.querySelector("button")?.textContent.trim(), copy.actions[1], "Homepage quote button: " + locale);
  const stats = [...hero.querySelectorAll(".hero-banner-stats > div")];
  assert.deepEqual(stats.map(el => [el.querySelector("strong")?.textContent.trim(), el.querySelector("span")?.textContent.trim()]),
    copy.stats, "Homepage statistics: " + locale);
}

const manufacturerLinks = {
  "/mcb-manufacturer": ["category/mcb/smart-circuit-breaker", "dc-mcb"],
  "/ats-manufacturer": ["ats-w2r-2p", "ats-panel"],
  "/spd-manufacturer": ["ac-spd-4p", "category/spd/dc-spd#replacement"],
  "/combiner-box-manufacturer": ["distribution-boxes", "distribution-boxes/configurator?type=dc"],
  "/energy-meter-manufacturer": ["add-single-phase-energy-meter", "dds-series-energy-meter"],
  "/voltage-protector-manufacturer": ["czva2", "pn2-vafdm"],
};

function checkManufacturer(html, path, prefix) {
  const page = JSDOM.fragment(rendered(html));
  const address = prefix + path;
  const figure = page.querySelector("section.mfr-hero figure.mfr-example[data-product-silhouette]");
  const image = figure?.querySelector("img[src]");
  assert(figure?.dataset.productSilhouette === path.slice(1) && image, "Missing product silhouette: " + address);
  if (path === "/ats-manufacturer") {
    assert.match(image.getAttribute("style") ?? "", /clip-path:\s*polygon\(/, "Missing ATS outline: " + address);
  }
  const questions = page.querySelector("section#buyer-questions");
  assert(questions && page.querySelector("#buyer-checks"), "Missing buyer questions or checks: " + address);
  for (const target of manufacturerLinks[path]) {
    const href = prefix + "/products/" + target;
    assert(questions.querySelector('a[href="' + href + '"]')?.textContent.trim(), address + " missing buyer link " + href);
  }
}

// Include model pages that Next prerendered even if they have no sitemap entry.
let modelPages = 0;
for (const file of readdirSync(".next/server/app", { recursive: true })) {
  if (!file.endsWith(".html")) continue;
  const html = read("server/app/" + file);
  if (html.includes("factory-home.webp") && !/^(en|ru)\.html$/.test(file)) {
    assert(!imageSources(html).includes(homeBanner), "Homepage banner used outside the homepage: " + file);
  }
  if (!html.includes('class="product-detail-info"')) continue;
  const markup = rendered(html);
  if (!markup.includes('class="product-detail-info"')) continue;
  modelPages++;
  assert.equal((markup.match(/\sdata-model-gallery(?=[=\s>])/g) ?? []).length, 1, "Missing or duplicate model gallery: " + file);
  const figure = markup.match(/<figure\b[^>]*\bdata-model-gallery[^>]*>[\s\S]*?<\/figure>/)?.[0];
  assert(figure, "Missing original gallery: " + file);
  assert.doesNotMatch(figure, /clip-path:|object-fit:\s*cover|CatalogueImage-module/, "Cropped model photo: " + file);
  const item = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map(match => JSON.parse(match[1])).find(schema => schema["@type"] === "ItemPage");
  assert(Array.isArray(item?.image) && item.image.length, "Missing model image list: " + file);
  const sources = item.image.map(url => new URL(url).pathname);
  // One full-size photo, then one thumbnail for every original, in order.
  assert.deepEqual(imageSources(figure), [sources[0], ...sources], "Wrong model gallery order: " + file);
  assert.equal((markup.match(/\sid="model-documents"/g) ?? []).length, 1, "Missing or duplicate model documents: " + file);
}
assert(modelPages > 0, "No rendered product detail pages found");

const companyPages = ["", "/about", ...Object.keys(manufacturerLinks)];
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
  "/aboutabout", "/products/din-rail-energy-meter-0", "/products/category/combiner-boxcombiner",
  "/products/category/mcb/dc-mcbdc-mcb", "/products/category/energy-metermeter",
  "/blog/pv-combiner-box-fusing-vs-breaker", "/blog/dc-circuit-breaker-everything-you-need-to-know",
  "/blog/dc-circuit-breaker-for-solar-systems", "/blog/solar-spd-installation",
]);
for (const old of [...retiredPaths, "/ru/blog/solar-pv-protection-guide",
  "/ru/blog/pv-combiner-box-fusing-vs-breaker", "/ru/blog/dc-circuit-breaker-everything-you-need-to-know"]) {
  const rule = redirectFor(old);
  assert(rule && (rule.statusCode === 308 || rule.permanent), "Missing permanent redirect for " + old);
  const target = rule.destination.split("#")[0];
  assert.equal(target.startsWith("/ru/"), old.startsWith("/ru/"), "Changed language on " + old);
  assert(!redirectFor(target) && !retiredPaths.has(target), "Chained redirect for " + old);
  // A CMS article may not be available when building offline.
  if (!target.includes("/blog/")) {
    assert(paths.includes(target.replace(/^\/ru\/guides\//, "/guides/")), "Unknown redirect target " + target);
  }
}
for (const invalid of ["/&", "/$", "/products/not-a-real-item"]) {
  assert(!redirectFor(invalid), "Unexpected catch-all for " + invalid);
}
const { routes } = JSON.parse(read("prerender-manifest.json"));
for (const path of paths) {
  const redirect = redirectFor(path);
  assert(!redirect, path + " is shadowed by " + redirect?.source);
  const route = path === "/" ? "/en" : /^\/ru(?:\/|$)/.test(path) ? path : "/en" + path;
  // Live CMS posts can be generated on demand and have no local HTML at build time.
  if (!routes[route]) continue;
  const html = read("server/app" + route + ".html");
  if (route.startsWith("/ru/") || route === "/ru") {
    const sw = rendered(html);
    assert(sw.includes('rel="canonical" href="https://www.tpkele.com' + route + '"'), "Russian canonical: " + path);
    assert(sw.includes('hrefLang="ru" href="https://www.tpkele.com' + route + '"') ||
      sw.includes('hreflang="ru" href="https://www.tpkele.com' + route + '"'), "Missing Russian alternate: " + path);
    assert.doesNotMatch(sw, /Читать на английском|Материалы на английском языке|Technical Insights &amp; Buyer Guides|\(англ\.\)/, "Stale language label: " + path);
  }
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
    const html = appPage(locale, path);
    // Only the single background verified inside the homepage hero is exempt.
    assert.deepEqual(imageSources(html).filter(src => retiredPhoto.test(src)), path === "" ? [homeBanner] : [],
      "Unexpected factory or exhibition image on /" + locale + path);
    if (path === "") checkHome(html, locale, prefix);
    if (manufacturerLinks[path]) checkManufacturer(html, path, prefix);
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
  for (const [product, target, label] of [
    ["smart-circuit-breaker", "/guides/wifi-circuit-breaker-buying-guide#sample-request",
      prefix ? "Запросить характеристики образца" : "Request a sample feature list"],
    ["ac-mcb", "/guides/ac-mcb-selection-guide#c-curve-quote",
      prefix ? "Запросить цены по списку" : "Request a line-by-line quote"],
  ]) {
    const page = JSDOM.fragment(rendered(appPage(locale, "/products/" + product)));
    assert(page.querySelector('main a[href="' + prefix + target + '"]'), "Missing buyer checklist on " + product);
    assert([...page.querySelectorAll("main button")].some(button => button.textContent.trim() === label),
      "Missing direct inquiry on " + product);
    const [guidePath, id] = target.split("#");
    assert(appPage(locale, guidePath).includes('id="' + id + '"'), "Missing section " + target);
  }
  // Category pages use the request's series filter. Check them via HTTP after startup.
  for (const slug of ["wifi-smart-mcb-1p", "wifi-smart-mcb-2p", "wifi-earthleakage-mcb"]) {
    const model = appPage(locale, "/products/" + slug);
    const energy = locale === "ru" ? "0–9999 кВт·ч" : "0–9999 kWh";
    const voltage = locale === "ru" ? "220 В / 110 В" : "220 V / 110 V";
    const content = JSDOM.fragment(rendered(model)).querySelector("main")?.textContent ?? "";
    assert(model.includes("/guides/wifi-circuit-breaker-buying-guide") && content.includes(energy) && content.includes(voltage),
      "Missing model-specific voltage, metering data or guide " + locale + "/" + slug);
  }
  assert(paths.includes(guide), "Missing canonical combiner box guide");
  // Both guide editions must be discoverable and canonical in their own language.

  for (const path of guidePaths) {
    // Count actual rendered elements, excluding data serialized by React.
    const article = rendered(appPage(locale, path));
    const address = prefix + path;
    assert(article.includes('rel="canonical" href="https://www.tpkele.com' + address + '"'), "Guide canonical: " + prefix + path);
    assert.equal((article.match(/<h1\b/g) ?? []).length, 1, "Missing guide title: " + prefix + path);
    assert(paths.includes(address), "Missing localized guide: " + address);
    if (locale === "ru") {
      assert.match(JSDOM.fragment(article).querySelector("h1")?.textContent ?? "", /[А-Яа-я]/, "English title on " + address);
    }
    assert.equal((article.match(/\sid="model-details"/g) ?? []).length, 1, "Missing or duplicate model details: " + address);
    assert.equal((article.match(/<a\b[^>]*\sclass="next-step-card"[^>]*>/g) ?? []).length, 4,
      "Expected four next-step cards: " + address);
    assert(article.includes('href="' + prefix + '/resources/buyer-support#upload"'), "Missing file upload link: " + address);
    assert.doesNotMatch(article.replace(/%2f/gi, "/"), /\/images\/(?:guides\/|blog\/smart-distribution-monitoring-concept\.webp)/i,
      "Retired guide image: " + address);
    if (checklistGuides.has(path)) {
      assert.equal((article.match(/<fieldset\b/g) ?? []).length, 1, "Missing or duplicate buyer checklist: " + address);
      assert(article.includes(locale === "ru" ? "Проверить запрос" : "Review quote request"), "Missing review action: " + address);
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
