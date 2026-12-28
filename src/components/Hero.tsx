import { useTranslations } from "next-intl";
import { HeroArt } from "./HeroArt";
import { container, delay } from "./styles";

export function Hero() {
  const t = useTranslations("hero");
  return (
    <section id="top" className="overflow-hidden bg-blue text-white">
      <div className={`${container} grid gap-x-12 gap-y-8 pb-10 pt-10 lg:min-h-[min(calc(100svh-72px),860px)] lg:grid-cols-[1fr_1.15fr] lg:py-8`}>
        <div className="flex flex-col items-start justify-center gap-7">
          <h1 className="enter text-balance text-[clamp(40px,5.2vw,80px)] font-medium leading-none tracking-[-0.022em]">{t("title")}</h1>
          <p style={delay(1)} className="enter max-w-[560px] text-pretty text-[19px] leading-[1.45] text-[#e3e9fa] lg:text-[21px]">{t("text")}</p>
          <a
            href="#contact"
            style={delay(2)}
            className="enter inline-flex min-h-[58px] items-center rounded-md bg-white px-[30px] text-[18px] font-semibold text-ink transition-colors hover:bg-[#dff6f7]"
          >
            {t("cta")}
          </a>
        </div>
        <HeroArt />
      </div>
    </section>
  );
}
