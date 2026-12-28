import { useTranslations } from "next-intl";
import { container, delay, heading, sectionPadding } from "./styles";

type Step = { time: string; title: string; text: string };

/* A timeline: down the left on small screens, across the page on large ones */
export function ProcessSection() {
  const t = useTranslations("process");
  const steps = t.raw("items") as Step[];
  return (
    <section id="process" className="bg-mist">
      <div className={`${container} ${sectionPadding}`}>
        <h2 data-animate="rise" className={heading}>{t("title")}</h2>
        <p data-animate="rise" className="mt-4 text-[20px] leading-[1.5] text-soft">{t("text")}</p>
        <ol className="mt-12 lg:mt-16 lg:grid lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} data-animate="line" style={delay(i * 3)} className="relative pb-12 pl-[72px] last:pb-0 lg:pb-0 lg:pl-0 lg:pr-8 lg:pt-[76px]">
              {i < steps.length - 1 && (
                <span aria-hidden className="draw absolute bottom-0 left-[22px] top-0 w-[3px] bg-blue lg:bottom-auto lg:left-0 lg:right-0 lg:top-[22px] lg:h-[3px] lg:w-auto" />
              )}
              <span aria-hidden className="pop absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-full bg-blue text-[20px] font-semibold text-white">
                {i + 1}
              </span>
              <h3 className="rise-in pt-2 text-[28px] font-medium leading-[1.15] tracking-[-0.015em] lg:pt-0 lg:text-[clamp(26px,2.3vw,34px)]">{s.title}</h3>
              <p className="rise-in mt-2 text-[20px] font-semibold text-blue">{s.time}</p>
              <p className="rise-in mt-3 max-w-[440px] text-[17px] leading-[1.55] text-soft">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
