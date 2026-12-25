"use client";

import { useTranslations } from "next-intl";
import { Container, Reveal, SectionHead } from "./ui";

/* Every industry Advisorly serves, as an editorial grid.
   To add an industry: add an entry to "industries.items" in all three
   messages files (and remove it from "industries.soon"). */

type Point = { title: string; text: string };
type Industry = { id: string; name: string; title: string; text: string; points: Point[] };

export function IndustriesSection() {
  const t = useTranslations("industries");
  const tl = useTranslations("labels");
  const items = t.raw("items") as Industry[];
  const soon = t.raw("soon") as string[];

  return (
    <section id="industries" className="relative bg-white py-24 lg:py-32">
      <Container>
        <SectionHead
          index="04"
          label={tl("industries")}
          lead={t("titleLead")}
          highlight={t("titleHighlight")}
          subtext={t("subtext")}
        />

        <div className="mt-14 lg:mt-20 grid border-t border-ink/10 lg:grid-cols-2">
          {items.map((it, i) => (
            <Reveal
              key={it.id}
              delay={(i % 2) * 0.08}
              className={`border-b border-ink/10 py-12 lg:py-16 ${i % 2 === 0 ? "lg:pr-14" : "lg:border-l lg:pl-14"}`}
            >
              <article>
                <div className="flex items-center gap-3 text-[13.5px] font-semibold">
                  <span className="tabular-nums text-ink/30">0{i + 1}</span>
                  <span className="text-teal">{it.name}</span>
                </div>
                <h3 className="mt-6 text-[24px] sm:text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-ink">
                  {it.title}
                </h3>
                <p className="mt-4 max-w-[480px] text-[16.5px] leading-[1.6] font-medium text-ink/55">{it.text}</p>

                <ul className="mt-9 divide-y divide-ink/8 border-y border-ink/8">
                  {it.points.map((p) => (
                    <li key={p.title} className="grid gap-1 py-4 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] sm:gap-6">
                      <span className="text-[15px] font-semibold text-ink">{p.title}</span>
                      <span className="text-[14.5px] leading-[1.55] font-medium text-ink/50">{p.text}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        {soon.length > 0 && (
          <Reveal className="mt-10 flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <span className="text-[13.5px] font-semibold text-ink/40">{t("soonLabel")}</span>
            <span className="text-[17px] font-semibold text-ink/70">{soon.join(" · ")}</span>
          </Reveal>
        )}
      </Container>
    </section>
  );
}
