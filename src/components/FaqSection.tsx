import { useTranslations } from "next-intl";
import { Plus } from "lucide-react";
import { container, heading, sectionPadding } from "./styles";

type Item = { title: string; text: string };

export function FaqSection() {
  const t = useTranslations("faq");
  const items = t.raw("items") as Item[];
  return (
    <section id="faq" className="bg-mist">
      <div className={`${container} ${sectionPadding} grid gap-x-20 gap-y-10 lg:grid-cols-[1fr_1.6fr]`}>
        <h2 data-animate="rise" className={heading}>{t("title")}</h2>
        <div data-animate="rise" className="border-t border-line">
          {items.map((it) => (
            <details key={it.title} className="faq border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-[21px] font-medium leading-[1.3] tracking-[-0.01em] transition-colors hover:text-blue [&::-webkit-details-marker]:hidden">
                {it.title}
                <Plus aria-hidden className="faq-icon h-6 w-6 shrink-0 text-blue" />
              </summary>
              <p className="max-w-[640px] pb-7 text-[18px] leading-[1.55] text-soft">{it.text}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
