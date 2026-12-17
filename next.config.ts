import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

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
        destination: "/products/mcb",
        permanent: true,
      },
      {
        source: "/:locale/circuit-breakers",
        destination: "/:locale/products/mcb",
        permanent: true,
      },
      {
        source: "/solar-dc-protectionsolar",
        destination: "/products/dc-mcb",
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
        destination: "/products/combiner-box",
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
        destination: "/products/spd",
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
