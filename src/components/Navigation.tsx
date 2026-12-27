"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Menu, X } from "lucide-react";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { container } from "./styles";

const locales = [
  { code: "ca", short: "CA", name: "Català" },
  { code: "es", short: "ES", name: "Español" },
  { code: "en", short: "EN", name: "English" },
];

export function Navigation() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const links = (["services", "example", "process", "about"] as const).map((id) => ({
    label: t(id),
    href: `/#${id}`,
  }));

  // Escape closes the menu, and so does widening the window to the desktop layout
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const languages = (long: boolean) => (
    <div role="group" aria-label={t("language")} className="flex items-center gap-1">
      {locales.map((l) => (
        <button
          key={l.code}
          type="button"
          lang={l.code}
          aria-label={l.name}
          aria-pressed={locale === l.code}
          onClick={() => router.replace(pathname, { locale: l.code, scroll: false })}
          className={`min-h-11 px-2 text-[15px] transition-colors hover:text-blue ${
            locale === l.code ? "font-semibold text-ink" : "text-soft"
          }`}
        >
          {long ? l.name : l.short}
        </button>
      ))}
    </div>
  );

  return (
    <header className="sticky top-0 z-50 bg-white">
      <nav className={`${container} flex h-[72px] items-center justify-between gap-8`}>
        <Link href="/#top" onClick={() => setOpen(false)}>
          <Image src="/advisorly-dark.png" alt="Advisorly" width={119} height={44} loading="eager" />
        </Link>

        <div className="hidden items-center gap-[30px] text-[16px] font-medium lg:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="py-3 transition-colors hover:text-blue">
              {l.label}
            </Link>
          ))}
          <Link href="/#contact" className="py-3 font-semibold text-blue transition-colors hover:text-ink">
            {t("bookCall")}
          </Link>
          {languages(false)}
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? t("closeMenu") : t("openMenu")}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="-mr-2.5 flex h-11 w-11 items-center justify-center lg:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-line bg-white px-5 pb-8 shadow-[0_24px_32px_-20px_rgba(16,24,48,0.35)] sm:px-10 lg:hidden"
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block border-b border-line py-4 text-[24px] font-medium tracking-[-0.012em]"
            >
              {l.label}
            </Link>
          ))}
          <div className="-ml-2 mt-4">{languages(true)}</div>
          <Link
            href="/#contact"
            onClick={() => setOpen(false)}
            className="mt-4 flex min-h-[58px] items-center justify-center rounded-md bg-blue px-6 text-[18px] font-semibold text-white"
          >
            {t("bookCall")}
          </Link>
        </div>
      )}
    </header>
  );
}
