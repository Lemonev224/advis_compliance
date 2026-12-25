"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Star } from "lucide-react";
import { AppCard, Avatar, Status, ease, type Tone } from "./ui";

/* Example screens of the systems Advisorly builds for clients: an order
   inbox, a booking assistant, a back-office to-do list, dashboards.
   All text comes from the "mockups" messages so they read naturally in
   every language. All names and figures are invented sample data. */

type BookingRow = { name: string; lang: string; detail: string; status: string; tone: Tone };
type ReviewRow = { name: string; status: string; tone: Tone };
type Bar = { label: string; value: number; total: number };

type MockProps = { className?: string };

export function BookingsMock({ className = "" }: MockProps) {
  const t = useTranslations("mockups.bookings");
  const rows = t.raw("rows") as BookingRow[];
  return (
    <AppCard title={t("title")} aside={t("aside")} className={className}>
      <ul className="divide-y divide-ink/6">
        {rows.map((r, i) => (
          <li key={r.name} className="flex items-center gap-3 px-2 sm:px-3 py-3">
            <Avatar name={r.name} index={i + 1} />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="truncate text-[13.5px] font-semibold text-ink">{r.name}</span>
                <span className="shrink-0 rounded-md border border-ink/10 px-1.5 py-px text-[10.5px] font-bold text-ink/55">
                  {r.lang}
                </span>
              </div>
              <div className="truncate text-[12px] font-medium text-ink/45">{r.detail}</div>
              <div className="mt-1 sm:hidden">
                <Status tone={r.tone}>{r.status}</Status>
              </div>
            </div>
            <div className="hidden sm:block max-w-[44%]">
              <Status tone={r.tone}>{r.status}</Status>
            </div>
          </li>
        ))}
      </ul>
    </AppCard>
  );
}

/* Progress-bar card shared by the dashboard and demand previews. */
function BarsCard({ className = "" }: { className?: string }) {
  const t = useTranslations("mockups.dashboard");
  const bars = t.raw("bars") as Bar[];
  const tabs = t.raw("tabs") as string[];
  return (
    <AppCard
      title={t("title")}
      className={className}
      aside={
        <span className="flex items-center gap-1 rounded-lg bg-paper p-0.5">
          {tabs.map((s, i) => (
            <span
              key={s}
              className={`rounded-md px-2.5 py-1 text-[12px] font-semibold ${
                i === 0 ? "bg-white text-ink shadow-[0_1px_2px_rgba(11,18,32,0.12)]" : "text-ink/50"
              }`}
            >
              {s}
            </span>
          ))}
        </span>
      }
    >
      <ul className="space-y-1">
        {bars.map((b, i) => (
          <li key={b.label} className="px-2 sm:px-3 py-3">
            <div className="flex items-center justify-between gap-3">
              <span className="truncate text-[13.5px] font-semibold text-ink">{b.label}</span>
              <span className="shrink-0 text-[13px] font-bold tabular-nums text-ink">
                {b.value}
                <span className="text-ink/40"> / {b.total}</span>
              </span>
            </div>
            <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-ink/[0.06]">
              <motion.div
                className="h-full rounded-full bg-brand"
                initial={{ width: 0 }}
                whileInView={{ width: `${(b.value / b.total) * 100}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, delay: 0.15 + i * 0.12, ease }}
              />
            </div>
          </li>
        ))}
      </ul>
      <div className="mx-2 sm:mx-3 mt-1 mb-1 border-t border-ink/6 pt-3 text-[12.5px] font-semibold text-ink/55">
        {t("footer")}
      </div>
    </AppCard>
  );
}

export function DashboardMock({ className = "" }: MockProps) {
  return <BarsCard className={className} />;
}

export function ReviewsMock({ className = "" }: MockProps) {
  const t = useTranslations("mockups.reviews");
  const rows = t.raw("rows") as ReviewRow[];
  return (
    <AppCard title={t("title")} aside={t("aside")} className={className}>
      <div className="flex items-center gap-4 rounded-xl bg-paper/70 px-3 sm:px-4 py-4">
        <div className="text-[40px] font-bold leading-none tracking-[-0.03em] text-ink tabular-nums">
          {t("rating")}
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-0.5 text-[#E0A63A]">
            {[0, 1, 2, 3, 4].map((s) => (
              <Star key={s} className="h-4 w-4 fill-current" strokeWidth={0} />
            ))}
          </div>
          <div className="mt-1.5 truncate text-[12.5px] font-semibold text-ink/55">
            {t("from")} · <span className="text-[#1E9E6B]">{t("newThisMonth")}</span>
          </div>
        </div>
      </div>
      <ul className="mt-1 divide-y divide-ink/6">
        {rows.map((r) => (
          <li key={r.name} className="flex items-center justify-between gap-3 px-2 sm:px-3 py-3">
            <span className="truncate text-[13.5px] font-semibold text-ink">{r.name}</span>
            <div className="max-w-[55%]">
              <Status tone={r.tone}>{r.status}</Status>
            </div>
          </li>
        ))}
      </ul>
    </AppCard>
  );
}
