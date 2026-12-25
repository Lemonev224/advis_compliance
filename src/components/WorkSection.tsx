"use client";

import { useTranslations } from "next-intl";
import { Database, Mail, Tablet } from "lucide-react";
import { Container, Reveal, Title } from "./ui";
import { HeroFlow } from "./HeroFlow";

type Tool = { title: string; text: string };
const toolIcons = [Mail, Database, Tablet];

/* Centred showcase: the flow diagram as the hero of the section, with the
   tools we connect to listed underneath. Example data only. */
export function WorkSection() {
  const t = useTranslations("work");
  const tt = useTranslations("tools");
  const tools = tt.raw("items") as Tool[];

  return (
    <section id="work" className="relative overflow-hidden bg-paper py-24 lg:py-32">
      <Container>
        <div className="mx-auto max-w-[760px] text-center">
          <Reveal>
            <Title lead={t("titleLead")} highlight={t("titleHighlight")} />
          </Reveal>
          <Reveal delay={0.05}>
            <p className="mx-auto mt-6 max-w-[560px] text-[17px] leading-[1.6] font-medium text-ink/65">{t("subtext")}</p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-14 lg:mt-16">
          <div className="rounded-[22px] border border-ink/8 bg-white px-5 pt-12 pb-8 shadow-[0_40px_80px_-48px_rgba(17,24,51,0.3)] sm:px-8 lg:px-12 lg:pt-14 lg:pb-10">
            <HeroFlow />
          </div>
          <p className="mt-4 text-center text-[12.5px] font-medium text-ink/40">{t("captions.flow")}</p>
        </Reveal>

        <div className="mx-auto mt-16 grid max-w-[1040px] gap-10 sm:grid-cols-3 lg:mt-20">
          {tools.map((it, i) => {
            const Icon = toolIcons[i] ?? Mail;
            return (
              <Reveal key={it.title} delay={i * 0.06} className="text-center">
                <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl border border-ink/8 bg-white text-teal">
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.9} />
                </span>
                <h3 className="mt-5 text-[17px] font-semibold tracking-[-0.015em] text-ink">{it.title}</h3>
                <p className="mx-auto mt-2 max-w-[280px] text-[14.5px] leading-[1.6] font-medium text-ink/60">{it.text}</p>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
