import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

// Retired URLs found in Search Console. Only match known paths, never an entire
// product family. Preserve the language of the navigation on Russian bookmarks.
const spdInstallation = "/blog/how-to-select-a-dc-spd-for-pv-systems-ucp-in-imax-and-up-explained-in-2025#where-to-install-a-dc-spd";
const stringProtection = "/blog/pv-dc-overvoltage-protection-box-selection-standards-installation-guide-2025#dc-mcb-string-fuse-sizing";
const dcBreakerGuide = "/blog/complete-guide-to-dc-circuit-breaker-how-it-works-and-selection-tips";
const retiredPages = {
  "/products/products/metal-box-series": "/products/metal-box-series",
  "/solutions": "/resources/application-solutions",
  "/aboutabout": "/about",
  "/products/dc-mcb-1p-2p-3p-4p": "/products/dc-mcb",
  "/products/dc-isolator": "/guides/dc-isolator-selection-guide",
  "/products/rccb-rcbo": "/products/category/rcbo",
  "/products/din-rail-energy-meter-0": "/products/din-rail-energy-meter",
  "/products/category/combiner-boxcombiner": "/products/category/combiner-box",
  "/products/category/mcb/dc-mcbdc-mcb": "/products/dc-mcb",
  "/products/category/energy-metermeter": "/products/category/energy-meter",
  "/blog/surge-protection-basics": "/blog/understanding-spd-surge",
  "/blog/solar-pv-protection-guide": "/guides/solar-pv-protection-system-guide",
  "/ru/blog/solar-pv-protection-guide": "/ru/guides/solar-pv-protection-system-guide",
  "/blog/pv-combiner-box-components": "/blog/how-to-specify-a-pv-dc-combiner-box-strings-voltage-and-protection",
  "/blog/pv-combiner-box-selection": "/guides/pv-combiner-box-guide",
  "/blog/pv-combiner-box-fusing-vs-breaker": stringProtection,
  "/ru/blog/pv-combiner-box-fusing-vs-breaker": "/ru" + stringProtection,
  "/blog/dc-circuit-breaker-everything-you-need-to-know": dcBreakerGuide,
  "/ru/blog/dc-circuit-breaker-everything-you-need-to-know": "/ru" + dcBreakerGuide,
  "/blog/dc-circuit-breaker-for-solar-systems": "/blog/how-to-choose-a-dc-circuit-breaker-for-solar-pv-and-battery-storage-systems",
  "/blog/solar-spd-installation": spdInstallation,
  "/blog/dc-spd-installation": spdInstallation,
};

const nextConfig: NextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: ["192.168.1.70", "*.local"],
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-DNS-Prefetch-Control",
            value: "on",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      ...Object.entries(retiredPages).map(([source, destination]) => ({ source, destination, permanent: true })),
      // Market Access Advisor 301 redirects
      {
        source: "/electrical-international-standards-inquiry-center",
        destination: "/resources/market-access-advisor",
        permanent: true,
      },
      {
        source: "/:locale/electrical-international-standards-inquiry-center",
        destination: "/:locale/resources/market-access-advisor",
        permanent: true,
      },

      // Standards Database 301 redirects
      {
        source: "/electric-standards-database",
        destination: "/resources/standards-database",
        permanent: true,
      },
      {
        source: "/:locale/electric-standards-database",
        destination: "/:locale/resources/standards-database",
        permanent: true,
      },
      {
        source: "/electric-standards-database/:slug",
        destination: "/resources/standards-database/:slug",
        permanent: true,
      },
      {
        source: "/:locale/electric-standards-database/:slug",
        destination: "/:locale/resources/standards-database/:slug",
        permanent: true,
      },

      // Buyer Trade Support 301 redirect
      {
        source: "/resources/buyer-trade-support",
        destination: "/resources/buyer-support",
        permanent: true,
      },
      {
        source: "/:locale/resources/buyer-trade-support",
        destination: "/:locale/resources/buyer-support",
        permanent: true,
      },

      // Fix duplicate URL patterns (typos in old links)
      {
        source: "/resources/application-solutionsapplication-solutions",
        destination: "/resources/application-solutions",
        permanent: true,
      },
      {
        source: "/resources/market-access-advisormarket-access",
        destination: "/resources/market-access-advisor",
        permanent: true,
      },
      {
        source: "/projects/zimbabwe-sirdc-solar-projectzimbabwe",
        destination: "/projects/zimbabwe-sirdc-solar-project",
        permanent: true,
      },

      // Blog to Guides redirects (old blog articles moved to technical guides)
      {
        source: "/blog/solar-dc-circuit-breaker-selection",
        destination: "/guides/dc-mcb-selection-guide",
        permanent: true,
      },
      {
        source: "/:locale/blog/solar-dc-circuit-breaker-selection",
        destination: "/:locale/guides/dc-mcb-selection-guide",
        permanent: true,
      },
      {
        source: "/blog/mcb-selection-guide",
        destination: "/guides/ac-mcb-selection-guide",
        permanent: true,
      },
      {
        source: "/:locale/blog/mcb-selection-guide",
        destination: "/:locale/guides/ac-mcb-selection-guide",
        permanent: true,
      },
      {
        source: "/blog/dc-circuit-breaker-selection-guide",
        destination: "/guides/dc-mcb-selection-guide",
        permanent: true,
      },
      {
        source: "/:locale/blog/dc-circuit-breaker-selection-guide",
        destination: "/:locale/guides/dc-mcb-selection-guide",
        permanent: true,
      },
      {
        source: "/blog/pv-combiner-box-guide",
        destination: "/guides/pv-combiner-box-guide",
        permanent: true,
      },
      {
        source: "/:locale/blog/pv-combiner-box-guide",
        destination: "/:locale/guides/pv-combiner-box-guide",
        permanent: true,
      },
      // Also recover bookmarks and cached redirects to the old, missing target.
      {
        source: "/guides/pv-combiner-box-selection-guide",
        destination: "/guides/pv-combiner-box-guide",
        permanent: true,
      },
      {
        source: "/:locale/guides/pv-combiner-box-selection-guide",
        destination: "/:locale/guides/pv-combiner-box-guide",
        permanent: true,
      },

      // Old product routes to new structure
      {
        source: "/products/over-voltage-protector",
        destination: "/products/voltage-protector",
        permanent: true,
      },
      {
        source: "/:locale/products/over-voltage-protector",
        destination: "/:locale/products/voltage-protector",
        permanent: true,
      },

      // Old general routes to specific product categories
      {
        source: "/dc-circuit-breakers",
        destination: "/products/dc-mcb",
        permanent: true,
      },
      {
        source: "/:locale/dc-circuit-breakers",
        destination: "/:locale/products/dc-mcb",
        permanent: true,
      },
      {
        source: "/circuit-breakers",
        destination: "/products/category/mcb",
        permanent: true,
      },
      {
        source: "/:locale/circuit-breakers",
        destination: "/:locale/products/category/mcb",
        permanent: true,
      },
      {
        source: "/solar-dc-protectionsolar",
        destination: "/solar-dc-protection",
        permanent: true,
      },

      // Legacy product pages with numeric suffixes (batch redirects)
      {
        source: "/products/ac-mcb-:variant(\\d+p-\\d+)",
        destination: "/products/ac-mcb",
        permanent: true,
      },
      {
        source: "/products/dc-mcb-:variant(\\d+p-\\d+)",
        destination: "/products/dc-mcb",
        permanent: true,
      },
      {
        source: "/products/ac-spd-:num(\\d+)",
        destination: "/products/ac-spd",
        permanent: true,
      },
      {
        source: "/products/dc-spd-:num(\\d+)",
        destination: "/products/dc-spd",
        permanent: true,
      },
      {
        source: "/products/combiner-box-:num",
        destination: "/products/category/combiner-box",
        permanent: true,
      },
      {
        source: "/products/energy-meter-:num",
        destination: "/products/energy-meter",
        permanent: true,
      },
      {
        source: "/products/voltage-protector-:num",
        destination: "/products/voltage-protector",
        permanent: true,
      },
      {
        source: "/products/pn2-va2-:num",
        destination: "/products/voltage-protector",
        permanent: true,
      },
      {
        source: "/products/ats-:num(\\d+)",
        destination: "/products/ats",
        permanent: true,
      },

      // Legacy miscellaneous routes
      {
        source: "/downloads",
        destination: "/resources",
        permanent: true,
      },
      {
        source: "/productsall",
        destination: "/products",
        permanent: true,
      },
      {
        source: "/productslv",
        destination: "/products",
        permanent: true,
      },
      {
        source: "/aboutoem",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/en/products/spd",
        destination: "/products/category/spd",
        permanent: true,
      },

      // Language route fixes
      {
        source: "/index.html",
        destination: "/",
        permanent: true,
      },
      {
        source: "/ru/index.html",
        destination: "/ru",
        permanent: true,
      },
      {
        source: "/privacy.html",
        destination: "/privacy-policy",
        permanent: true,
      },
      {
        source: "/:locale/privacy.html",
        destination: "/:locale/privacy-policy",
        permanent: true,
      },

      // Remove /en prefix (redirect to default locale)
      {
        source: "/en",
        destination: "/",
        permanent: true,
      },
      {
        source: "/en/products",
        destination: "/products",
        permanent: true,
      },
      {
        source: "/en/products/:slug",
        destination: "/products/:slug",
        permanent: true,
      },
      {
        source: "/en/blog/:slug",
        destination: "/blog/:slug",
        permanent: true,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
