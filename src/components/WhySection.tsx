"use client";

import { useTranslations } from "next-intl";
import { Container, Reveal, Title } from "./ui";

type Row = { label: string; text: string };

/* How we work with clients, as a short list of commitments. */
export function WhySection() {
  const t = useTranslations("why");
  const rows = t.raw("rows") as Row[];

  return (
    <section id="why" className="relative bg-white py-24 lg:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <Title lead={t("titleLead")} highlight={t("titleHighlight")} />
            <p className="mt-6 max-w-[440px] text-[17px] font-medium leading-[1.6] text-ink/65">{t("subtext")}</p>
            <p className="mt-8 max-w-[440px] text-[14.5px] font-medium leading-[1.6] text-ink/60">{t("note")}</p>
          </Reveal>
          <Reveal delay={0.06} className="lg:col-span-7">
            <dl className="border-t border-ink/12">
              {rows.map((r) => (
                <div key={r.label} className="grid gap-1 border-b border-ink/12 py-5 sm:grid-cols-[1fr_1.6fr] sm:gap-6">
                  <dt className="text-[15.5px] font-medium text-ink/60">{r.label}</dt>
                  <dd className="text-[17px] font-semibold tracking-[-0.01em] text-ink">{r.text}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
