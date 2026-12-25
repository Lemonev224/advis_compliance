import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import localFont from "next/font/local";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import "@/app/globals.css";

const geistSans = GeistSans;
const geistMono = GeistMono;

// Inter (variable, 100–900), self-hosted so builds never depend on Google Fonts.
// The Latin file covers Catalan and Spanish accents, ç, ñ and the l·l middle dot.
const inter = localFont({
  src: "../../fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-inter",
});

const BASE_URL = "https://www.advisorly.tech";

// Default locale has no prefix ("as-needed"); the others live under /<locale>.
const localeUrl = (locale: string) =>
  locale === routing.defaultLocale ? BASE_URL : `${BASE_URL}/${locale}`;

const ogLocale: Record<string, string> = { ca: "ca_AD", es: "es_ES", en: "en_GB" };

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  const url = localeUrl(locale);
  const title = t("title");
  const description = t("description");

  return {
    metadataBase: new URL(BASE_URL),
    title: {
      default: title,
      template: "%s | Advisorly",
    },
    description,
    keywords: t.raw("keywords") as string[],
    authors: [{ name: "Advisorly" }],
    // Tab icons are cropped tight to the logo mark so it fills the tab.
    // icon.svg stays sharp at any size, favicon.ico covers older browsers,
    // apple-icon.png has a white background because iOS fills transparency with black.
    // The ?v= tag makes browsers fetch these fresh instead of showing an old
    // cached favicon from another project on the same address; bump it when
    // the icon changes.
    icons: {
      icon: [
        { url: "/icon.svg?v=2", type: "image/svg+xml" },
        { url: "/favicon.ico?v=2", sizes: "48x48" },
        { url: "/icon-512.png?v=2", type: "image/png", sizes: "512x512" },
      ],
      shortcut: "/favicon.ico?v=2",
      apple: [{ url: "/apple-icon.png?v=2", type: "image/png", sizes: "180x180" }],
    },
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(routing.locales.map((l) => [l, localeUrl(l)])),
        "x-default": BASE_URL,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Advisorly",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: "Advisorly",
        },
      ],
      locale: ogLocale[locale] ?? locale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-image.png"],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Advisorly",
  url: "https://www.advisorly.tech",
  logo: "https://www.advisorly.tech/logo.png",
  areaServed: ["Andorra", "Catalonia"],
  description:
    "Advisorly is a hands-on tech and automation consultancy for small and mid-sized businesses in Andorra and Catalonia. We automate orders, bookings and admin, and run it every month.",
  contactPoint: {
    "@type": "ContactPoint",
    email: "contact@advisorly.uk",
    contactType: "customer service",
  },
};

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <html
      lang={locale}
      className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-display">
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
