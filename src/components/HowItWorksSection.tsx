"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { CalendarDays, Check, Database, Mail, MessageCircle } from "lucide-react";
import { Container, Panel, Reveal, Status, Title, ease } from "./ui";

type Step = { title: string; text: string };

/* Four steps as columns, each with a small screen above it showing what
   that step looks like for the client. */

function Visual({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-[190px] items-center justify-center rounded-2xl border border-ink/[0.06] bg-paper/80 px-5">
      <div className="w-full max-w-[240px]">{children}</div>
    </div>
  );
}

function AuditVisual() {
  const t = useTranslations("howItWorks.visual");
  return (
    <Panel className="p-4">
      <div className="flex items-center gap-2.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-paper text-teal">
          <CalendarDays className="h-4 w-4" />
        </span>
        <div>
          <div className="text-[13px] font-semibold text-ink">{t("auditTitle")}</div>
          <div className="text-[11.5px] font-medium text-ink/45">{t("auditTime")}</div>
        </div>
      </div>
      <div className="mt-3.5 border-t border-ink/[0.06] pt-3">
        <Status tone="ok">{t("auditStatus")}</Status>
      </div>
    </Panel>
  );
}

function PlanVisual() {
  const t = useTranslations("howItWorks.visual");
  const items = t.raw("planItems") as string[];
  return (
    <Panel className="p-4">
      <div className="text-[13px] font-semibold text-ink">{t("planTitle")}</div>
      <ul className="mt-3 space-y-2">
        {items.map((it, i) => (
          <motion.li
            key={it}
            initial={{ opacity: 0, x: -6 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 + i * 0.12, ease }}
            className="flex items-center gap-2 text-[12px] font-medium text-ink/65"
          >
            <span className="flex h-4 w-4 items-center justify-center rounded-[5px] bg-teal/12 text-teal">
              <Check className="h-3 w-3" strokeWidth={3} />
            </span>
            {it}
          </motion.li>
        ))}
      </ul>
    </Panel>
  );
}

function BuildVisual() {
  const t = useTranslations("howItWorks.visual");
  const icons = [Mail, MessageCircle, Database];
  return (
    <div className="flex flex-col items-center">
      <div className="flex gap-3">
        {icons.map((Icon, i) => (
          <Panel key={i} className="flex h-10 w-10 items-center justify-center text-ink/65">
            <Icon className="h-4 w-4" />
          </Panel>
        ))}
      </div>
      <svg viewBox="0 0 160 36" className="h-9 w-[160px]" fill="none">
        {[28, 80, 132].map((x, i) => (
          <motion.path
            key={x}
            d={`M ${x} 0 C ${x} 20, 80 14, 80 36`}
            stroke="#0397bd"
            strokeOpacity="0.5"
            strokeWidth="1.5"
            strokeDasharray="3 3"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 + i * 0.1 }}
          />
        ))}
      </svg>
      <div className="flex items-center gap-2 rounded-xl bg-navy px-3.5 py-2 text-[12px] font-semibold text-white">
        <img src="/icon.svg" alt="" className="h-4 w-4" />
        {t("buildLabel")}
      </div>
    </div>
  );
}

function RunVisual() {
  const t = useTranslations("howItWorks.visual");
  return (
    <Panel className="p-4">
      <div className="flex items-center justify-between">
        <span className="text-[13px] font-semibold text-ink">{t("runTitle")}</span>
        <span className="text-[11px] font-medium text-ink/40">{t("runMonth")}</span>
      </div>
      <div className="mt-1 text-[11.5px] font-medium text-ink/45">{t("runLabel")}</div>
      <svg viewBox="0 0 200 56" className="mt-2 h-14 w-full" fill="none" preserveAspectRatio="none">
        <motion.path
          d="M0 48 C 30 46, 40 40, 60 38 S 100 30, 120 24 S 160 14, 200 6"
          stroke="#0397bd"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.2, ease }}
        />
      </svg>
    </Panel>
  );
}

export function HowItWorksSection() {
  const t = useTranslations("howItWorks");
  const steps = t.raw("steps") as Step[];
  const visuals = [<AuditVisual key="a" />, <PlanVisual key="p" />, <BuildVisual key="b" />, <RunVisual key="r" />];

  return (
    <section id="process" className="relative bg-white py-24 lg:py-32">
      <Container>
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
          <Reveal>
            <Title lead={t("titleLead")} highlight={t("titleHighlight")} />
          </Reveal>
          <Reveal delay={0.05}>
            <p className="max-w-[460px] text-[17px] leading-[1.6] font-medium text-ink/65 lg:ml-auto">{t("subtext")}</p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <Visual>{visuals[i]}</Visual>
              <h3 className="mt-7 text-[19px] font-semibold tracking-[-0.02em] text-ink">{s.title}</h3>
              <p className="mt-2 text-[15px] leading-[1.6] font-medium text-ink/65">{s.text}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
