"use client";

import { useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import { ButtonLink, Container, Reveal, SectionHead } from "./ui";

type Item = { title: string; text: string; gets: string[] };

/* The practice areas as a plain list: what the service is, and what it
   typically includes. */
export function ServicesSection() {
  const t = useTranslations("services");
  const items = t.raw("items") as Item[];

  return (
    <section id="services" className="relative bg-white py-24 lg:py-32">
      <Container>
        <SectionHead lead={t("titleLead")} highlight={t("titleHighlight")} subtext={t("subtext")} />

        <ul className="mt-14 border-t border-ink/12 lg:mt-20">
          {items.map((it) => (
            <li key={it.title} className="border-b border-ink/12">
              <Reveal className="grid gap-6 py-10 lg:grid-cols-12 lg:gap-10 lg:py-12">
                <h3 className="text-balance text-[24px] font-semibold leading-[1.2] tracking-[-0.025em] text-ink lg:col-span-4 lg:text-[28px]">
                  {it.title}
                </h3>
                <p className="max-w-[480px] text-[17px] font-medium leading-[1.6] text-ink/65 lg:col-span-4">{it.text}</p>
                <div className="lg:col-span-4">
                  <div className="text-[13.5px] font-semibold text-ink/60">{t("getsLabel")}</div>
                  <ul className="mt-3 space-y-2">
                    {it.gets.map((g) => (
                      <li key={g} className="text-[15.5px] font-medium leading-[1.5] text-ink">
                        {g}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-12">
          <ButtonLink href="#contact">
            {t("cta")}
            <ArrowUpRight className="h-4 w-4" strokeWidth={2.25} />
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
