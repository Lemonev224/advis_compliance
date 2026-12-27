"use client";

import { useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { FileText } from "lucide-react";
import { container, heading, sectionPadding } from "./styles";

function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-[22px] border-line p-6 not-first:border-t sm:p-[30px] lg:not-first:border-l lg:not-first:border-t-0">
      <h3 className="text-[21px] font-medium tracking-[-0.01em]">{title}</h3>
      {children}
    </div>
  );
}

/* One made-up order. The visitor plays the person who clears the question. */
export function ExampleSection() {
  const t = useTranslations("example");
  const [confirmed, setConfirmed] = useState(false);

  const lines = [
    { label: t("customer"), value: "Grup Serra" },
    { label: t("quantity"), value: t("quantityValue") },
    { label: t("delivery"), value: t("deliveryValue") },
    { label: t("price"), value: t("priceValue"), query: !confirmed },
  ];

  return (
    <section id="example" className="bg-blue text-white">
      <div className={`${container} ${sectionPadding}`}>
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-5">
          <h2 className={`${heading} max-w-[760px]`}>{t("title")}</h2>
          <p className="max-w-[400px] text-[18px] leading-[1.55] text-[#dfe6fa]">{t("note")}</p>
        </div>

        <div className="mt-10 grid rounded-xl bg-white text-ink lg:mt-16 lg:grid-cols-3">
          <Panel title={t("emailTitle")}>
            <div className="rounded-lg bg-mist p-[18px]">
              <div className="flex justify-between gap-3 text-[15px]">
                <span className="font-semibold">Grup Serra</span>
                <span className="text-soft">09:42</span>
              </div>
              <p className="mt-2.5 text-[16px] leading-[1.5] text-soft">{t("emailText")}</p>
              <div className="mt-4 flex items-center gap-3 rounded-md bg-white p-3 text-[15px]">
                <FileText aria-hidden className="h-6 w-6 shrink-0 text-blue" strokeWidth={1.6} />
                PO-4821.pdf
              </div>
            </div>
          </Panel>

          <Panel title={t("checkTitle")}>
            <dl className="text-[16px]">
              {lines.map((l) => (
                <div key={l.label} className="flex justify-between gap-4 border-b border-line py-[13px] last:border-0">
                  <dt className="text-soft">{l.label}</dt>
                  <dd className={`transition-colors ${l.query ? "font-semibold text-[#8f5200]" : ""}`}>{l.value}</dd>
                </div>
              ))}
            </dl>
            <div className="rounded-lg bg-mist p-[18px]">
              <p className="text-[16px] leading-[1.5]">{confirmed ? t("confirmed") : t("question")}</p>
              <button
                type="button"
                onClick={() => setConfirmed((c) => !c)}
                className="mt-3.5 min-h-[46px] rounded-md bg-blue px-5 text-[16px] font-semibold text-white transition-colors hover:bg-ink"
              >
                {confirmed ? t("undo") : t("confirm")}
              </button>
            </div>
          </Panel>

          <Panel title={t("erpTitle")}>
            <div
              aria-live="polite"
              className={`flex min-h-[148px] flex-col justify-between gap-6 rounded-lg p-[22px] transition-colors duration-500 ${
                confirmed ? "bg-cyan text-ink" : "bg-mist"
              }`}
            >
              <span className="text-[34px] font-medium leading-none tracking-[-0.018em]">{t("order")}</span>
              <span className="text-[17px] font-medium">{confirmed ? t("created") : t("waiting")}</span>
            </div>
            <p className="text-[16px] leading-[1.5] text-soft">{t("rule")}</p>
          </Panel>
        </div>
      </div>
    </section>
  );
}
