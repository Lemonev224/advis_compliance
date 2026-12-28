import { useTranslations } from "next-intl";
import { container, delay, heading, sectionPadding } from "./styles";

type Item = { title: string; text: string };
const rules = ["bg-blue", "bg-teal", "bg-cyan", "bg-ink"];

export function GoalsSection() {
  const t = useTranslations("goals");
  const items = t.raw("items") as Item[];
  return (
    <section className={`${container} ${sectionPadding}`}>
      <h2 data-animate="rise" className={heading}>{t("title")}</h2>
      <div className="mt-10 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:mt-14 xl:grid-cols-4">
        {items.map((it, i) => (
          <div key={it.title} data-animate="rise" style={delay(i)}>
            <span aria-hidden className={`grow-x block h-[5px] ${rules[i]}`} />
            <h3 className="mt-[26px] text-balance text-[28px] font-medium leading-[1.12] tracking-[-0.015em]">{it.title}</h3>
            <p className="mt-4 text-[18px] leading-[1.55] text-soft">{it.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
