"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ChevronDown } from "lucide-react";
import { container } from "./styles";

const field =
  "w-full min-h-[52px] rounded-md border border-[#8793ab] bg-white px-4 py-3 text-[17px] text-ink placeholder:text-[#6b7690] outline-none transition-colors focus:border-blue focus:ring-2 focus:ring-blue/25";
const label = "mb-2 block text-[15px] font-medium text-ink";

const emptyForm = {
  name: "",
  email: "",
  company: "",
  phone: "",
  size: "",
  problem: "",
  location: "",
  message: "",
};

type SelectKey = "size" | "problem" | "location";

export function ContactSection() {
  const t = useTranslations("contact");
  const selects: [SelectKey, string, string[]][] = [
    ["size", t("form.size"), t.raw("form.sizeOptions") as string[]],
    ["problem", t("form.problem"), t.raw("form.problemOptions") as string[]],
    ["location", t("form.location"), t.raw("form.locationOptions") as string[]],
  ];

  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const set = (k: keyof typeof form) => (v: string) => setForm((f) => ({ ...f, [k]: v }));

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY,
          subject: `Free audit request from ${form.company || form.name || "website"}`,
          name: form.name,
          email: form.email,
          company: form.company,
          phone: form.phone,
          company_size: form.size,
          main_problem: form.problem,
          location: form.location,
          message: form.message,
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message || t("form.genericError"));
      setStatus("success");
      setForm(emptyForm);
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : t("form.genericError"));
    }
  }

  const text = (key: "name" | "email" | "company" | "phone", type: string, autoComplete: string, required = false) => (
    <div>
      <label className={label} htmlFor={key}>{t(`form.${key}`)}</label>
      <input
        id={key}
        type={type}
        required={required}
        autoComplete={autoComplete}
        value={form[key]}
        onChange={(e) => set(key)(e.target.value)}
        className={field}
        placeholder={t(`form.${key}Placeholder`)}
      />
    </div>
  );

  return (
    <section id="contact" className={`${container} py-20 lg:py-[140px]`}>
      <h2 className="max-w-[1180px] text-balance text-[clamp(42px,7.2vw,104px)] font-medium leading-[0.98] tracking-[-0.022em]">
        {t("title")}
      </h2>
      <div className="mt-10 grid gap-10 lg:mt-16 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div className="text-[20px] leading-[1.5] text-soft">
          <p className="max-w-[420px]">{t("text")}</p>
          <a href="mailto:contact@advisorly.uk" className="mt-5 inline-block font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:decoration-blue">
            contact@advisorly.uk
          </a>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid gap-5 sm:grid-cols-2">
            {text("name", "text", "name", true)}
            {text("email", "email", "email", true)}
            {text("company", "text", "organization")}
            {text("phone", "tel", "tel")}
            {selects.map(([key, name, options], i) => (
              <div key={key} className={i === selects.length - 1 ? "sm:col-span-2" : ""}>
                <label className={label} htmlFor={key}>{name}</label>
                <div className="relative">
                  <select
                    id={key}
                    required
                    value={form[key]}
                    onChange={(e) => set(key)(e.target.value)}
                    className={`${field} appearance-none pr-11 ${form[key] ? "" : "text-[#6b7690]"}`}
                  >
                    <option value="" disabled>{t("form.select")}</option>
                    {options.map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                  <ChevronDown aria-hidden className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-soft" />
                </div>
              </div>
            ))}
            <div className="sm:col-span-2">
              <label className={label} htmlFor="message">{t("form.message")}</label>
              <textarea id="message" rows={4} value={form.message} onChange={(e) => set("message")(e.target.value)} className={field} placeholder={t("form.messagePlaceholder")} />
            </div>
          </div>
          <button
            type="submit"
            disabled={status === "loading"}
            className="mt-7 min-h-[62px] w-full rounded-md bg-blue px-[34px] text-[19px] font-semibold text-white transition-colors hover:bg-ink disabled:opacity-60 sm:w-auto"
          >
            {status === "loading" ? t("form.submitting") : t("form.submit")}
          </button>
          <div aria-live="polite" className="text-[17px] font-medium">
            {status === "success" && <p className="mt-5 text-[#13714b]">{t("form.success")}</p>}
            {status === "error" && <p className="mt-5 text-[#b3261e]">{errorMsg}</p>}
          </div>
        </form>
      </div>
    </section>
  );
}
