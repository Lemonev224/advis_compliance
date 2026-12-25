"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/* Shared building blocks for the landing page. The look is editorial and
   restrained: near-black ink on white or warm paper grey, hairline rules,
   oversized Inter headings, and blue used only as a small accent. */

export const ease = [0.16, 1, 0.3, 1] as const;

export type Tone = "ok" | "warn" | "alert" | "info" | "none";

/* Status colours. Always a dot plus coloured text, never a filled pill. */
export const toneText: Record<Tone, string> = {
  ok: "text-[#1E9E6B]",
  warn: "text-[#B7791F]",
  alert: "text-[#D14343]",
  info: "text-blue",
  none: "text-ink/40",
};
export const toneDot: Record<Tone, string> = {
  ok: "bg-[#1E9E6B]",
  warn: "bg-[#E0A63A]",
  alert: "bg-[#D14343]",
  info: "bg-blue",
  none: "bg-ink/20",
};

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 ${className}`}>{children}</div>;
}

export function Reveal({
  children,
  delay = 0,
  className = "",
  y = 16,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* A hairline that draws itself from left to right when it scrolls into view. */
export function Rule({ light = false, className = "" }: { light?: boolean; className?: string }) {
  return (
    <motion.div
      aria-hidden
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 1.2, ease }}
      className={`h-px origin-left ${light ? "bg-white/15" : "bg-ink/12"} ${className}`}
    />
  );
}


/* Section heading: a hairline, then a two-tone title (dark lead, grey
   continuation) and an optional line of supporting text. */
export function SectionHead({
  lead,
  highlight,
  subtext,
  light = false,
}: {
  index?: string;
  label?: string;
  lead: string;
  highlight?: string;
  subtext?: string;
  light?: boolean;
}) {
  return (
    <div>
      <Rule light={light} />
      <div className="pt-10 lg:pt-14">
        <Reveal>
          <h2
            className={`max-w-[860px] text-balance text-[30px] sm:text-[36px] lg:text-[44px] leading-[1.1] font-semibold tracking-[-0.03em] ${
              light ? "text-white" : "text-ink"
            }`}
          >
            {lead}{" "}
            {highlight && <span className={light ? "text-accent-light" : "text-accent"}>{highlight}</span>}
          </h2>
        </Reveal>
        {subtext && (
          <Reveal delay={0.06}>
            <p
              className={`mt-6 max-w-[620px] text-[17px] sm:text-[18px] leading-[1.6] font-medium ${
                light ? "text-white/60" : "text-ink/65"
              }`}
            >
              {subtext}
            </p>
          </Reveal>
        )}
      </div>
    </div>
  );
}

/* Window frame for example screens. */
export function AppCard({
  title,
  aside,
  children,
  className = "",
}: {
  title: string;
  aside?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-ink/10 bg-white shadow-[0_1px_2px_rgba(11,18,32,0.04),0_24px_48px_-32px_rgba(11,18,32,0.25)] ${className}`}
    >
      <div className="flex items-center justify-between gap-3 border-b border-ink/8 px-4 sm:px-5 py-3.5">
        <span className="truncate text-[14px] font-bold text-ink">{title}</span>
        {aside && <span className="shrink-0 text-[12.5px] font-semibold text-ink/40">{aside}</span>}
      </div>
      <div className="p-2 sm:p-3">{children}</div>
    </div>
  );
}

export function Avatar({ name, index = 0 }: { name: string; index?: number }) {
  const tints = ["bg-blue/[0.08] text-blue", "bg-cyan/15 text-teal", "bg-ink/[0.05] text-ink/60"];
  const initials = name
    .split(/\s+/)
    .map((p) => p[0])
    .join("")
    .replace(/[^A-Za-zÀ-ÿ]/g, "")
    .slice(0, 2)
    .toUpperCase();
  return (
    <span
      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11.5px] font-bold ${
        tints[index % tints.length]
      }`}
    >
      {initials}
    </span>
  );
}

export function Status({ tone, children }: { tone: Tone; children: ReactNode }) {
  return (
    <span className={`flex items-center gap-2 text-[12.5px] font-semibold ${toneText[tone]}`}>
      <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${toneDot[tone]}`} />
      <span className="truncate">{children}</span>
    </span>
  );
}

/* Primary and secondary call-to-action links. */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "light";
  className?: string;
}) {
  const styles = {
    primary: "bg-navy text-white hover:bg-[#1c2650]",
    secondary: "border border-ink/15 bg-white text-ink hover:border-ink/40",
    light: "bg-white text-ink hover:bg-white/90",
  }[variant];
  return (
    <a
      href={href}
      className={`group inline-flex items-center justify-center gap-2.5 rounded-md px-6 py-3.5 text-[15px] font-semibold transition-colors ${styles} ${className}`}
    >
      {children}
    </a>
  );
}

/* Two-tone section title without the hairline, for sections that set
   their own layout (split, centred, bento). */
export function Title({
  lead,
  highlight,
  light = false,
  className = "",
}: {
  lead: string;
  highlight?: string;
  light?: boolean;
  className?: string;
}) {
  return (
    <h2
      className={`text-balance text-[30px] sm:text-[36px] lg:text-[44px] leading-[1.1] font-semibold tracking-[-0.03em] ${
        light ? "text-white" : "text-ink"
      } ${className}`}
    >
      {lead}{" "}
      {highlight && <span className={light ? "text-accent-light" : "text-accent"}>{highlight}</span>}
    </h2>
  );
}

/* Soft panel used for small illustrations inside cards. */
export function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-xl border border-ink/[0.07] bg-white shadow-[0_1px_2px_rgba(17,24,51,0.04),0_12px_24px_-16px_rgba(17,24,51,0.18)] ${className}`}>
      {children}
    </div>
  );
}
