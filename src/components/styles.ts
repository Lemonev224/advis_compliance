import type { CSSProperties } from "react";

/* Shared class names, so every section sits on the same grid and scale. */
export const container = "mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-[72px]";
export const sectionPadding = "py-[72px] lg:py-[120px]";
export const heading =
  "text-balance text-[clamp(34px,3.9vw,56px)] font-medium leading-[1.05] tracking-[-0.018em]";

/* Holds an animation back by n beats, so neighbours follow one another */
export const delay = (n: number) => ({ "--beat": n }) as CSSProperties;
