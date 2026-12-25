import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

// Old demo and ShiftComply pages were removed in November 2026.
// Send anyone with an old link to the homepage.
const removedPaths = ["/demo", "/shiftcomply", "/shiftcomply/demo"];
const locales = ["en", "ca", "es"];

const nextConfig: NextConfig = {
  async redirects() {
    return [
      ...removedPaths.map((source) => ({ source, destination: "/", permanent: true })),
      ...locales.flatMap((locale) =>
        removedPaths.map((path) => ({
          source: `/${locale}${path}`,
          destination: `/${locale}`,
          permanent: true,
        })),
      ),
      { source: "/compliance-demo/:path*", destination: "/", permanent: true },
      { source: "/shiftcomply-demo/:path*", destination: "/", permanent: true },
    ];
  },
};

export default withNextIntl(nextConfig);
