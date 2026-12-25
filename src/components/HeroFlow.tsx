"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import {
  CalendarRange,
  ChartColumn,
  Check,
  Database,
  FileText,
  Mail,
  MessageCircle,
  Globe,
  Phone,
  type LucideIcon,
} from "lucide-react";
import { ease } from "./ui";

/* Workflow visual: documents and updates arrive from every source, pass through Advisorly,
   and land in the client's systems. One input/output pair lights up at a
   time, while particles in the logo colours travel along the connections.
   Desktop draws curved connections in an SVG sharing a 1200x440 coordinate
   space with the cards; mobile stacks the same content vertically. */

type Item = { title: string; text: string };

const inIcons: LucideIcon[] = [Mail, MessageCircle, Globe, Phone];
const outIcons: LucideIcon[] = [Database, CalendarRange, FileText, ChartColumn];

const W = 1200;
const H = 440;
const ROWS = [62, 168, 272, 378]; // vertical centres of the cards
const CARD_W = 290;
const HUB = { x: 600, y: 220, w: 240 };

const inPath = (y: number) =>
  `M${CARD_W},${y} C${CARD_W + 120},${y} ${HUB.x - HUB.w / 2 - 90},${HUB.y} ${HUB.x - HUB.w / 2},${HUB.y}`;
const outPath = (y: number) =>
  `M${HUB.x + HUB.w / 2},${HUB.y} C${HUB.x + HUB.w / 2 + 90},${HUB.y} ${W - CARD_W - 120},${y} ${W - CARD_W},${y}`;

function useCycle(n: number, ms: number, enabled: boolean) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!enabled) return;
    const id = window.setInterval(() => setI((v) => (v + 1) % n), ms);
    return () => window.clearInterval(id);
  }, [n, ms, enabled]);
  return i;
}

function Card({
  item,
  Icon,
  active,
  output = false,
  compact = false,
}: {
  item: Item;
  Icon: LucideIcon;
  active: boolean;
  output?: boolean;
  compact?: boolean;
}) {
  return (
    <div
      className={`relative flex items-center gap-3 rounded-xl border bg-white/90 backdrop-blur-sm transition-[border-color,box-shadow] duration-500 ${
        compact ? "p-2.5" : "px-3.5 py-3"
      } ${
        active
          ? "border-teal/40 shadow-[0_0_0_3px_rgba(3,151,189,0.10)]"
          : "border-ink/8 shadow-[0_10px_30px_-24px_rgba(29,34,48,0.35)]"
      }`}
    >
      <span
        className={`flex shrink-0 items-center justify-center rounded-lg transition-colors duration-500 ${
          compact ? "h-8 w-8" : "h-9 w-9"
        } ${active ? "bg-teal text-white" : "bg-paper text-blue"}`}
      >
        <Icon className="h-4 w-4" strokeWidth={2} />
      </span>
      <span className="min-w-0 flex-1">
        <span className={`block truncate font-bold text-ink ${compact ? "text-[12.5px]" : "text-[14px]"}`}>{item.title}</span>
        <span className={`block truncate font-medium text-ink/60 ${compact ? "text-[11px]" : "text-[12.5px]"}`}>{item.text}</span>
      </span>
      {output && (
        <motion.span
          initial={false}
          animate={{ scale: active ? 1 : 0.6, opacity: active ? 1 : 0.25 }}
          transition={{ duration: 0.4, ease }}
          className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal text-white"
        >
          <Check className="h-3 w-3" strokeWidth={3} />
        </motion.span>
      )}
    </div>
  );
}

function Hub({ title, text, compact = false }: { title: string; text: string; compact?: boolean }) {
  return (
    <div className="relative">
      <div className="relative rounded-2xl shadow-[0_20px_44px_-24px_rgba(17,24,51,0.55)]">
        <div
          className={`relative flex items-center gap-3 rounded-2xl bg-navy text-white ${
            compact ? "px-4 py-3.5" : "px-5 py-5"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icon.svg" alt="" className={compact ? "h-8 w-8" : "h-10 w-10"} />
          <div className="min-w-0">
            <div className={`font-bold tracking-[-0.02em] ${compact ? "text-[15px]" : "text-[17px]"}`}>{title}</div>
            <div className={`truncate font-semibold text-white/65 ${compact ? "text-[11.5px]" : "text-[12.5px]"}`}>{text}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function HeroFlow() {
  const t = useTranslations("hero.flow");
  const reduce = useReducedMotion();
  const inputs = t.raw("inputs") as Item[];
  const outputs = t.raw("outputs") as Item[];
  const active = useCycle(inputs.length, 1800, !reduce);

  return (
    <div className="relative">
      {/* ---------- Desktop ---------- */}
      <div className="relative hidden lg:block" style={{ aspectRatio: `${W} / ${H}` }}>
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" aria-hidden>

          {ROWS.map((y, i) => (
            <g key={`in-${y}`}>
              <path d={inPath(y)} fill="none" stroke="rgba(29,34,48,0.10)" strokeWidth={1.5} />
              <path
                d={inPath(y)}
                fill="none"
                stroke="#0397bd"
                strokeWidth={2}
                strokeLinecap="round"
                className="flow-dash"
                style={{ opacity: active === i ? 1 : 0.35, transition: "opacity 0.5s" }}
              />
              {!reduce && (
                <circle r={4} fill="#26ced1">
                  <animateMotion dur="2.4s" begin={`${i * 0.6}s`} repeatCount="indefinite" path={inPath(y)} />
                </circle>
              )}
            </g>
          ))}
          {ROWS.map((y, i) => (
            <g key={`out-${y}`}>
              <path d={outPath(y)} fill="none" stroke="rgba(29,34,48,0.10)" strokeWidth={1.5} />
              <path
                d={outPath(y)}
                fill="none"
                stroke="#0397bd"
                strokeWidth={2}
                strokeLinecap="round"
                className="flow-dash"
                style={{ opacity: active === i ? 1 : 0.35, transition: "opacity 0.5s" }}
              />
              {!reduce && (
                <circle r={4} fill="#324fab">
                  <animateMotion dur="2.4s" begin={`${1.2 + i * 0.6}s`} repeatCount="indefinite" path={outPath(y)} />
                </circle>
              )}
            </g>
          ))}
        </svg>

        {/* Column labels */}
        <div className="absolute -top-9 left-0 text-[13px] font-semibold text-ink/40">{t("inputsLabel")}</div>
        <div className="absolute -top-9 right-0 text-[13px] font-semibold text-ink/40">{t("outputsLabel")}</div>

        {inputs.map((it, i) => (
          <motion.div
            key={it.title}
            className="absolute left-0"
            style={{ top: `${(ROWS[i] / H) * 100}%`, width: `${(CARD_W / W) * 100}%` }}
            initial={{ opacity: 0, x: -16, y: "-50%" }}
            animate={{ opacity: 1, x: 0, y: "-50%" }}
            transition={{ duration: 0.7, delay: 0.7 + i * 0.08, ease }}
          >
            <Card item={it} Icon={inIcons[i]} active={active === i} />
          </motion.div>
        ))}

        <motion.div
          className="absolute"
          style={{
            left: `${((HUB.x - HUB.w / 2) / W) * 100}%`,
            width: `${(HUB.w / W) * 100}%`,
            top: `${(HUB.y / H) * 100}%`,
          }}
          initial={{ opacity: 0, scale: 0.92, y: "-50%" }}
          animate={{ opacity: 1, scale: 1, y: "-50%" }}
          transition={{ duration: 0.8, delay: 0.6, ease }}
        >
          <Hub title={t("hub.title")} text={t("hub.text")} />
        </motion.div>

        {outputs.map((it, i) => (
          <motion.div
            key={it.title}
            className="absolute right-0"
            style={{ top: `${(ROWS[i] / H) * 100}%`, width: `${(CARD_W / W) * 100}%` }}
            initial={{ opacity: 0, x: 16, y: "-50%" }}
            animate={{ opacity: 1, x: 0, y: "-50%" }}
            transition={{ duration: 0.7, delay: 0.9 + i * 0.08, ease }}
          >
            <Card item={it} Icon={outIcons[i]} active={active === i} output />
          </motion.div>
        ))}
      </div>

      {/* ---------- Mobile and tablet ---------- */}
      <motion.div
        className="lg:hidden"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6, ease }}
      >
        <div className="mb-3 text-[12.5px] font-semibold text-ink/40">{t("inputsLabel")}</div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {inputs.map((it, i) => (
            <div key={it.title} className={i >= 2 ? "hidden sm:block" : ""}>
              <Card item={it} Icon={inIcons[i]} active={active === i} compact />
            </div>
          ))}
        </div>
        <Connector />
        <Hub title={t("hub.title")} text={t("hub.text")} compact />
        <Connector />
        <div className="mb-3 text-[12.5px] font-semibold text-ink/40">{t("outputsLabel")}</div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {outputs.map((it, i) => (
            <div key={it.title} className={i >= 2 ? "hidden sm:block" : ""}>
              <Card item={it} Icon={outIcons[i]} active={active === i} output compact />
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

function Connector() {
  return (
    <div aria-hidden className="relative mx-auto my-2 h-10 w-[2px] overflow-hidden bg-ink/10">
      <motion.span
        className="absolute left-0 top-0 h-4 w-full rounded bg-teal"
        animate={{ y: [-16, 40] }}
        transition={{ duration: 1.3, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
