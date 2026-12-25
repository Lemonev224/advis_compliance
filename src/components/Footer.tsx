"use client";

import { useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";
import { Link } from "@/i18n/navigation";

export function Footer() {
  const t = useTranslations("footer");

  const sections = [
    { label: t("links.services"), href: "/#services" },
    { label: t("links.sectors"), href: "/#sectors" },
    { label: t("links.work"), href: "/#work" },
    { label: t("links.howItWorks"), href: "/#process" },
    { label: t("links.faq"), href: "/#faq" },
  ];
  const legal = [
    { label: t("links.terms"), href: "/terms" },
    { label: t("links.privacy"), href: "/privacy" },
  ];

  return (
    <footer className="relative bg-white font-display">
      <div className="mx-auto max-w-[1320px] px-5 pt-20 pb-10 sm:px-8 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            {/* The logo image has empty space on its left; pull it back onto the grid line */}
            <div className="-ml-[48px] md:-ml-[75px]">
              <Logo />
            </div>
            <p className="mt-8 max-w-[460px] text-[24px] sm:text-[28px] leading-[1.2] font-semibold tracking-[-0.03em] text-ink">
              {t("tagline")}
            </p>
            <p className="mt-4 text-[14.5px] font-semibold text-ink/40">{t("location")}</p>
          </div>

          <ul className="grid grid-cols-2 gap-x-8 gap-y-3 lg:col-span-3 lg:col-start-8">
            {sections.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-[15px] font-semibold text-ink/65 transition-colors hover:text-ink">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="lg:col-span-2 lg:col-start-11 lg:flex lg:justify-end">
            <Link
              href="/#contact"
              className="group inline-flex items-center gap-2 text-[15px] font-semibold text-ink"
            >
              {t("links.contact")}
              <ArrowUpRight
                className="h-4 w-4 text-teal transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={2.25}
              />
            </Link>
          </div>
        </div>

        <div className="mt-20 flex flex-col-reverse items-start justify-between gap-4 border-t border-ink/10 pt-8 sm:flex-row sm:items-center">
          <span className="text-[13.5px] font-medium text-ink/40">
            © {new Date().getFullYear()} Advisorly. {t("rights")}
          </span>
          <ul className="flex gap-6">
            {legal.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-[13.5px] font-semibold text-ink/45 transition-colors hover:text-ink">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
