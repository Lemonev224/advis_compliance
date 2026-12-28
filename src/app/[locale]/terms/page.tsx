import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { LegalPage } from "@/components/LegalPage";
import { legal } from "@/content/legal";
import { routing } from "@/i18n/routing";
import { alternates, localeUrl } from "@/i18n/urls";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const { title, description } = legal[locale].terms;
  return {
    title,
    description,
    alternates: alternates(locale, "/terms"),
    openGraph: { title, description, url: localeUrl(locale, "/terms"), siteName: "Advisorly", images: ["/og-image.png"] },
    twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
  };
}

export default function TermsPage() {
  return <LegalPage name="terms" />;
}
