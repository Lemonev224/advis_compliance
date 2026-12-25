"use client";

import { useTranslations } from "next-intl";
import { Container, Reveal, SectionHead } from "./ui";

type Step = { title: string; text: string; get: string };

/* The four stages of an engagement, each ending in what the client receives. */
export function HowItWorksSection() {
  const t = useTranslations("howItWorks");
  const steps = t.raw("steps") as Step[];

  return (
    <section id="process" className="relative bg-navy py-24 lg:py-32">
      <Container>
        <SectionHead light lead={t("titleLead")} highlight={t("titleHighlight")} subtext={t("subtext")} />
        <ol className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 0.06} className="flex h-full flex-col">
                <span className="text-[15px] font-semibold tabular-nums text-cyan">{i + 1}</span>
                <h3 className="mt-3 text-[22px] font-semibold leading-[1.2] tracking-[-0.025em] text-white">{s.title}</h3>
                <p className="mb-8 mt-3 text-[15.5px] font-medium leading-[1.6] text-white/70">{s.text}</p>
                <div className="mt-auto border-t border-white/20 pt-4 lg:min-h-[104px]">
                  <div className="text-[13.5px] font-medium text-white/60">{t("getLabel")}</div>
                  <p className="mt-1 text-[15.5px] font-semibold leading-[1.45] text-white">{s.get}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
