import { useTranslations } from "next-intl";
import { AssembleArt, ImproveArt, PlanArt, TalkArt } from "./illustrations";
import { container, heading, sectionPadding } from "./styles";

type Step = { time: string; title: string; text: string };
const art = [TalkArt, PlanArt, AssembleArt, ImproveArt];

export function ProcessSection() {
  const t = useTranslations("process");
  const steps = t.raw("items") as Step[];
  return (
    <section id="process" className="bg-mist">
      <div className={`${container} ${sectionPadding}`}>
        <h2 className={heading}>{t("title")}</h2>
        <p className="mt-4 text-[20px] leading-[1.5] text-soft">{t("text")}</p>
        <ol className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:mt-14 xl:grid-cols-4">
          {steps.map((s, i) => {
            const Art = art[i];
            return (
              <li key={s.title}>
                <div className="max-w-[420px]">
                  <Art />
                </div>
                <h3 className="mt-6 border-t-[3px] border-blue pt-5 text-[26px] font-medium leading-[1.15] tracking-[-0.015em]">
                  {i + 1}. {s.title}
                </h3>
                <p className="mt-1 text-[20px] font-semibold text-blue">{s.time}</p>
                <p className="mt-3 text-[17px] leading-[1.55] text-soft">{s.text}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
