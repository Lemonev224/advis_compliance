"use client";

import { useTranslations } from "next-intl";
import { Container, Reveal, Title } from "./ui";

type Item = { title: string; text: string };

/* Split layout: the argument and an example figure on the left, the jobs we
   take off your plate on the right, ending with the one you keep. */
export function ProblemSection() {
  const t = useTranslations("problem");
  const items = t.raw("items") as Item[];

  return (
    <section id="problem" className="relative bg-white py-24 lg:py-32">
      <Container>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <Title lead={t("titleLead")} highlight={t("titleHighlight")} />
            </Reveal>
            <Reveal delay={0.05}>
              <p className="mt-6 max-w-[460px] text-[17px] leading-[1.6] font-medium text-ink/65">{t("subtext")}</p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-10 max-w-[380px] rounded-2xl border border-ink/8 bg-paper p-6">
                <div className="text-[12.5px] font-semibold text-ink/40">{t("exampleLabel")}</div>
                <div className="mt-3 text-[40px] font-semibold leading-none tracking-[-0.035em] text-ink">{t("exampleValue")}</div>
                <p className="mt-4 text-[14.5px] leading-[1.55] font-medium text-ink/65">{t("exampleText")}</p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <ul className="divide-y divide-ink/8 border-y border-ink/8">
              {items.map((it, i) => (
                <Reveal key={it.title} delay={i * 0.06}>
                  <li className="flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
                    <div>
                      <h3 className="text-[18px] font-semibold tracking-[-0.015em] text-ink">{it.title}</h3>
                      <p className="mt-1.5 max-w-[440px] text-[15px] leading-[1.55] font-medium text-ink/60">{it.text}</p>
                    </div>
                    <span className="shrink-0 self-start rounded-lg border border-ink/8 bg-paper px-3 py-1.5 text-[12.5px] font-semibold text-ink/65 sm:self-center">
                      {t("handledTag")}
                    </span>
                  </li>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={0.3}>
              <div className="mt-5 flex flex-col gap-4 rounded-2xl bg-navy px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-7">
                <div>
                  <h3 className="text-[18px] font-semibold tracking-[-0.015em] text-white">{t("finalTitle")}</h3>
                  <p className="mt-1.5 text-[15px] font-medium text-white/65">{t("finalText")}</p>
                </div>
                <span className="shrink-0 self-start rounded-lg bg-white px-3 py-1.5 text-[12.5px] font-semibold text-navy sm:self-center">
                  {t("finalTag")}
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
