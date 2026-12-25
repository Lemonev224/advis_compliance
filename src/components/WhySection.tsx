"use client";

import { useTranslations } from "next-intl";
import { Check, Minus } from "lucide-react";
import { Container, Reveal, Title } from "./ui";

type Row = { label: string; us: string; them: string };

/* Comparison table: Advisorly against a typical IT project. */
export function WhySection() {
  const t = useTranslations("why");
  const rows = t.raw("compare.rows") as Row[];

  return (
    <section id="why" className="relative bg-white py-24 lg:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal>
              <Title lead={t("titleLead")} highlight={t("titleHighlight")} />
            </Reveal>
            <Reveal delay={0.05}>
              <p className="mt-6 max-w-[380px] text-[17px] leading-[1.6] font-medium text-ink/65">{t("subtext")}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-10 max-w-[360px] text-[13.5px] leading-[1.6] font-medium text-ink/40">{t("note")}</p>
            </Reveal>
          </div>

          <Reveal delay={0.08} className="lg:col-span-8">
            <div className="overflow-hidden rounded-2xl border border-ink/8">
              <div className="hidden border-b border-ink/8 bg-paper/70 text-[13px] font-semibold sm:grid sm:grid-cols-[1fr_1.3fr_1.3fr]">
                <div className="px-4 py-4 sm:px-6" />
                <div className="flex items-center gap-2 px-4 py-4 text-ink sm:px-6">
                  <img src="/icon.svg" alt="" className="h-4 w-4" />
                  {t("compare.us")}
                </div>
                <div className="px-4 py-4 text-ink/45 sm:px-6">{t("compare.them")}</div>
              </div>
              <ul className="divide-y divide-ink/[0.07]">
                {rows.map((r) => (
                  <li key={r.label} className="grid gap-2 px-5 py-5 text-[14.5px] sm:grid-cols-[1fr_1.3fr_1.3fr] sm:gap-0 sm:p-0">
                    <div className="font-semibold text-ink/80 sm:px-6 sm:py-5">{r.label}</div>
                    <div className="flex gap-2.5 font-medium text-ink sm:bg-teal/[0.03] sm:px-6 sm:py-5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal" strokeWidth={2.5} />
                      <span>
                        {r.us}
                        <span className="text-ink/35 sm:hidden"> · {t("compare.us")}</span>
                      </span>
                    </div>
                    <div className="flex gap-2.5 font-medium text-ink/45 sm:px-6 sm:py-5">
                      <Minus className="mt-0.5 h-4 w-4 shrink-0 text-ink/25" strokeWidth={2.5} />
                      <span>
                        {r.them}
                        <span className="text-ink/30 sm:hidden"> · {t("compare.them")}</span>
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
