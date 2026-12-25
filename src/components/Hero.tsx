"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  CalendarDays,
  FileText,
  Inbox,
  LayoutGrid,
  Search,
  Settings,
} from "lucide-react";
import { Container, Status, ease, type Tone } from "./ui";

type Stat = { label: string; value: string; delta: string };
type Channel = { label: string; value: number };
type Row = { item: string; party: string; route: string; time: string; status: string; tone: Tone };

/* Smooth area chart drawn from a fixed series (example data). */
const series = [38, 42, 40, 47, 45, 52, 50, 56, 54, 61, 58, 64, 66, 63, 70, 74, 71, 78, 76, 83, 86, 84, 90, 94];

function chartPath(w: number, h: number, pad = 6) {
  const max = 100;
  const min = 25;
  const pts = series.map((v, i) => [
    (i / (series.length - 1)) * w,
    pad + (1 - (v - min) / (max - min)) * (h - pad * 2),
  ]);
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const cx = (x0 + x1) / 2;
    d += ` C ${cx} ${y0}, ${cx} ${y1}, ${x1} ${y1}`;
  }
  return { line: d, area: `${d} L ${w} ${h} L 0 ${h} Z` };
}

function Dashboard() {
  const t = useTranslations("hero.dashboard");
  const stats = t.raw("stats") as Stat[];
  const channels = t.raw("channels") as Channel[];
  const rows = t.raw("rows") as Row[];
  const nav = t.raw("nav") as string[];
  const navIcons = [LayoutGrid, Inbox, CalendarDays, FileText, Settings];
  const { line, area } = chartPath(600, 160);

  return (
    <div className="overflow-hidden rounded-[18px] border border-ink/10 bg-white shadow-[0_1px_2px_rgba(17,24,51,0.04),0_40px_80px_-40px_rgba(17,24,51,0.28)]">
      {/* window bar */}
      <div className="flex items-center gap-3 border-b border-ink/[0.07] bg-[#fbfcfd] px-4 py-3">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-ink/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink/10" />
        </div>
        <div className="mx-auto flex w-full max-w-[320px] items-center justify-center rounded-md border border-ink/[0.07] bg-white px-3 py-1 text-[11.5px] font-medium text-ink/40">
          {t("url")}
        </div>
        <div className="w-[42px]" />
      </div>

      <div className="flex text-left">
        {/* sidebar */}
        <aside className="hidden w-[196px] shrink-0 border-r border-ink/[0.07] bg-[#fbfcfd] p-3 md:block">
          <div className="flex items-center gap-2 px-2 py-2">
            <img src="/icon.svg" alt="" className="h-6 w-6 rounded-md" />
            <span className="text-[13px] font-semibold text-ink">{t("workspace")}</span>
            <ChevronDown className="ml-auto h-3.5 w-3.5 text-ink/30" />
          </div>
          <ul className="mt-4 space-y-0.5">
            {nav.map((n, i) => {
              const Icon = navIcons[i] ?? LayoutGrid;
              const active = i === 0;
              return (
                <li
                  key={n}
                  className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12.5px] font-semibold ${
                    active ? "bg-white text-ink shadow-[0_0_0_1px_rgba(17,24,51,0.07)]" : "text-ink/45"
                  }`}
                >
                  <Icon className="h-[15px] w-[15px]" strokeWidth={1.9} />
                  {n}
                  {i === 1 && (
                    <span className="ml-auto text-[11px] font-semibold tabular-nums text-ink/35">7</span>
                  )}
                </li>
              );
            })}
          </ul>
        </aside>

        {/* main */}
        <div className="min-w-0 flex-1 p-4 sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="text-[16px] font-semibold tracking-[-0.01em] text-ink">{t("title")}</div>
              <div className="mt-0.5 text-[12px] font-medium text-ink/40">{t("subtitle")}</div>
            </div>
            <div className="flex items-center gap-2">
              <div className="hidden items-center gap-2 rounded-lg border border-ink/[0.08] px-2.5 py-1.5 text-[12px] font-medium text-ink/35 lg:flex">
                <Search className="h-3.5 w-3.5" />
                {t("search")}
              </div>
              <div className="flex items-center gap-1.5 rounded-lg border border-ink/[0.08] px-2.5 py-1.5 text-[12px] font-semibold text-ink/60">
                {t("range")}
                <ChevronDown className="h-3.5 w-3.5 text-ink/35" />
              </div>
            </div>
          </div>

          {/* KPIs */}
          <div className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-ink/[0.07] bg-ink/[0.07] lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-white px-4 py-3.5">
                <div className="text-[11.5px] font-medium text-ink/45">{s.label}</div>
                <div className="mt-1.5 flex items-baseline gap-2">
                  <span className="text-[22px] font-semibold leading-none tracking-[-0.02em] text-ink tabular-nums">{s.value}</span>
                  <span className="text-[11px] font-semibold text-[#1E9E6B]">{s.delta}</span>
                </div>
              </div>
            ))}
          </div>

          {/* chart + channels */}
          <div className="mt-4 grid gap-4 lg:grid-cols-3">
            <div className="rounded-xl border border-ink/[0.07] p-4 lg:col-span-2">
              <div className="flex items-center justify-between">
                <span className="text-[12.5px] font-semibold text-ink">{t("chartTitle")}</span>
                <span className="flex items-center gap-1.5 text-[11px] font-medium text-ink/40">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal" />
                  {t("chartLegend")}
                </span>
              </div>
              <svg viewBox="0 0 600 160" preserveAspectRatio="none" className="mt-3 h-[120px] w-full sm:h-[140px]">
                <defs>
                  <linearGradient id="heroArea" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#0397bd" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="#0397bd" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {[40, 80, 120].map((y) => (
                  <line key={y} x1="0" x2="600" y1={y} y2={y} stroke="rgba(29,34,48,0.06)" strokeDasharray="3 4" />
                ))}
                <motion.path
                  d={area}
                  fill="url(#heroArea)"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1, delay: 0.9 }}
                />
                <motion.path
                  d={line}
                  fill="none"
                  stroke="#0397bd"
                  strokeWidth="2"
                  vectorEffect="non-scaling-stroke"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.6, delay: 0.6, ease }}
                />
              </svg>
            </div>

            <div className="hidden rounded-xl border border-ink/[0.07] p-4 sm:block">
              <span className="text-[12.5px] font-semibold text-ink">{t("channelsTitle")}</span>
              <ul className="mt-4 space-y-3.5">
                {channels.map((c, i) => (
                  <li key={c.label}>
                    <div className="flex justify-between text-[11.5px] font-medium">
                      <span className="text-ink/60">{c.label}</span>
                      <span className="tabular-nums text-ink/40">{c.value}%</span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-ink/[0.05]">
                      <motion.div
                        className="h-full rounded-full bg-navy"
                        style={{ opacity: 1 - i * 0.2 }}
                        initial={{ width: 0 }}
                        animate={{ width: `${c.value}%` }}
                        transition={{ duration: 1, delay: 0.8 + i * 0.08, ease }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* activity */}
          <div className="mt-4 overflow-hidden rounded-xl border border-ink/[0.07]">
            <div className="flex items-center justify-between border-b border-ink/[0.07] px-4 py-3">
              <span className="text-[12.5px] font-semibold text-ink">{t("activityTitle")}</span>
              <span className="text-[11.5px] font-semibold text-ink/40">{t("viewAll")}</span>
            </div>
            <ul className="divide-y divide-ink/[0.06]">
              {rows.map((r, i) => (
                <motion.li
                  key={r.item}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4, delay: 1 + i * 0.07, ease }}
                  className="grid grid-cols-[1fr_auto] items-center gap-4 px-4 py-2.5 sm:grid-cols-[1.4fr_1fr_64px_130px]"
                >
                  <div className="min-w-0">
                    <div className="truncate text-[12.5px] font-semibold text-ink">{r.item}</div>
                    <div className="truncate text-[11.5px] font-medium text-ink/40">{r.party}</div>
                  </div>
                  <div className="hidden truncate text-[12px] font-medium text-ink/60 sm:block">{r.route}</div>
                  <div className="hidden text-[11.5px] font-medium tabular-nums text-ink/35 sm:block">{r.time}</div>
                  <div className="justify-self-end sm:justify-self-start">
                    <Status tone={r.tone}>{r.status}</Status>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  const t = useTranslations("hero");
  const facts = t.raw("facts") as string[];

  return (
    <section id="top" className="relative z-0 overflow-hidden bg-white font-display">
      {/* Quiet backdrop: a faint grid that fades out towards the dashboard */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-[720px] bg-grid [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black_20%,transparent_75%)]" />
      </div>

      <Container className="relative">
        <div className="mx-auto flex max-w-[960px] flex-col items-center pt-[148px] text-center sm:pt-[168px]">

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.06, ease }}
            className="text-balance text-[40px] font-semibold leading-[1.05] tracking-[-0.035em] text-ink sm:text-[56px] lg:text-[68px]"
          >
            {t("headlineLead")} <br className="hidden sm:block" />
            <span className="text-accent">{t("headlineHighlight")}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease }}
            className="mt-6 max-w-[560px] text-balance text-[17px] font-medium leading-[1.6] text-ink/65 sm:text-[18px]"
          >
            {t("subtext")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease }}
            className="mt-9 flex flex-wrap items-center justify-center gap-3"
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-xl bg-navy px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#1c2650] active:scale-[0.98]"
            >
              {t("ctaPrimary")}
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={2.25}
              />
            </a>
            <a
              href="#process"
              className="group inline-flex items-center gap-2 rounded-xl border border-ink/12 bg-white px-6 py-3.5 text-[15px] font-semibold text-ink transition-colors hover:border-ink/30"
            >
              {t("ctaSecondary")}
              <ArrowRight className="h-4 w-4 text-ink/40 transition-transform group-hover:translate-x-0.5" strokeWidth={2.25} />
            </a>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.34, ease }}
            className="mt-8 flex flex-col items-center justify-center gap-x-5 gap-y-1.5 text-[13px] font-medium text-ink/40 sm:flex-row sm:flex-wrap"
          >
            {facts.map((f, i) => (
              <li key={f} className="flex items-center gap-5">
                {i > 0 && <span aria-hidden className="hidden h-3 w-px bg-ink/15 sm:block" />}
                {f}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease }}
          className="relative mx-auto mt-16 max-w-[1120px] pb-20 sm:mt-20 lg:pb-28"
        >
          <Dashboard />
          <p className="mt-4 text-center text-[12px] font-medium text-ink/35">{t("dashboardNote")}</p>
        </motion.div>
      </Container>
    </section>
  );
}
