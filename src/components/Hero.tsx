"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ButtonLink, Container, ease } from "./ui";

type Stat = { value: string; label: string };

/* Consultancy opening: who we are and what we do on the left-aligned grid,
   a photo of where we are based, then four plain facts about working with us. */
export function Hero() {
  const t = useTranslations("hero");
  const ts = useTranslations("stats");
  const stats = ts.raw("items") as Stat[];

  return (
    <section id="top" className="relative bg-white font-display">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
          className="pt-[128px] sm:pt-[152px]"
        >
          <p className="text-[14px] font-semibold text-teal">{t("label")}</p>
          <h1 className="mt-5 max-w-[1020px] text-balance text-[38px] font-semibold leading-[1.06] tracking-[-0.035em] text-ink sm:text-[54px] lg:text-[68px]">
            {t("headlineLead")} <span className="text-accent">{t("headlineHighlight")}</span>
          </h1>
          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
            <p className="max-w-[640px] text-[17px] font-medium leading-[1.6] text-ink/65 sm:text-[19px] lg:col-span-7">
              {t("subtext")}
            </p>
            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <ButtonLink href="#contact">
                {t("ctaPrimary")}
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.25} />
              </ButtonLink>
              <ButtonLink href="#process" variant="secondary">
                {t("ctaSecondary")}
                <ArrowRight className="h-4 w-4 text-ink/40" strokeWidth={2.25} />
              </ButtonLink>
            </div>
          </div>
        </motion.div>

        <div className="relative mt-14 h-[240px] overflow-hidden rounded-lg sm:h-[340px] lg:mt-16 lg:h-[440px]">
          <Image
            src="/andorra.png"
            alt={t("imageAlt")}
            fill
            loading="eager"
            fetchPriority="high"
            className="object-cover object-[50%_60%]"
            sizes="(min-width: 1320px) 1240px, 100vw"
          />
        </div>

        <dl className="grid grid-cols-2 border-b border-ink/12 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col-reverse justify-end gap-2 py-8 pr-4 lg:py-10 ${i % 2 === 1 ? "border-l border-ink/12 pl-5 sm:pl-8" : ""} ${
                i > 1 ? "border-t border-ink/12 lg:border-t-0" : ""
              } ${i === 2 ? "lg:border-l lg:pl-8" : ""}`}
            >
              <dt className="text-[14.5px] font-medium leading-[1.5] text-ink/60">{s.label}</dt>
              <dd className="text-[24px] font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-[30px]">{s.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
