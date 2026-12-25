"use client";

import { useTranslations } from "next-intl";
import { ArrowUpRight, Check, Factory, Store, ConciergeBell, type LucideIcon } from "lucide-react";
import { Container, Reveal, Title } from "./ui";

type Sector = { name: string; text: string; items: string[] };

/* Two coloured story cards, one per kind of business we serve. */
function SectorCard({
  sector,
  Icon,
  tone,
  cta,
  delay,
}: {
  sector: Sector;
  Icon: LucideIcon;
  tone: "navy" | "teal" | "blue";
  cta: string;
  delay: number;
}) {
  const bg = {
    navy: "bg-navy",
    teal: "bg-[linear-gradient(135deg,#0397bd_0%,#0b7fa6_55%,#1f6f9e_100%)]",
    blue: "bg-[linear-gradient(135deg,#324fab_0%,#273f8f_60%,#1b2a66_100%)]",
  }[tone];
  return (
    <Reveal delay={delay}>
      <article className={`relative isolate flex h-full flex-col overflow-hidden rounded-[24px] p-7 text-white sm:p-9 ${bg}`}>
        <div
          aria-hidden
          className="absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(255,255,255,0.14), transparent 70%)" }}
        />
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/12 text-white">
          <Icon className="h-6 w-6" strokeWidth={1.75} />
        </span>
        <h3 className="mt-7 text-[26px] font-semibold tracking-[-0.03em] sm:text-[28px]">{sector.name}</h3>
        <p className="mt-2 text-[16px] font-medium text-white/70">{sector.text}</p>
        <ul className="mb-10 mt-8 space-y-3.5 border-t border-white/15 pt-7">
          {sector.items.map((it) => (
            <li key={it} className="flex gap-3 text-[15.5px] leading-[1.5] font-medium text-white/90">
              <Check className={`mt-0.5 h-4 w-4 shrink-0 ${tone === "navy" ? "text-cyan" : "text-white"}`} strokeWidth={2.5} />
              {it}
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="group mt-auto inline-flex w-fit items-center gap-2 rounded-xl bg-white px-5 py-3 text-[14.5px] font-semibold text-navy transition-colors hover:bg-white/90"
        >
          {cta}
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2.25} />
        </a>
      </article>
    </Reveal>
  );
}

export function SectorsSection() {
  const t = useTranslations("sectors");
  const sectors = t.raw("items") as Sector[];

  return (
    <section id="sectors" className="relative bg-white py-24 lg:py-32">
      <Container>
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
          <Reveal>
            <Title lead={t("titleLead")} highlight={t("titleHighlight")} />
          </Reveal>
          <Reveal delay={0.05}>
            <p className="max-w-[460px] text-[17px] leading-[1.6] font-medium text-ink/65 lg:ml-auto">{t("subtext")}</p>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-4 lg:mt-16 lg:grid-cols-3">
          <SectorCard sector={sectors[0]} Icon={Factory} tone="navy" cta={t("cta")} delay={0} />
          <SectorCard sector={sectors[1]} Icon={ConciergeBell} tone="teal" cta={t("cta")} delay={0.08} />
          <SectorCard sector={sectors[2]} Icon={Store} tone="blue" cta={t("cta")} delay={0.16} />
        </div>
      </Container>
    </section>
  );
}
