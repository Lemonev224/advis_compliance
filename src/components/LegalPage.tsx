import { Fragment, type ReactNode } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ChevronDown } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { company, legalUpdated } from "@/content/company";
import { legal, type LegalName } from "@/content/legal";
import { Navigation } from "./Navigation";
import { Footer } from "./Footer";
import { container } from "./styles";

const linkStyle = "text-blue underline decoration-blue/30 underline-offset-4 hover:decoration-blue";

/* Turns **bold** and [link](address) into elements */
function rich(text: string): ReactNode {
  return text.split(/(\*\*.+?\*\*|\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    if (part.startsWith("**")) return <strong key={i} className="font-semibold text-ink">{rich(part.slice(2, -2))}</strong>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!link) return <Fragment key={i}>{part}</Fragment>;
    return link[2].startsWith("/") ? (
      <Link key={i} href={link[2]} className={linkStyle}>{link[1]}</Link>
    ) : (
      <a key={i} href={link[2]} className={linkStyle}>{link[1]}</a>
    );
  });
}

function Rows({ rows }: { rows: { term: ReactNode; text: ReactNode }[] }) {
  return (
    <dl className="border-t border-line">
      {rows.map((r, i) => (
        <div key={i} className="grid gap-x-8 gap-y-1 border-b border-line py-4 sm:grid-cols-[230px_1fr]">
          <dt className="font-semibold leading-[1.45] text-ink">{r.term}</dt>
          <dd>{r.text}</dd>
        </div>
      ))}
    </dl>
  );
}

/* A list whose items all start with **a label** is shown as a two-column table */
function List({ items }: { items: string[] }) {
  const parts = items.map((it) => it.match(/^\*\*(.+?)[.:]?\*\*[,:]?\s*(.+)$/));
  if (parts.every((p) => p !== null)) {
    return <Rows rows={parts.map((p) => ({ term: rich(p[1]), text: rich(p[2][0].toUpperCase() + p[2].slice(1)) }))} />;
  }
  return (
    <ul className="list-disc space-y-2 pl-6 marker:text-blue">
      {items.map((it) => <li key={it}>{rich(it)}</li>)}
    </ul>
  );
}

function CompanyDetails() {
  const t = useTranslations("legal");
  const missing = <mark className="rounded bg-[#ffe08a] px-2 py-0.5 text-ink">{t("missing")}</mark>;
  const rows = [
    { term: t("legalName"), text: company.legalName || missing },
    ...(company.address ? [{ term: t("address"), text: company.address }] : []),
    {
      term: t("companyRegister"),
      text: company.companyRegister
        ? t("registerEntry", { number: company.companyRegister, book: company.registerBook, folio: company.registerFolio })
        : missing,
    },
    ...(company.tradeRegister ? [{ term: t("tradeRegister"), text: company.tradeRegister }] : []),
    { term: t("taxId"), text: company.taxId || missing },
  ];
  return <Rows rows={rows} />;
}

export function LegalPage({ name }: { name: LegalName }) {
  const t = useTranslations("legal");
  const locale = useLocale();
  const doc = legal[locale][name];
  const date = new Intl.DateTimeFormat(locale === "en" ? "en-GB" : locale, { dateStyle: "long", timeZone: "UTC" }).format(new Date(legalUpdated));
  const contents = (
    <ol className="space-y-1 text-[15px] leading-[1.4]">
      {doc.sections.map((s, n) => (
        <li key={s.title}>
          <a href={`#section-${n + 1}`} className="flex gap-3 py-1.5 text-soft transition-colors hover:text-blue">
            <span className="w-5 shrink-0 tabular-nums">{n + 1}</span>
            {s.title}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <Navigation />
      <main className={`${container} pb-24 pt-16 lg:pt-24`}>
        <header className="max-w-[820px]">
          <h1 className="text-balance text-[clamp(36px,4.6vw,60px)] font-medium leading-[1.04] tracking-[-0.02em]">{doc.title}</h1>
          <p className="mt-5 text-[16px] text-soft">{t("updated", { date })}</p>
          <p className="mt-6 text-[19px] leading-[1.55]">{rich(doc.intro)}</p>
        </header>

        <div className="mt-12 grid gap-x-20 lg:mt-16 lg:grid-cols-[270px_minmax(0,760px)]">
          <nav aria-label={t("contents")}>
            <details className="group mb-10 rounded-lg border border-line px-5 lg:hidden">
              <summary className="flex min-h-[54px] cursor-pointer list-none items-center justify-between font-semibold [&::-webkit-details-marker]:hidden">
                {t("contents")}
                <ChevronDown aria-hidden className="h-5 w-5 transition-transform group-open:rotate-180" />
              </summary>
              <div className="pb-4">{contents}</div>
            </details>
            <div className="sticky top-28 hidden max-h-[calc(100vh-8rem)] overflow-y-auto lg:block">
              <p className="mb-3 font-semibold">{t("contents")}</p>
              {contents}
            </div>
          </nav>

          <div>
            <section className="rounded-xl bg-mist p-6 sm:p-8">
              <h2 className="text-[22px] font-medium tracking-[-0.01em]">{t("summary")}</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-[17px] leading-[1.55] marker:text-blue">
                {doc.summary.map((it) => <li key={it}>{rich(it)}</li>)}
              </ul>
            </section>
            {doc.sections.map((s, n) => (
              <section key={s.title} id={`section-${n + 1}`} className="mt-14 scroll-mt-28 space-y-4 text-[17px] leading-[1.65] text-soft">
                <h2 className="text-[27px] font-medium leading-[1.2] tracking-[-0.015em] text-ink">{n + 1}. {s.title}</h2>
                {s.body.map((b, i) =>
                  b === "company" ? <CompanyDetails key={i} /> : Array.isArray(b) ? <List key={i} items={b} /> : <p key={i}>{rich(b)}</p>,
                )}
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
