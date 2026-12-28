"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ChevronDown } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { contactEmail } from "@/content/contact";
import { track } from "@/lib/analytics";
import { container } from "./styles";

const field =
  "w-full min-h-[52px] rounded-md border border-[#8793ab] bg-white px-4 py-3 text-[17px] text-ink placeholder:text-[#6b7690] outline-none transition-colors focus:border-blue focus:ring-2 focus:ring-blue/25";
const label = "mb-2 block text-[15px] font-medium text-ink";

const emptyForm = {
  name: "",
  email: "",
  company: "",
  phone: "",
  problem: "",
  message: "",
};

export function ContactSection() {
  const t = useTranslations("contact");
  const language = useLocale();
  const problems = t.raw("form.problemOptions") as string[];

  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const set = (k: keyof typeof form) => (v: string) => setForm((f) => ({ ...f, [k]: v }));

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");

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
          main_problem: form.problem,
          message: form.message,
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      setStatus("success");
      track("audit_requested", { language });
      setForm(emptyForm);
    } catch (err) {
      // The service's own message is in English and technical, so it only goes to the console
      console.error("Contact form:", err);
      setStatus("error");
      track("audit_request_failed", { language });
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
      <h2 data-animate="rise" className="max-w-[1000px] text-balance text-[clamp(38px,5.6vw,80px)] font-medium leading-none tracking-[-0.022em]">
        {t("title")}
      </h2>
      <div className="mt-10 grid gap-10 lg:mt-16 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div className="text-[20px] leading-[1.5] text-soft">
          <p className="max-w-[420px]">{t("text")}</p>
          <a href={`mailto:${contactEmail}`} className="mt-5 inline-block font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:decoration-blue">
            {contactEmail}
          </a>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid gap-5 sm:grid-cols-2">
            {text("name", "text", "name", true)}
            {text("email", "email", "email", true)}
            {text("company", "text", "organization")}
            {text("phone", "tel", "tel")}
            <div className="sm:col-span-2">
              <label className={label} htmlFor="problem">{t("form.problem")}</label>
              <div className="relative">
                <select
                  id="problem"
                  value={form.problem}
                  onChange={(e) => set("problem")(e.target.value)}
                  className={`${field} appearance-none pr-11 ${form.problem ? "" : "text-[#6b7690]"}`}
                >
                  <option value="">{t("form.select")}</option>
                  {problems.map((o) => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </select>
                <ChevronDown aria-hidden className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-soft" />
              </div>
            </div>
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
          <p className="mt-5 text-[15px] leading-[1.5] text-soft">
            {t.rich("form.privacyNote", {
              link: (chunks) => <Link href="/privacy" className="underline underline-offset-4 hover:text-blue">{chunks}</Link>,
            })}
          </p>
          <div aria-live="polite" className="text-[17px] font-medium">
            {status === "success" && <p className="mt-5 text-[#13714b]">{t("form.success")}</p>}
            {status === "error" && <p className="mt-5 text-[#b3261e]">{t("form.genericError", { email: contactEmail })}</p>}
          </div>
        </form>
      </div>
    </section>
  );
}
