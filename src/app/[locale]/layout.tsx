import type { Metadata } from "next";
import localFont from "next/font/local";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { company } from "@/content/company";
import { contactEmail } from "@/content/contact";
import { routing } from "@/i18n/routing";
import { BASE_URL, alternates, localeUrl } from "@/i18n/urls";
import "@/app/globals.css";

// Inter Tight (variable, 100–900), self-hosted so builds never depend on Google Fonts.
// The Latin file covers Catalan and Spanish accents, ç, ñ and the l·l middle dot.
const interTight = localFont({
  src: "../../fonts/inter-tight-latin-wght-normal.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-inter-tight",
});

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
    alternates: alternates(locale),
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
  legalName: company.legalName,
  taxID: company.taxId,
  url: "https://www.advisorly.tech",
  logo: "https://www.advisorly.tech/logo.png",
  areaServed: "Andorra",
  description:
    "Advisorly is a hands-on tech and automation consultancy for small and mid-sized businesses in Andorra. We automate orders, bookings and admin, and support it every month.",
  contactPoint: {
    "@type": "ContactPoint",
    email: contactEmail,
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
      className={`${interTight.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
