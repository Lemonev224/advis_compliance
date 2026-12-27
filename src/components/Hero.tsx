import { useTranslations } from "next-intl";
import { HeroStrands } from "./HeroStrands";
import { container } from "./styles";

export function Hero() {
  const t = useTranslations("hero");
  return (
    <section id="top" className="overflow-hidden bg-blue pb-12 pt-14 text-white lg:pb-[72px] lg:pt-[88px]">
      <h1 className="text-[clamp(40px,7.2vw,104px)] font-medium leading-[0.98] tracking-[-0.022em]">
        <span className={`${container} block`}>{t("lineOne")}</span>
        <HeroStrands className="my-3 h-[clamp(170px,21vw,300px)] lg:my-6" />
        <span className={`${container} block text-right`}>{t("lineTwo")}</span>
      </h1>
      <div className={`${container} mt-10 flex flex-wrap items-end justify-between gap-x-16 gap-y-7 lg:mt-[72px]`}>
        <p className="max-w-[640px] text-pretty text-[19px] leading-[1.45] lg:text-[23px]">{t("text")}</p>
        <a
          href="#contact"
          className="inline-flex min-h-[58px] items-center rounded-md bg-white px-[30px] text-[18px] font-semibold text-ink transition-colors hover:bg-[#dff6f7]"
        >
          {t("cta")}
        </a>
      </div>
    </section>
  );
}
