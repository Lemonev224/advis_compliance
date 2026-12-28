import { useTranslations } from "next-intl";
import { AuditArt, BuildArt, ConnectArt, SupportArt } from "./illustrations";
import { container, delay, heading, sectionPadding } from "./styles";

type Item = { title: string; text: string; example: string };
const art = [AuditArt, ConnectArt, BuildArt, SupportArt];

export function ServicesSection() {
  const t = useTranslations("services");
  const items = t.raw("items") as Item[];
  return (
    <section id="services" className="bg-mist">
      <div className={`${container} ${sectionPadding}`}>
        <h2 data-animate="rise" className={heading}>{t("title")}</h2>
        <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:mt-14 lg:gap-6">
          {items.map((it, i) => {
            const Art = art[i];
            return (
              <li key={it.title} data-animate="rise" style={delay(i % 2)} className="flex flex-col rounded-xl bg-white p-6 sm:p-9">
                <div className="mx-auto w-full max-w-[440px]">
                  <Art />
                </div>
                <h3 className="mt-8 text-balance text-[26px] font-medium leading-[1.12] tracking-[-0.015em] lg:text-[32px]">{it.title}</h3>
                <p className="mt-3 max-w-[520px] text-[18px] leading-[1.55] text-soft">{it.text}</p>
                <p className="mt-6 border-t border-line pt-5 text-[17px] leading-[1.5]">
                  <span className="block font-semibold text-blue">{t("exampleLabel")}</span>
                  {it.example}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
