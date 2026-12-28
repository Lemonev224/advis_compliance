"use client";

import { useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Check, FileText } from "lucide-react";
import { container, delay, heading, sectionPadding } from "./styles";

function Panel({ title, step, children }: { title: string; step: number; children: ReactNode }) {
  return (
    <div className="border-line not-first:border-t lg:not-first:border-l lg:not-first:border-t-0">
      <div className="step flex flex-col gap-[22px] p-6 sm:p-[30px]" style={delay(step)}>
        <h3 className="text-[21px] font-medium tracking-[-0.01em]">{title}</h3>
        {children}
      </div>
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
    <section id="example">
      <div className={`${container} ${sectionPadding}`}>
        <div data-animate="rise" className="flex flex-wrap items-end justify-between gap-x-16 gap-y-5">
          <h2 className={`${heading} max-w-[760px]`}>{t("title")}</h2>
          <p className="max-w-[400px] text-[18px] leading-[1.55] text-soft">{t("note")}</p>
        </div>

        <div data-animate="steps" className="mt-10 grid rounded-xl border border-line lg:mt-16 lg:grid-cols-3">
          <Panel title={t("emailTitle")} step={0}>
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

          <Panel title={t("checkTitle")} step={4}>
            <dl className="text-[16px]">
              {lines.map((l, i) => (
                <div key={l.label} className="step flex justify-between gap-4 border-b border-line py-[13px] last:border-0" style={delay(5 + i * 1.5)}>
                  <dt className="text-soft">{l.label}</dt>
                  <dd className={`transition-colors ${l.query ? "font-semibold text-[#8f5200]" : ""}`}>{l.value}</dd>
                </div>
              ))}
            </dl>
            <div className="step rounded-lg bg-mist p-[18px]" style={delay(12)}>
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

          <Panel title={t("systemTitle")} step={14}>
            <div
              aria-live="polite"
              className={`flex min-h-[148px] flex-col justify-between gap-6 rounded-lg p-[22px] transition-colors duration-500 ${
                confirmed ? "bg-cyan text-ink" : "bg-mist"
              }`}
            >
              <span className="flex items-start justify-between gap-3 text-[34px] font-medium leading-none tracking-[-0.018em]">
                {t("order")}
                {confirmed && (
                  <span aria-hidden className="pop-now flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-cyan">
                    <Check className="h-5 w-5" strokeWidth={3} />
                  </span>
                )}
              </span>
              <span className="text-[17px] font-medium">{confirmed ? t("created") : t("waiting")}</span>
            </div>
            <p className="text-[16px] leading-[1.5] text-soft">{t("rule")}</p>
          </Panel>
        </div>
      </div>
    </section>
  );
}
