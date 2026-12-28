import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { company } from "@/content/company";
import { contactEmail } from "@/content/contact";
import { container } from "./styles";

export function Footer() {
  const t = useTranslations("footer");
  const link = "py-3 transition-colors hover:text-blue";
  return (
    <footer className="flex min-h-[260px] items-center border-t border-line">
      <div className={`${container} flex flex-wrap items-center justify-between gap-x-12 gap-y-7 py-12`}>
        <Image src="/advisorly-dark.png" alt="Advisorly" width={151} height={56} />
        <div className="flex flex-wrap gap-x-8 text-[16px]">
          <a href={`mailto:${contactEmail}`} className={link}>{contactEmail}</a>
          <Link href="/terms" className={link}>{t("terms")}</Link>
          <Link href="/privacy" className={link}>{t("privacy")}</Link>
        </div>
        <p className="text-[16px] leading-[1.6] text-soft">
          {t("location")}
          <br />© {new Date().getFullYear()} {company.legalName}. {t("rights")}
        </p>
      </div>
    </footer>
  );
}
