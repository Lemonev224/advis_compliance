"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { ArrowRight, ArrowUpRight, Check, FileText } from "lucide-react";
import { ButtonLink, Container, Panel, Reveal, Status, Title, ease } from "./ui";

type Item = { title: string; text: string };

/* Bento grid: each service gets a card with a small live-looking
   illustration on top and a short description underneath. */

function Card({
  item,
  children,
  className = "",
  delay = 0,
}: {
  item: Item;
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <Reveal delay={delay} className={className}>
      <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-ink/8 bg-paper/70">
        <div className="relative flex items-center justify-center overflow-hidden px-5 py-10 sm:h-[270px] sm:px-6 sm:py-0">
          <div aria-hidden className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_70%_70%_at_50%_45%,black_10%,transparent_80%)]" />
          <div className="relative w-full">{children}</div>
        </div>
        <div className="mt-auto border-t border-ink/[0.06] bg-white/60 p-7">
          <h3 className="text-[19px] font-semibold tracking-[-0.02em] text-ink">{item.title}</h3>
          <p className="mt-2 max-w-[460px] text-[15px] leading-[1.6] font-medium text-ink/65">{item.text}</p>
        </div>
      </article>
    </Reveal>
  );
}

function AppVisual() {
  const t = useTranslations("services.visual");
  const steps = t.raw("steps") as string[];
  return (
    <Panel className="mx-auto max-w-[520px] overflow-hidden">
      <div className="flex items-center justify-between border-b border-ink/[0.06] px-4 py-3">
        <div>
          <div className="text-[13px] font-semibold text-ink">{t("appTitle")}</div>
          <div className="text-[11.5px] font-medium text-ink/45">{t("appSub")}</div>
        </div>
        <span className="text-[11.5px] font-semibold text-ink/40">{t("appProgress")}</span>
      </div>
      <div className="grid grid-cols-4 gap-2 p-4">
        {steps.map((st, i) => {
          const done = i < 2;
          const current = i === 2;
          return (
            <motion.div
              key={st}
              initial={{ opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 + i * 0.1, ease }}
              className={`rounded-lg border px-2.5 py-2.5 ${
                current ? "border-teal/40 bg-teal/[0.06]" : "border-ink/[0.07] bg-white"
              }`}
            >
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-md ${
                  done ? "bg-teal text-white" : current ? "border border-teal/50" : "border border-ink/15"
                }`}
              >
                {done && <Check className="h-3 w-3" strokeWidth={3} />}
              </span>
              <div className={`mt-2 truncate text-[12px] font-semibold ${done ? "text-ink/45" : "text-ink"}`}>{st}</div>
            </motion.div>
          );
        })}
      </div>
      <div className="px-4 pb-4">
        <div className="flex w-full items-center justify-center rounded-lg bg-navy py-2.5 text-[12.5px] font-semibold text-white">
          {t("appButton")}
        </div>
      </div>
    </Panel>
  );
}

function OrdersVisual() {
  const t = useTranslations("services.visual");
  return (
    <div className="mx-auto max-w-[280px] space-y-2.5">
      <Panel className="flex items-center gap-3 p-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#D14343]/10 text-[#D14343]">
          <FileText className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <div className="truncate text-[12.5px] font-semibold text-ink">{t("orderFile")}</div>
          <div className="truncate text-[11px] font-medium text-ink/45">{t("orderFrom")}</div>
        </div>
      </Panel>
      <div className="flex justify-center">
        <ArrowRight className="h-4 w-4 rotate-90 text-ink/30" />
      </div>
      <Panel className="p-3.5">
        <div className="text-[12.5px] font-semibold text-ink">{t("orderLabel")}</div>
        <div className="mt-2 space-y-1 text-[12px] font-medium">
          <div className="flex justify-between"><span className="text-ink/45">{t("qty")}</span><span className="font-semibold text-ink">400</span></div>
          <div className="flex justify-between"><span className="text-ink/45">{t("delivery")}</span><span className="font-semibold text-ink">{t("deliveryVal")}</span></div>
        </div>
        <div className="mt-2.5 border-t border-ink/[0.06] pt-2">
          <Status tone="ok">{t("orderStatus")}</Status>
        </div>
      </Panel>
    </div>
  );
}

function MessagesVisual() {
  const t = useTranslations("services.visual");
  return (
    <div className="mx-auto max-w-[300px] space-y-2.5">
      <motion.div
        initial={{ opacity: 0, x: -8 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2, ease }}
        className="w-fit max-w-[85%] rounded-2xl rounded-bl-md border border-ink/[0.07] bg-white px-3.5 py-2.5 text-[13px] font-medium text-ink shadow-sm"
      >
        {t("chatIn")}
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: 8 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.6, ease }}
        className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-navy px-3.5 py-2.5 text-[13px] font-medium text-white"
      >
        {t("chatOut")}
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 1 }}
        className="flex justify-end pt-1"
      >
        <Status tone="ok">{t("chatStatus")}</Status>
      </motion.div>
    </div>
  );
}

function ProductionVisual() {
  const t = useTranslations("services.visual");
  const locale = useLocale();
  const days = t.raw("days") as string[];
  const bars = [52, 68, 61, 74, 83, 30, 0];
  return (
    <Panel className="mx-auto max-w-[560px] p-4 sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="text-[12px] font-semibold text-ink/45">{t("dashTitle")}</div>
          <div className="mt-1 text-[24px] font-semibold tracking-[-0.02em] text-ink">{new Intl.NumberFormat(locale).format(2480)}</div>
        </div>
        <div className="flex gap-5 sm:text-right">
          <div>
            <div className="text-[11px] font-semibold text-ink/40">{t("onTime")}</div>
            <div className="text-[15px] font-semibold text-ink">96%</div>
          </div>
          <div>
            <div className="text-[11px] font-semibold text-ink/40">{t("late")}</div>
            <div className="text-[15px] font-semibold text-ink">3</div>
          </div>
        </div>
      </div>
      <div className="mt-4 flex h-[90px] items-end gap-1.5 sm:gap-2.5">
        {bars.map((h, i) => (
          <div key={i} className="flex h-full flex-1 flex-col justify-end">
            <motion.div
              className={`w-full rounded-md ${i === 4 ? "bg-teal" : "bg-navy/80"}`}
              initial={{ height: 4 }}
              whileInView={{ height: `${Math.max(h, 4)}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 + i * 0.06, ease }}
              style={h === 0 ? { opacity: 0.15 } : undefined}
            />
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-1.5 sm:gap-2.5">
        {days.map((d) => (
          <span key={d} className="flex-1 text-center text-[10.5px] font-semibold text-ink/35">{d}</span>
        ))}
      </div>
    </Panel>
  );
}

export function ServicesSection() {
  const t = useTranslations("services");
  const items = t.raw("items") as Item[];

  return (
    <section id="services" className="relative bg-white py-24 lg:py-32">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[720px]">
            <Reveal>
              <Title lead={t("titleLead")} highlight={t("titleHighlight")} />
            </Reveal>
            <Reveal delay={0.05}>
              <p className="mt-6 max-w-[560px] text-[17px] leading-[1.6] font-medium text-ink/65">{t("subtext")}</p>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <ButtonLink href="#contact">
              {t("cta")}
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.25} />
            </ButtonLink>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 lg:mt-16 lg:grid-cols-3">
          <Card item={items[0]} className="lg:col-span-2">
            <AppVisual />
          </Card>
          <Card item={items[1]} delay={0.06}>
            <OrdersVisual />
          </Card>
          <Card item={items[2]} delay={0.04}>
            <MessagesVisual />
          </Card>
          <Card item={items[3]} className="lg:col-span-2" delay={0.08}>
            <ProductionVisual />
          </Card>
        </div>
      </Container>
    </section>
  );
}
