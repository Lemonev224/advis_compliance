"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { RotateCcw } from "lucide-react";
import { createAssembly, type PanelNames } from "./assembly";

export function HeroArt() {
  const t = useTranslations("hero");
  const canvas = useRef<HTMLCanvasElement>(null);
  const assembly = useRef<ReturnType<typeof createAssembly> | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!canvas.current) return;
    const made = createAssembly(canvas.current, t.raw("panels") as PanelNames, () => setDone(true));
    assembly.current = made;
    return () => made.destroy();
  }, [t]);

  return (
    <div className="relative h-[374px] sm:h-[524px] lg:h-auto">
      <canvas ref={canvas} aria-hidden className="absolute inset-x-0 top-0 h-[calc(100%-44px)] w-full lg:h-full" />
      <button
        type="button"
        aria-label={t("replay")}
        title={t("replay")}
        onClick={() => {
          setDone(false);
          assembly.current?.play();
        }}
        className={`absolute bottom-0 right-0 flex h-11 w-11 items-center justify-center rounded-full text-white transition-opacity duration-300 hover:bg-white/15 lg:bottom-4 ${
          done ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <RotateCcw aria-hidden className="h-5 w-5" />
      </button>
    </div>
  );
}
