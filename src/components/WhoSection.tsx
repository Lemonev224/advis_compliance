import { useTranslations } from "next-intl";
import { Check } from "lucide-react";
import { container, delay, heading, sectionPadding } from "./styles";

export function WhoSection() {
  const t = useTranslations("who");
  const items = t.raw("items") as string[];
  return (
    <section id="who" className="bg-ink text-white">
      <div className={`${container} ${sectionPadding} grid gap-x-20 gap-y-14 lg:grid-cols-2`}>
        <div data-animate="rise">
          <h2 className={heading}>{t("title")}</h2>
          <p className="mt-6 max-w-[540px] text-[20px] leading-[1.5] text-[#d3daea]">{t("text")}</p>
        </div>
        <div>
          <h3 data-animate="rise" className="text-[21px] font-medium tracking-[-0.01em]">{t("listTitle")}</h3>
          <ul className="mt-4">
            {items.map((it, i) => (
              <li key={it} data-animate="rise" style={delay(i)} className="flex items-start gap-4 border-b border-white/20 py-5 text-[20px] leading-[1.4]">
                <span aria-hidden className="pop mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan text-ink">
                  <Check className="h-4 w-4" strokeWidth={3} />
                </span>
                {it}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
