"use client";

import { useTranslations } from "next-intl";
import { Container, Reveal, SectionHead } from "./ui";

type Sector = { name: string; text: string; items: string[] };

/* The kinds of business we work with, as three text columns. */
export function SectorsSection() {
  const t = useTranslations("sectors");
  const sectors = t.raw("items") as Sector[];

  return (
    <section id="sectors" className="relative bg-paper py-24 lg:py-32">
      <Container>
        <SectionHead lead={t("titleLead")} highlight={t("titleHighlight")} subtext={t("subtext")} />
        <div className="mt-14 grid gap-14 lg:mt-20 lg:grid-cols-3 lg:gap-12">
          {sectors.map((s, i) => (
            <Reveal key={s.name} delay={i * 0.06}>
              <h3 className="text-[24px] font-semibold tracking-[-0.025em] text-ink">{s.name}</h3>
              <p className="mt-2 text-[16px] font-medium text-ink/60">{s.text}</p>
              <ul className="mt-6 border-t border-ink/12">
                {s.items.map((it) => (
                  <li key={it} className="border-b border-ink/12 py-3.5 text-[15.5px] font-medium leading-[1.5] text-ink/80">
                    {it}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
