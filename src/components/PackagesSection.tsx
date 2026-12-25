"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { Check, FlaskConical, Search } from "lucide-react";
import { Container, Reveal, Title, ease } from "./ui";

type Plan = { name: string; for: string; features: string[]; setup: number; monthly: number };

/* Pricing: a monthly/yearly switch, three package cards (the middle one in
   navy), then the two ways to start: the free audit and a 30-day pilot.
   Figures are the 2027 starting prices from the business plan. */
export function PackagesSection() {
  const t = useTranslations("packages");
  const locale = useLocale();
  const plans = t.raw("plans") as Plan[];
  const [yearly, setYearly] = useState(false);

  const money = (n: number) =>
    new Intl.NumberFormat(locale, { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);

  return (
    <section id="packages" className="relative bg-paper py-24 lg:py-32">
      <Container>
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
          <Reveal>
            <Title lead={t("titleLead")} highlight={t("titleHighlight")} />
          </Reveal>
          <Reveal delay={0.05}>
            <p className="max-w-[460px] text-[17px] leading-[1.6] font-medium text-ink/55 lg:ml-auto">{t("subtext")}</p>
          </Reveal>
        </div>

        {/* Billing switch */}
        <Reveal delay={0.08} className="mt-12 flex justify-center lg:mt-14">
          <div role="tablist" className="inline-flex items-center gap-1 rounded-xl border border-ink/8 bg-white p-1">
            {[false, true].map((y) => (
              <button
                key={String(y)}
                type="button"
                role="tab"
                aria-selected={yearly === y}
                onClick={() => setYearly(y)}
                className={`relative rounded-lg px-4 py-2 text-[14px] font-semibold transition-colors ${
                  yearly === y ? "text-white" : "text-ink/55 hover:text-ink"
                }`}
              >
                {yearly === y && (
                  <motion.span layoutId="billing" className="absolute inset-0 rounded-lg bg-navy" transition={{ duration: 0.35, ease }} />
                )}
                <span className="relative flex items-center gap-2">
                  {y ? t("billing.yearly") : t("billing.monthly")}
                  {y && (
                    <span className={`text-[12px] font-semibold ${yearly ? "text-cyan" : "text-teal"}`}>{t("billing.yearlyNote")}</span>
                  )}
                </span>
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {plans.map((p, i) => {
            const dark = i === 1;
            const price = yearly ? p.monthly * 11 : p.monthly;
            return (
              <Reveal key={p.name} delay={i * 0.06}>
                <article
                  className={`flex h-full flex-col rounded-2xl p-7 sm:p-8 ${
                    dark ? "bg-navy text-white shadow-[0_40px_80px_-40px_rgba(17,24,51,0.55)]" : "border border-ink/8 bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className={`text-[20px] font-semibold tracking-[-0.02em] ${dark ? "text-white" : "text-ink"}`}>{p.name}</h3>
                    {p.setup === 0 && (
                      <span className="rounded-md border border-ink/10 px-2 py-0.5 text-[12px] font-semibold text-ink/50">{t("unit.addon")}</span>
                    )}
                  </div>
                  <p className={`mt-1.5 text-[14.5px] font-medium ${dark ? "text-white/55" : "text-ink/50"}`}>{p.for}</p>

                  <div className="mt-8">
                    <div className={`text-[13px] font-semibold ${dark ? "text-white/45" : "text-ink/40"}`}>{t("unit.from")}</div>
                    <div className="mt-1 flex items-baseline gap-1.5">
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.span
                          key={price}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.25, ease }}
                          className={`text-[44px] font-semibold leading-none tracking-[-0.04em] tabular-nums ${dark ? "text-white" : "text-ink"}`}
                        >
                          {money(price)}
                        </motion.span>
                      </AnimatePresence>
                      <span className={`text-[15px] font-medium ${dark ? "text-white/45" : "text-ink/40"}`}>
                        {yearly ? t("unit.perYear") : t("unit.perMonth")}
                      </span>
                    </div>
                    <div className={`mt-2 text-[14px] font-medium ${dark ? "text-white/55" : "text-ink/50"}`}>
                      {p.setup > 0 ? `+ ${money(p.setup)} ${t("unit.setup")}` : t("unit.noSetup")}
                    </div>
                  </div>

                  <a
                    href="#contact"
                    className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-[14.5px] font-semibold transition-colors ${
                      dark ? "bg-white text-navy hover:bg-white/90" : "bg-navy text-white hover:bg-[#1c2650]"
                    }`}
                  >
                    {t("cta")}
                  </a>

                  <ul className={`mt-8 space-y-3.5 border-t pt-7 ${dark ? "border-white/10" : "border-ink/8"}`}>
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-3 text-[14.5px] leading-[1.5] font-medium">
                        <Check className={`mt-0.5 h-4 w-4 shrink-0 ${dark ? "text-cyan" : "text-teal"}`} strokeWidth={2.5} />
                        <span className={dark ? "text-white/75" : "text-ink/65"}>{f}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Two ways to start */}
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {[
            { Icon: Search, key: "audit" as const, price: money(0) },
            { Icon: FlaskConical, key: "pilot" as const, price: null },
          ].map(({ Icon, key, price }, i) => (
            <Reveal key={key} delay={i * 0.06}>
              <div className="flex h-full gap-5 rounded-2xl border border-ink/8 bg-white p-6 sm:p-7">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-paper text-teal">
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.9} />
                </span>
                <div>
                  <div className="flex items-baseline gap-3">
                    <h3 className="text-[17px] font-semibold tracking-[-0.015em] text-ink">{t(`${key}.name`)}</h3>
                    {price && <span className="text-[14px] font-semibold text-teal">{price}</span>}
                  </div>
                  <p className="mt-1.5 text-[14.5px] leading-[1.55] font-medium text-ink/50">{t(`${key}.text`)}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-[620px] text-center text-[13.5px] font-medium text-ink/45">{t("footnote")}</p>
      </Container>
    </section>
  );
}
