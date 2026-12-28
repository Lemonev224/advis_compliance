"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { createAssembly, type PanelNames } from "./assembly";

export function HeroArt() {
  const t = useTranslations("hero");
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvas.current) return;
    const made = createAssembly(canvas.current, t.raw("panels") as PanelNames);
    return () => made.destroy();
  }, [t]);

  return (
    <div className="relative h-[330px] sm:h-[480px] lg:h-auto">
      <canvas ref={canvas} aria-hidden className="absolute inset-0 h-full w-full" />
    </div>
  );
}
