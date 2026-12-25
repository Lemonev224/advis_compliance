"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations, useLocale } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";
import { Link, usePathname, useRouter } from "@/i18n/navigation";

const locales = [
  { code: "ca", label: "CA", name: "Català" },
  { code: "es", label: "ES", name: "Español" },
  { code: "en", label: "EN", name: "English" },
];

export function Navigation() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const [open, setOpen] = useState(false); // mobile menu
  const [scrolled, setScrolled] = useState(false);

  const links = [
    { label: t("services"), href: "/#services" },
    { label: t("sectors"), href: "/#sectors" },
    { label: t("work"), href: "/#work" },
    { label: t("howItWorks"), href: "/#process" },
    { label: t("faq"), href: "/#faq" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close the mobile menu on resize back to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1280) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const switchTo = (code: string) => {
    router.replace(pathname, { locale: code });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 font-display transition-[background-color,border-color] duration-300 ${
        scrolled || open ? "border-b border-ink/8 bg-white/85 backdrop-blur-md" : "border-b border-transparent bg-white/75 backdrop-blur-md"
      }`}
    >
      <nav className="mx-auto flex h-[72px] max-w-[1320px] items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link href="/#top" className="-ml-[48px] md:-ml-[75px] flex items-center" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        {/* Centre links */}
        <ul className="hidden items-center gap-8 xl:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-[14.5px] font-semibold text-ink/65 transition-colors hover:text-ink"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-6 xl:flex">
          {/* language switcher */}
          <div className="flex items-center gap-1 text-[13px] font-semibold" aria-label={t("language")}>
            {locales.map((l, i) => (
              <span key={l.code} className="flex items-center gap-1">
                <button
                  onClick={() => switchTo(l.code)}
                  aria-label={l.name}
                  aria-current={locale === l.code ? "true" : undefined}
                  className={`px-1 py-1 transition-colors ${locale === l.code ? "text-ink" : "text-ink/35 hover:text-ink/70"}`}
                >
                  {l.name}
                </button>
                {i < locales.length - 1 && <span className="text-ink/15">/</span>}
              </span>
            ))}
          </div>

          <Link
            href="/#contact"
            className="group inline-flex items-center justify-center gap-2 rounded-md bg-navy px-4.5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#1c2650]"
          >
            {t("bookCall")}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2.25} />
          </Link>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="relative z-10 text-ink xl:hidden"
          aria-label={open ? t("closeMenu") : t("openMenu")}
          aria-expanded={open}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            {open ? (
              <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            ) : (
              <path d="M4 9h16M4 15h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </nav>

      {/* mobile menu panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="max-h-[calc(100dvh-72px)] overflow-y-auto bg-white xl:hidden"
          >
            <div className="flex flex-col px-5 pb-8 pt-2 sm:px-8">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-ink/8 py-4 text-[22px] font-bold tracking-[-0.02em] text-ink"
                >
                  {link.label}
                </Link>
              ))}

              <div className="mt-6 flex items-center gap-1 text-[14px] font-semibold">
                {locales.map((l, i) => (
                  <span key={l.code} className="flex items-center gap-1">
                    <button
                      onClick={() => switchTo(l.code)}
                      className={`px-1.5 py-1 ${locale === l.code ? "text-ink" : "text-ink/40"}`}
                    >
                      {l.name}
                    </button>
                    {i < locales.length - 1 && <span className="text-ink/15">/</span>}
                  </span>
                ))}
              </div>

              <Link
                href="/#contact"
                onClick={() => setOpen(false)}
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-md bg-navy px-5 py-4 text-[15px] font-semibold text-white"
              >
                {t("bookCall")}
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.25} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
