import { useTranslations } from "next-intl";
import { container, heading, sectionPadding } from "./styles";

type Item = { title: string; text: string };
const rules = ["border-blue", "border-teal", "border-cyan"];

export function GoalsSection() {
  const t = useTranslations("goals");
  const items = t.raw("items") as Item[];
  return (
    <section className={`${container} ${sectionPadding}`}>
      <h2 className={heading}>{t("title")}</h2>
      <div className="mt-10 grid gap-x-14 gap-y-12 lg:mt-14 lg:grid-cols-3">
        {items.map((it, i) => (
          <div key={it.title} className={`border-t-[5px] pt-[26px] ${rules[i]}`}>
            <h3 className="text-balance text-[28px] font-medium leading-[1.12] tracking-[-0.015em] lg:text-[30px]">{it.title}</h3>
            <p className="mt-4 text-[18px] leading-[1.55] text-soft">{it.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
