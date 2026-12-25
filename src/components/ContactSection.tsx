"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { ArrowUpRight, Check, ChevronDown } from "lucide-react";
import { Container, Reveal } from "./ui";

const field =
  "w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3.5 text-[15px] font-medium text-white placeholder:text-white/30 outline-none transition-colors focus:border-white/50 focus:bg-white/[0.07]";
const label = "mb-2 block text-[13px] font-semibold text-white/65";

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
  const points = t.raw("points") as string[];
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

  return (
    <section id="contact" className="relative bg-white px-3 pb-3 pt-8 sm:px-5 sm:pb-5 lg:pt-12">
      <div className="relative isolate overflow-hidden rounded-[28px] bg-navy py-20 lg:py-28">
        {/* Glow and fine rays, like light spilling from the centre */}
        <div
          aria-hidden
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse 60% 45% at 50% 0%, rgba(38,206,209,0.16), transparent 70%), radial-gradient(ellipse 50% 40% at 50% 100%, rgba(50,79,171,0.35), transparent 70%)",
          }}
        />
        <svg aria-hidden viewBox="0 0 1200 600" preserveAspectRatio="none" className="absolute inset-0 -z-10 h-full w-full opacity-60">
          {Array.from({ length: 36 }, (_, i) => {
            const a = (Math.PI * (i + 0.5)) / 36;
            return (
              <line
                key={i}
                x1="600"
                y1="640"
                x2={Math.round(600 - Math.cos(a) * 900)}
                y2={Math.round(640 - Math.sin(a) * 900)}
                stroke="white"
                strokeOpacity={0.035}
              />
            );
          })}
        </svg>

      <Container>
        <div className="mx-auto max-w-[720px] text-center">
          <Reveal>
            <h2 className="text-balance text-[32px] sm:text-[42px] lg:text-[52px] leading-[1.06] font-semibold tracking-[-0.035em] text-white">
              {t("headline")}
            </h2>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="mx-auto mt-6 max-w-[520px] text-[17px] leading-[1.65] font-medium text-white/65">{t("subtext")}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2">
              {points.map((p) => (
                <li key={p} className="flex items-center gap-2 text-[14px] font-semibold text-white/70">
                  <Check className="h-4 w-4 text-cyan" strokeWidth={2.5} />
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="mx-auto mt-12 max-w-[680px] lg:mt-14">
          <Reveal delay={0.1}>
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-9"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className={label} htmlFor="name">{t("form.name")}</label>
                  <input id="name" required autoComplete="name" value={form.name} onChange={(e) => set("name")(e.target.value)} className={field} placeholder={t("form.namePlaceholder")} />
                </div>
                <div>
                  <label className={label} htmlFor="email">{t("form.email")}</label>
                  <input id="email" type="email" required autoComplete="email" value={form.email} onChange={(e) => set("email")(e.target.value)} className={field} placeholder={t("form.emailPlaceholder")} />
                </div>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className={label} htmlFor="company">{t("form.company")}</label>
                  <input id="company" autoComplete="organization" value={form.company} onChange={(e) => set("company")(e.target.value)} className={field} placeholder={t("form.companyPlaceholder")} />
                </div>
                <div>
                  <label className={label} htmlFor="phone">{t("form.phone")}</label>
                  <input id="phone" type="tel" autoComplete="tel" value={form.phone} onChange={(e) => set("phone")(e.target.value)} className={field} placeholder={t("form.phonePlaceholder")} />
                </div>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {selects.map(([key, text, options], i) => (
                  <div key={key} className={i === selects.length - 1 && selects.length % 2 === 1 ? "sm:col-span-2" : ""}>
                    <label className={label} htmlFor={key}>{text}</label>
                    <div className="relative">
                      <select
                        id={key}
                        required
                        value={form[key]}
                        onChange={(e) => set(key)(e.target.value)}
                        className={`${field} appearance-none pr-10 ${form[key] ? "" : "text-white/40"}`}
                      >
                        <option value="" disabled className="text-ink">{t("form.select")}</option>
                        {options.map((o) => (
                          <option key={o} value={o} className="text-ink">{o}</option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50" />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4">
                <label className={label} htmlFor="message">{t("form.message")}</label>
                <textarea id="message" rows={3} value={form.message} onChange={(e) => set("message")(e.target.value)} className={`${field} resize-none`} placeholder={t("form.messagePlaceholder")} />
              </div>
              <input type="checkbox" name="botcheck" className="hidden" style={{ display: "none" }} />

              <motion.button
                type="submit"
                disabled={status === "loading"}
                whileTap={{ scale: 0.98 }}
                className="group mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-4 text-[15.5px] font-semibold text-navy transition-colors hover:bg-white/90 disabled:opacity-60"
              >
                {status === "loading" ? t("form.submitting") : t("form.submit")}
                {status !== "loading" && (
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2.25} />
                )}
              </motion.button>

              <div aria-live="polite">
                {status === "success" && <p className="mt-4 text-[14.5px] font-semibold text-white">{t("form.success")}</p>}
                {status === "error" && <p className="mt-4 text-[14.5px] font-semibold text-[#FF8A8A]">{errorMsg}</p>}
              </div>
            </form>
          </Reveal>
        </div>
      </Container>
      </div>
    </section>
  );
}
