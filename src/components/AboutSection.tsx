import Image from "next/image";
import { useTranslations } from "next-intl";
import { heading } from "./styles";

export function AboutSection() {
  const t = useTranslations("about");
  return (
    <section id="about" className="grid bg-blue text-white lg:grid-cols-2">
      {/* The photo is greyed and laid over brand blue, so it reads as one colour */}
      <div data-animate="photo" className="relative isolate overflow-hidden min-h-[300px] bg-blue lg:min-h-[580px]">
        <Image
          src="/andorra2.jpeg"
          alt={t("imageAlt")}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover opacity-80 mix-blend-screen contrast-110 grayscale"
        />
      </div>
      <div data-animate="rise" className="flex flex-col justify-center gap-[26px] px-5 py-14 sm:px-10 lg:px-[72px] lg:py-[88px]">
        <h2 className={heading}>{t("title")}</h2>
        <p className="max-w-[540px] text-[20px] leading-[1.5] text-[#e3e9fa]">{t("text")}</p>
      </div>
    </section>
  );
}
