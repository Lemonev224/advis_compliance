"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Check } from "lucide-react";
import { Container, Reveal } from "./ui";

/* One wide story card: the photo fills the left half, the story the right. */
export function AboutSection() {
  const t = useTranslations("about");
  const markers = t.raw("markers") as string[];

  return (
    <section id="company" className="relative bg-paper py-24 lg:py-32">
      <Container>
        <Reveal>
          <div className="grid overflow-hidden rounded-lg border border-ink/8 bg-white lg:grid-cols-2">
            <div className="photo-fade-side relative min-h-[280px] lg:min-h-[520px]">
              <Image
                src="/andorra2.jpeg"
                alt={t("imageAlt")}
                fill
                className="object-cover saturate-[0.55]"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
              <h2 className="text-balance text-[28px] sm:text-[34px] lg:text-[40px] leading-[1.1] font-semibold tracking-[-0.03em] text-ink">
                {t("headline")}
              </h2>
              <p className="mt-6 text-[16.5px] leading-[1.7] font-medium text-ink/65">{t("subtext")}</p>
              <ul className="mt-10 grid gap-3">
                {markers.map((m) => (
                  <li key={m} className="flex items-center gap-3 text-[15px] font-semibold text-ink/75">
                    <Check className="h-4 w-4 shrink-0 text-teal" strokeWidth={2.5} />
                    {m}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
