"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Plus } from "lucide-react";
import { Container, Reveal, Title, ease } from "./ui";

type Item = { q: string; a: string };

function Question({ item }: { item: Item }) {
  const [open, setOpen] = useState(false);
  return (
    <li className="border-b border-ink/8">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-6 py-5 text-left"
      >
        <span className="text-[16px] font-semibold tracking-[-0.01em] text-ink sm:text-[16.5px]">{item.q}</span>
        <Plus
          className={`h-4 w-4 shrink-0 text-ink/40 transition-transform duration-300 ${open ? "rotate-45" : ""}`}
          strokeWidth={2.25}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease }}
            className="overflow-hidden"
          >
            <p className="max-w-[520px] pb-6 text-[15px] leading-[1.65] font-medium text-ink/65">{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

/* Questions in two columns under a split heading. */
export function FaqSection() {
  const t = useTranslations("faq");
  const items = t.raw("items") as Item[];
  const half = Math.ceil(items.length / 2);

  return (
    <section id="faq" className="relative bg-white py-24 lg:py-32">
      <Container>
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
          <Reveal>
            <Title lead={t("titleLead")} highlight={t("titleHighlight")} />
          </Reveal>
          <Reveal delay={0.05}>
            <p className="max-w-[460px] text-[17px] leading-[1.6] font-medium text-ink/65 lg:ml-auto">
              {t("intro")}{" "}
              <a href="#contact" className="font-semibold text-ink underline decoration-ink/20 underline-offset-4 hover:decoration-ink/60">
                {t("introLink")}
              </a>
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-14 grid gap-x-16 lg:mt-16 lg:grid-cols-2">
          <ul className="border-t border-ink/8">
            {items.slice(0, half).map((it) => (
              <Question key={it.q} item={it} />
            ))}
          </ul>
          <ul className="border-ink/8 lg:border-t">
            {items.slice(half).map((it) => (
              <Question key={it.q} item={it} />
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
