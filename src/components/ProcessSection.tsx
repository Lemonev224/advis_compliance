import { useTranslations } from "next-intl";
import { container, heading, sectionPadding } from "./styles";

type Step = { time: string; title: string; text: string };

export function ProcessSection() {
  const t = useTranslations("process");
  const steps = t.raw("items") as Step[];
  return (
    <section id="process" className="bg-mist">
      <div className={`${container} ${sectionPadding}`}>
      <h2 className={`${heading} max-w-[1000px]`}>{t("title")}</h2>
      <ol className="mt-10 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:mt-16 xl:grid-cols-4">
        {steps.map((s) => (
          <li key={s.title}>
            <div className="whitespace-nowrap text-[clamp(38px,3.3vw,48px)] font-medium leading-none tracking-[-0.01em] text-blue">{s.time}</div>
            <h3 className="mt-[22px] text-[21px] font-semibold tracking-[-0.01em]">{s.title}</h3>
            <p className="mt-2 text-[17px] leading-[1.55] text-soft">{s.text}</p>
          </li>
        ))}
      </ol>
      </div>
    </section>
  );
}
