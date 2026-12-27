import { useTranslations } from "next-intl";
import { container, heading, sectionPadding } from "./styles";

type Item = { title: string; text: string };

export function ServicesSection() {
  const t = useTranslations("services");
  const items = t.raw("items") as Item[];
  return (
    <section id="services" className="bg-mist">
      <div className={`${container} ${sectionPadding}`}>
        <h2 className={`${heading} max-w-[900px]`}>{t("title")}</h2>
        <ul className="mt-10 border-t border-line lg:mt-[60px]">
          {items.map((it) => (
            <li key={it.title} className="grid gap-x-12 gap-y-3 border-b border-line py-[34px] lg:grid-cols-2">
              <h3 className="text-balance text-[clamp(27px,2.8vw,40px)] font-medium leading-[1.1] tracking-[-0.018em]">{it.title}</h3>
              <p className="max-w-[600px] text-[18px] leading-[1.55] text-soft">{it.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
