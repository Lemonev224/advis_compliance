"use client";

import { useTranslations } from "next-intl";
import { Container, Reveal, SectionHead } from "./ui";

type Example = { sector: string; situation: string; approach: string; result: string };

/* Typical projects told as situation, approach and outcome. These are
   examples of our approach, not client case studies, and the copy says so. */
export function WorkSection() {
  const t = useTranslations("work");
  const items = t.raw("items") as Example[];
  const cols = t.raw("cols") as string[];

  return (
    <section id="work" className="relative bg-white py-24 lg:py-32">
      <Container>
        <SectionHead lead={t("titleLead")} highlight={t("titleHighlight")} subtext={t("subtext")} />
        <div className="mt-14 border-t border-ink/12 lg:mt-20">
          {items.map((it) => (
            <Reveal key={it.sector} className="border-b border-ink/12 py-10 lg:py-12">
              <article className="grid gap-7 lg:grid-cols-12 lg:gap-10">
                <h3 className="text-[24px] font-semibold leading-[1.2] tracking-[-0.025em] text-ink lg:col-span-3">{it.sector}</h3>
                <dl className="grid gap-7 md:grid-cols-3 lg:col-span-9 lg:gap-10">
                  {[it.situation, it.approach, it.result].map((text, i) => (
                    <div key={cols[i]}>
                      <dt className="text-[13.5px] font-semibold text-teal">{cols[i]}</dt>
                      <dd className={`mt-2.5 text-[16px] font-medium leading-[1.6] ${i === 2 ? "text-ink" : "text-ink/65"}`}>{text}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
