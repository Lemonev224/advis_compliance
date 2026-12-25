"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { CalendarCheck, Clock, Handshake, LineChart } from "lucide-react";
import { Container, Reveal, Title, ease } from "./ui";

type Stat = { value: string; label: string };
const icons = [Clock, CalendarCheck, Handshake, LineChart];

/* A band of flowing lines with four plain facts about how we work. */
function Waves() {
  const paths = Array.from({ length: 14 }, (_, i) => {
    const o = i * 7;
    return `M -50 ${150 + o} C 250 ${40 + o * 1.4}, 450 ${260 - o}, 720 ${140 + o * 0.6} S 1150 ${30 + o}, 1500 ${120 + o * 0.8}`;
  });
  return (
    <svg aria-hidden viewBox="0 0 1440 300" preserveAspectRatio="none" className="absolute inset-x-0 top-1/2 h-[300px] w-full -translate-y-1/2">
      {paths.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          fill="none"
          stroke={i % 3 === 0 ? "#324fab" : "#0397bd"}
          strokeOpacity={0.08 + (i % 4) * 0.025}
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2.2, delay: i * 0.04, ease }}
        />
      ))}
    </svg>
  );
}

export function StatsSection() {
  const t = useTranslations("stats");
  const items = t.raw("items") as Stat[];

  return (
    <section className="relative overflow-hidden bg-white py-24 lg:py-32">
      <Container>
        <Reveal className="mx-auto max-w-[680px] text-center">
          <Title lead={t("titleLead")} highlight={t("titleHighlight")} />
        </Reveal>

        <div className="relative mt-16 lg:mt-20">
          <Waves />
          <div className="relative grid grid-cols-2 border-y border-ink/8 bg-white/60 backdrop-blur-[2px] lg:grid-cols-4">
            {items.map((s, i) => {
              const Icon = icons[i] ?? Clock;
              return (
                <Reveal
                  key={s.label}
                  delay={i * 0.06}
                  className={`px-6 py-10 sm:px-8 lg:py-14 ${i % 2 === 1 ? "border-l border-ink/8" : ""} ${
                    i > 1 ? "border-t border-ink/8 lg:border-t-0" : ""
                  } ${i === 2 ? "lg:border-l" : ""}`}
                >
                  <Icon className="h-[18px] w-[18px] text-ink/35" strokeWidth={1.9} />
                  <div className="mt-6 text-[36px] font-semibold leading-none tracking-[-0.035em] text-ink sm:text-[44px]">{s.value}</div>
                  <div className="mt-3 text-[14.5px] font-medium text-ink/60">{s.label}</div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
