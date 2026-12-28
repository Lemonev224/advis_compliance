import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { container } from "@/components/styles";

export default function NotFound() {
  const t = useTranslations("notFound");
  return (
    <>
      <Navigation />
      <main className={`${container} flex grow flex-col items-start justify-center py-28 lg:py-40`}>
        <h1 className="max-w-[900px] text-balance text-[clamp(42px,6vw,80px)] font-medium leading-none tracking-[-0.022em]">{t("title")}</h1>
        <p className="mt-6 max-w-[540px] text-[20px] leading-[1.5] text-soft">{t("text")}</p>
        <Link href="/" className="mt-9 inline-flex min-h-[58px] items-center rounded-md bg-blue px-[30px] text-[18px] font-semibold text-white transition-colors hover:bg-ink">
          {t("home")}
        </Link>
      </main>
      <Footer />
    </>
  );
}
