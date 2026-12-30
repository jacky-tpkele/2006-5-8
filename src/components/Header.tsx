"use client";

import { type KeyboardEvent, type MouseEvent, useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import Image from "next/image";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import "@/components/blog-hub.css";
import { manufacturerMenu, resourcesMenu, navItems, productMenu, products, site, type ProductCategory } from "@/data/site";
import { getProducts } from "@/lib/i18n";

// 导航项 href → messages 里的 key，用于把菜单文案国际化
const NAV_LABEL_KEYS: Record<string, string> = {
  "/": "home",
  "/products": "products",
  "/projects": "projects",
  "/solar-dc-protection": "solutions",
  "/resources": "resources",
  "/mcb-manufacturer": "manufacturing",
  "/about": "about",
  "/blog": "blog",
  "/contact": "contact",
};

const PRODUCT_CATEGORY_KEYS: Record<ProductCategory, string> = {
  MCB: "mcb",
  MCCB: "mccb",
  RCBO: "rcbo",
  SPD: "spd",
  ATS: "ats",
  "Combiner Box": "combinerBox",
  "Voltage Protector": "voltageProtector",
  "Energy Meter": "energyMeter",
};

const PRODUCT_NAV_IMAGES: Record<ProductCategory, string> = {
  MCB: "/assets/navigation/mcb.webp",
  MCCB: "/assets/navigation/mccb.webp",
  RCBO: "/assets/navigation/rcbo.webp",
  SPD: "/assets/navigation/spd.webp",
  ATS: "/assets/navigation/ats.webp",
  "Combiner Box": "/assets/navigation/combiner-box.webp",
  "Voltage Protector": "/assets/navigation/voltage-protector.webp",
  "Energy Meter": "/assets/navigation/energy-meter.webp",
};

const PRODUCT_LINK_KEYS: Record<string, string> = {
  "/products/category/mcb/ac-mcb": "acMcb",
  "/products/category/mcb/dc-mcb": "dcMcb",
  "/products/dc-mccb": "dcMccb",
  "/products/smart-circuit-breaker": "smartMcb",
  "/products/rcbo-australia-new-zealand": "rcboAuNz",
  "/products/1pn-rcbo": "rcbo1pn",
  "/products/category/spd/ac-spd": "acSpd",
  "/products/category/spd/dc-spd": "dcSpd",
  "/products/category/ats?series=ATS-ST%20Series": "atsSt",
  "/products/category/ats?series=ATS-W2R%20Series": "atsW2r",
  "/products/category/ats?series=STQ1%20Series": "stq1",
  "/products/category/ats?series=STQ2%20Series": "stq2",
  "/products/category/combiner-box?series=Plastic%20Box%20Series": "plasticBox",
  "/products/category/combiner-box?series=Metal%20Box%20Series": "metalBox",
  "/products/combiner-box": "pvCombinerBox",
  "/products/dc-distribution-box": "dcDistributionBox",
  "/products/ac-distribution-box": "acDistributionBox",
  "/products/ats-panel": "atsPanel",
  "/products/enclosures": "enclosures",
};

const PRODUCT_NAV_DESTINATIONS: Record<string, string> = {
  "/products/category/mcb/ac-mcb": "/products/ac-mcb",
  "/products/category/mcb/dc-mcb": "/products/dc-mcb",
};

const FEATURED_PRODUCT_SLUGS: Partial<Record<ProductCategory, string[]>> = {
  MCB: ["ac-mcb-2p", "dc-mcb-2p", "wifi-smart-mcb-1p"],
  MCCB: ["dc-mccb"],
  RCBO: ["1pn-rcbo"],
  SPD: ["ac-spd", "dc-spd"],
  ATS: ["ats-st-2p", "ats-w2r-2p", "stq1-2p"],
  "Combiner Box": ["plastic-box-series", "metal-box-series"],
  "Voltage Protector": ["pn2-va2", "pn2-va3", "pn2-vak"],
  "Energy Meter": ["din-rail-energy-meter", "d52-2068-energy-meter", "dds-series-energy-meter"],
};

// manufacturer 菜单 href → messages.manufacturerMenu 的 key
const MFR_MENU_KEYS: Record<string, string> = {
  "/mcb-manufacturer": "mcb",
  "/rcbo-manufacturer": "rcbo",
  "/spd-manufacturer": "spd",
  "/ats-manufacturer": "ats",
  "/voltage-protector-manufacturer": "voltage-protector",
  "/energy-meter-manufacturer": "energy-meter",
  "/combiner-box-manufacturer": "combiner-box",
};

// resources 菜单 href → messages.resourcesMenu 的 key
const resourceGroupsRu: Record<string, [string, string]> = {
  Engineering: ["Проектирование", "Подбор оборудования"],
  Compliance: ["Соответствие", "Стандарты и рынки"],
  "Buying & Support": ["Закупки", "Помощь покупателям"],
};
const resourceNotesRu: Record<string, string> = {
  "/resources/technical-guides": "Выбор моделей и параметров",
  "/resources/application-solutions": "Примеры проектных решений",
  "/resources/market-access-advisor": "Требования по странам и сертификация",
  "/resources/standards-database": "Справочник стандартов IEC и UL",
  "/resources/buyer-support": "OEM, документы и условия поставки",
  "/resources/faq": "Вопросы о продукции и заказах",
};

const RESOURCES_MENU_KEYS: Record<string, string> = {
  "/resources/technical-guides": "technical-guides",
  "/resources/market-access-advisor": "market-access-advisor",
  "/resources/buyer-support": "buyer-support",
  "/resources/standards-database": "standards-database",
  "/resources/application-solutions": "application-solutions",
  "/resources/faq": "faq",
};

// Only link to topics with built-in articles here. The blog lists all currently populated topics.
const BLOG_NAV_CATEGORIES = ["product-knowledge", "selection-guides", "comparisons", "application-scenarios"];

export function Header() {
  const pathname = usePathname();
  const locale = useLocale();
  const t = useTranslations("nav");
  const tHeader = useTranslations("header");
  const tFooter = useTranslations("footer");
  const tProductNav = useTranslations("productNav");
  const tResources = useTranslations("resourcesMenu");
  const tMfr = useTranslations("manufacturerMenu");
  const tBlog = useTranslations("blog");
  const [menuOpen, setMenuOpen] = useState(false);
  const [dismissedMenu, setDismissedMenu] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>(productMenu[0].label);

  // 统一的取文案逻辑：有翻译用翻译，没有则回落到 site.ts 的英文原值，
  // 避免漏 key 时界面出现空白。
  const labelFrom = (
    translate: (key: string) => string,
    keyMap: Record<string, string>,
    href: string,
    fallback: string
  ) => {
    const key = keyMap[href];
    if (!key) return fallback;
    try {
      return translate(key) || fallback;
    } catch {
      return fallback;
    }
  };

  const navLabel = (href: string, fallback: string) =>
    labelFrom((k) => t(k as never), NAV_LABEL_KEYS, href, fallback);

  const productLabel = (href: string, fallback: string) => {
    if (locale === "ru" && href === "/products/category/voltage-protector") return tProductNav("categories.voltageProtector");
    if (locale === "ru" && href === "/products/category/energy-meter") return tProductNav("categories.energyMeter");
    return labelFrom((k) => tProductNav(`links.${k}` as never), PRODUCT_LINK_KEYS, href, fallback);
  };

  const mfrLabel = (href: string, fallback: string) =>
    labelFrom((k) => tMfr(k as never), MFR_MENU_KEYS, href, fallback);

  const resourcesLabel = (href: string, fallback: string) =>
    labelFrom((k) => tResources(k as never), RESOURCES_MENU_KEYS, href, fallback);

  const selectedGroup = productMenu.find((group) => group.label === selectedCategory) ?? productMenu[0];
  const localizedProducts = useMemo(() => getProducts(locale), [locale]);
  const categoryPanels = productMenu.map((group) => {
    const categoryProducts = localizedProducts.filter((product) => product.parentCategory === group.label);
    const featuredProducts = (FEATURED_PRODUCT_SLUGS[group.label] ?? [])
      .map((slug) => categoryProducts.find((product) => product.slug === slug))
      .filter((product): product is (typeof categoryProducts)[number] => Boolean(product));
    return { group, key: PRODUCT_CATEGORY_KEYS[group.label], featuredProducts, image: PRODUCT_NAV_IMAGES[group.label] };
  });

  const matches = useMemo(() => {
    const normalize = (value: string) => value.toLowerCase().replace(/ё/g, "е");
    const normalized = normalize(query.trim());
    if (!normalized) return localizedProducts;
    const searchable = (item: (typeof products)[number]) =>
      [item.name, item.category, item.series, item.application, item.summary].join(" ");
    // Search both languages but always display names and applications in the current one.
    const originals = new Map(products.map(item => [item.slug, item]));
    return localizedProducts.filter(product => {
      const source = originals.get(product.slug);
      const original = source && locale === "ru" ? searchable(source) : "";
      const category = locale === "ru" ? tProductNav(`categories.${PRODUCT_CATEGORY_KEYS[product.parentCategory]}` as never) : "";
      return normalize([searchable(product), product.slug, category, original].join(" ")).includes(normalized);
    });
  }, [localizedProducts, locale, query, tProductNav]);

  return (
    <>
      <header className="site-header">
        <Link className="brand" href="/" aria-label={`TPKELE · ${t("home")}`} onClick={() => setMenuOpen(false)}>
          {site.name}
        </Link>
        <button
          className="nav-toggle"
          type="button"
          aria-label={menuOpen ? tHeader("close") : tHeader("menu")}
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d={menuOpen ? "M5 5l14 14M19 5 5 19" : "M3 5h18M3 12h18M3 19h18"} />
          </svg>
        </button>
        <nav id="primary-navigation" className={`site-nav ${menuOpen ? "open" : ""}`} aria-label={tHeader("menu")}>
          {navItems.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : item.href === "/mcb-manufacturer"
                  ? pathname.endsWith("-manufacturer")
                  : pathname.startsWith(item.href);

            // The header survives client navigation. Suppress the selected panel even if
            // the pointer still hovers over its trigger, until a fresh hover or focus.
            const dismissed = dismissedMenu === item.href;
            const panelStyle = dismissed && !menuOpen ? { display: "none" } : undefined;
            const reopen = () => {
              if (dismissed) setDismissedMenu(null);
            };
            const dropdownEvents = {
              onMouseEnter: reopen,
              onFocus: reopen,
              onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
                if (event.key !== "Escape" || menuOpen) return;
                event.currentTarget.querySelector("a")?.focus();
                setDismissedMenu(item.href);
              },
            };
            const followLink = (event: MouseEvent<HTMLAnchorElement>) => {
              if (event.detail > 0) event.currentTarget.blur();
              setDismissedMenu(item.href);
              setMenuOpen(false);
            };

            if (item.href === "/products") {
              return (
                <div className="nav-dropdown product-dropdown" key={item.href} {...dropdownEvents}>
                  <Link className={active ? "active" : undefined} href={item.href} onClick={followLink}>
                    {navLabel(item.href, item.label)}
                  </Link>
                  <div className="products-mega-menu" style={panelStyle} aria-label={tProductNav("families")}>
                    <div className="product-nav-rail">
                      <p className="product-nav-kicker">{tProductNav("families")}</p>
                      {productMenu.map((group) => (
                        <button
                          className={`product-nav-category ${group.label === selectedGroup.label ? "active" : ""}`}
                          key={group.href}
                          type="button"
                          aria-pressed={group.label === selectedGroup.label}
                          aria-controls={`product-nav-${PRODUCT_CATEGORY_KEYS[group.label]}`}
                          onMouseEnter={() => setSelectedCategory(group.label)}
                          onFocus={() => setSelectedCategory(group.label)}
                          onClick={() => setSelectedCategory(group.label)}
                        >
                          <span>{tProductNav(`categories.${PRODUCT_CATEGORY_KEYS[group.label]}` as never)}</span>
                          <span aria-hidden="true">›</span>
                        </button>
                      ))}
                    </div>
                    {categoryPanels.map(({ group, key: selectedKey, featuredProducts, image: categoryImage }) => (
                    <div className="product-nav-panel" id={`product-nav-${selectedKey}`} key={group.href} hidden={group.label !== selectedGroup.label}>
                    <div className="product-nav-content">
                      <p className="product-nav-kicker">{tProductNav("range")}</p>
                      <h2>{tProductNav(`categories.${selectedKey}` as never)}</h2>
                      <p className="product-nav-description">{tProductNav(`descriptions.${selectedKey}` as never)}</p>
                      {group.children.some((child) => child.href !== group.href) && (
                        <>
                          <h3>{tProductNav("series")}</h3>
                          <div className="product-nav-links">
                            {group.children.filter((child) => child.href !== group.href).map((child) => (
                              <Link prefetch={false} key={child.href} href={PRODUCT_NAV_DESTINATIONS[child.href] ?? child.href} onClick={followLink}>
                                <span>{productLabel(child.href, child.label)}</span>
                                <span aria-hidden="true">→</span>
                              </Link>
                            ))}
                            {group.label === "Combiner Box" && (
                              <Link prefetch={false} className="product-nav-config" href="/products/distribution-boxes/configurator" onClick={followLink}>
                                <span>{tProductNav("links.configurator" as never)}</span>
                                <span className="product-nav-new">{tProductNav("newTag" as never)}</span>
                              </Link>
                            )}
                          </div>
                        </>
                      )}
                      {featuredProducts.length > 0 && (
                        <>
                          <h3>{tProductNav("models")}</h3>
                          <div className="product-nav-models">
                            {featuredProducts.map((product) => (
                              <Link prefetch={false} key={product.slug} href={`/products/${product.slug}`} onClick={followLink}>
                                {product.shortName || product.name}
                              </Link>
                            ))}
                          </div>
                        </>
                      )}
                      <Link prefetch={false} className="product-nav-all" href={group.href} onClick={followLink}>
                        {tProductNav("allCategory", { category: tProductNav(`categories.${selectedKey}` as never) })}
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                    <div className="product-nav-feature">
                      <Image src={categoryImage} alt="" width={600} height={600} sizes="190px" />
                      <strong>{tProductNav(`categories.${selectedKey}` as never)}</strong>
                      <p>{tProductNav(`descriptions.${selectedKey}` as never)}</p>
                      <Link prefetch={false} href={group.href} onClick={followLink}>
                        {tProductNav("explore")} <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                    </div>
                    ))}
                  </div>
                </div>
              );
            }

            if (item.href === "/mcb-manufacturer") {
              return (
                <div className="nav-dropdown" key={item.href} {...dropdownEvents}>
                  <Link className={active ? "active" : undefined} href={item.href} onClick={followLink}>
                    {navLabel(item.href, item.label)}
                  </Link>
                  <div className="mfr-dropdown-menu" style={panelStyle}>
                    <ul>
                      {manufacturerMenu.map((m) => (
                        <li key={m.href}>
                          <Link prefetch={false} href={m.href} onClick={followLink}>
                            {mfrLabel(m.href, m.label)}
                            <span className="mega-arrow">→</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            }

            if (item.href === "/blog") {
              return (
                <div className="nav-dropdown" key={item.href} {...dropdownEvents}>
                  <Link className={active ? "active" : undefined} href={item.href} onClick={followLink}>
                    {navLabel(item.href, item.label)}
                  </Link>
                  <div className="blog-dropdown-menu" style={panelStyle}>
                    <ul>
                      <li>
                        <Link prefetch={false} href="/blog" onClick={followLink}>
                          {tBlog("navAll")}
                          <span className="mega-arrow">→</span>
                        </Link>
                      </li>
                      {BLOG_NAV_CATEGORIES.map((slug) => (
                        <li key={slug}>
                          <Link prefetch={false} href={`/blog/${slug}`} onClick={followLink}>
                            {tBlog(`categories.${slug}.label`)}
                            <span className="mega-arrow">→</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            }

            if (item.href === "/resources") {
              return (
                <div className="nav-dropdown resources-dropdown" key={item.href} {...dropdownEvents}>
                  <Link className={active ? "active" : undefined} href={item.href} onClick={followLink}>
                    {navLabel(item.href, item.label)}
                  </Link>
                  <div className="resources-mega-menu" style={panelStyle}>
                    {resourcesMenu.map((group) => (
                      <div className={`mega-col mega-col-${group.label.toLowerCase()}`} key={group.label}>
                        <div className="mega-col-head">
                          <span className="mega-col-title" style={{ color: '#0b9b3f' }}>
                            {locale === "ru" ? resourceGroupsRu[group.label][0] : group.label}
                          </span>
                        </div>
                        <span className="mega-col-sub">
                          {locale === "ru" ? resourceGroupsRu[group.label][1] :
                           group.label === "Engineering" ? "Select & Design" :
                           group.label === "Compliance" ? "Standards & Markets" :
                           "Procurement & Help"}
                        </span>
                        <ul className="mega-col-list">
                          {group.children.map((child) => (
                            <li key={child.href}>
                              <Link prefetch={false} href={child.href} onClick={followLink}>
                                <div>
                                  <span className="mega-item-label">{resourcesLabel(child.href, child.label)}</span>
                                  <span className="mega-item-desc">{locale === "ru" ? resourceNotesRu[child.href] ?? child.desc : child.desc}</span>
                                </div>
                                <span className="mega-arrow">→</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              );
            }

            return (
              <Link key={item.href} className={active ? "active" : undefined} href={item.href} onClick={() => setMenuOpen(false)}>
                {navLabel(item.href, item.label)}
              </Link>
            );
          })}
        </nav>
        <div className="header-actions">
          <LanguageSwitcher />
          <button className="icon-button" type="button" aria-label={`${tHeader("search")} · ${t("products")}`} onClick={() => { setMenuOpen(false); setSearchOpen(true); }}>
            <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="10.5" cy="10.5" r="7" />
              <path d="m16 16 5 5" />
            </svg>
          </button>
          <a className="whatsapp-btn" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" aria-label={tFooter("chatWhatsapp")} title={tFooter("chatWhatsapp")}>
            <svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
              <path d="M3.7 17.1a9.8 9.8 0 1 1 3.4 3.3L2.3 22z" />
              <path fill="currentColor" stroke="none" d="M8.8 6.7c.4 0 .6.1.8.6l1 2.3c.1.3.1.5-.1.8l-.8 1c-.2.2-.1.4 0 .6a9.1 9.1 0 0 0 3.9 3c.3.1.5.1.6-.1l1.1-1.4c.2-.2.4-.2.7-.1l2.4 1.2c.3.1.4.3.4.6 0 1.5-1.4 2.6-3 2.6-3 0-9.2-4.6-9.2-8.4 0-1.5 1.1-2.7 1.8-2.7z" />
            </svg>
            <span>WhatsApp</span>
          </a>
        </div>
      </header>

      {searchOpen ? (
        <div className="search-panel" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setSearchOpen(false)}>
          <div className="search-box">
            <button className="icon-button search-close" type="button" aria-label={tHeader("close")} onClick={() => setSearchOpen(false)}>
              ×
            </button>
            <label htmlFor="site-search">{tHeader("search")}</label>
            <input
              id="site-search"
              type="search"
              placeholder={tHeader("searchPlaceholder")}
              autoComplete="off"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              autoFocus
            />
            <div className="search-results" role="listbox">
              {matches.map((product) => (
                <Link className="search-result" href={`/products/${product.slug}`} key={product.slug} onClick={() => setSearchOpen(false)}>
                  <span>
                    <strong>{product.name}</strong>
                    <br />
                    {product.application}
                  </span>
                  <span className="text-link">{tHeader("view")}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {/* Mobile Bottom Navigation */}
      <nav className="mobile-bottom-nav" aria-label={locale === "ru" ? "Быстрые ссылки" : "Quick links"}>
        <Link href="/" className={pathname === "/" ? "active" : ""} onClick={() => setMenuOpen(false)}>
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m3 10 9-8 9 8v11h-6v-7H9v7H3z" /></svg>
          <span>{t("home")}</span>
        </Link>
        <Link href="/products" className={pathname.startsWith("/products") ? "active" : ""} onClick={() => setMenuOpen(false)}>
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m3 7 9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5" /></svg>
          <span>{t("products")}</span>
        </Link>
        <Link href="/resources" className={pathname.startsWith("/resources") ? "active" : ""} onClick={() => setMenuOpen(false)}>
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 6C9 4 6 4 2 4v14c4 0 7 0 10 2 3-2 6-2 10-2V4c-4 0-7 0-10 2Zm0 0v14" /></svg>
          <span>{t("resources")}</span>
        </Link>
        <Link href="/contact" className={pathname === "/contact" ? "active" : ""} onClick={() => setMenuOpen(false)}>
          <svg aria-hidden="true" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m3 6 9 7 9-7" /></svg>
          <span>{t("contact")}</span>
        </Link>
      </nav>
    </>
  );
}
