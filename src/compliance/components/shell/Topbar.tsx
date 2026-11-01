"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Bell, ChevronDown, Search, Menu, X, Check, Users, FileText, IdCard, CornerDownLeft, LogOut, Languages, Globe, RotateCcw, HardHat, ArrowRight } from "lucide-react";
import { cx, StatusText } from "@/compliance/components/ui";
import { SidebarNav } from "./Sidebar";
import { COMPANIES, documents } from "@/compliance/lib/data";
import { useDemo } from "@/compliance/components/DemoState";
import { useShellUser } from "./UserContext";
import { NavProgress } from "./NavProgress";
import { Suspense } from "react";
import { useT } from "@/compliance/components/I18nProvider";
import { LANGS } from "@/compliance/lib/i18n";

function useOutside<T extends HTMLElement>(open: boolean, close: () => void) {
  const ref = useRef<T>(null);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) close(); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open, close]);
  return ref;
}

function Popover({ children, align = "left", className }: { children: React.ReactNode; align?: "left" | "right"; className?: string }) {
  return (
    <div className={cx("absolute top-[calc(100%+6px)] z-40 rounded-card border border-line bg-surface shadow-pop", align === "right" ? "right-0" : "left-0", className)}>
      {children}
    </div>
  );
}

function CompanySwitcher() {
  const me = useShellUser();
  const { t } = useT();
  const orgs = me.live ? [me.orgName] : [...COMPANIES];
  const [open, setOpen] = useState(false);
  const ref = useOutside<HTMLDivElement>(open, () => setOpen(false));
  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen((o) => !o)} aria-expanded={open} className="btn-secondary px-3 font-normal">
        <span className="inline-flex size-[22px] items-center justify-center rounded-sm bg-nav-bg text-2xs font-semibold text-white">{me.orgInitials}</span>
        <span className="hidden sm:inline">{me.orgName}</span>
        <ChevronDown className="size-4 text-ink-muted" aria-hidden />
      </button>
      {open && (
        <Popover className="w-72 p-1.5">
          <div className="eyebrow px-2.5 pt-1.5 pb-1">{t("Organisations")}</div>
          {orgs.map((c, i) => (
            <button key={c} onClick={() => setOpen(false)} className="flex w-full items-center gap-2.5 rounded-ctl px-2.5 py-2 text-left hover:bg-surface-subtle">
              <span className="inline-flex size-6 items-center justify-center rounded-sm bg-avatar-bg text-2xs font-semibold text-avatar-fg">{c.split(" ").map((w) => w[0]).join("").slice(0, 2)}</span>
              <span className="flex-1 min-w-0">
                <span className="block truncate">{c}</span>
                <span className="block text-xs text-ink-muted">{i === 0 ? t("Your organisation · {role}", { role: t(me.roleLabel) }) : t("Subcontractor")}</span>
              </span>
              {i === 0 && <Check className="size-4 text-accent" aria-hidden />}
            </button>
          ))}
        </Popover>
      )}
    </div>
  );
}

function Notifications() {
  const me = useShellUser();
  const { t } = useT();
  const { inbox } = useDemo().data;
  const [open, setOpen] = useState(false);
  // "Mark all read" only lasts for this visit, like everything else in the demo.
  const [read, setRead] = useState(false);
  const unread = !me.live && !read;
  const ref = useOutside<HTMLDivElement>(open, () => setOpen(false));
  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen((o) => !o)} aria-label={unread ? t("Notifications, {n} unread", { n: inbox.length }) : t("Notifications")} aria-expanded={open} className="btn-secondary relative w-10 px-0">
        <Bell className="size-[18px]" strokeWidth={1.75} aria-hidden />
        {unread && <span className="absolute right-[9px] top-[9px] size-2 rounded-full bg-bad-dot ring-2 ring-white" />}
      </button>
      {open && (
        <Popover align="right" className="w-[340px]">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <span className="font-semibold">{t("Notifications")}</span>
            {unread && <button className="text-sm text-accent hover:text-accent-hover" onClick={() => setRead(true)}>{t("Mark all read")}</button>}
          </div>
          {me.live ? <div className="px-4 py-6 text-center text-sm text-ink-muted">{t("No notifications yet. Expiry and access alerts will appear here once automation is connected. Today’s to-dos are in the action inbox.")}</div> : <ul>
            {inbox.map((n) => (
              <li key={n.title} className="flex gap-3 border-b border-line-row px-4 py-3 last:border-0 hover:bg-surface-subtle">
                <div className="min-w-0 flex-1">
                  <div className={cx("text-sm", unread ? "font-medium" : "text-ink-soft", n.tone === "bad" && "text-bad-fg", n.tone === "warn" && "text-warn-fg")}>{t(n.title)}</div>
                  <div className="text-xs text-ink-muted">{t(n.body)}</div>
                </div>
                <span className="text-xs text-ink-muted whitespace-nowrap">{t(n.time)}</span>
              </li>
            ))}
          </ul>}
          <Link href="/compliance-demo/inbox" onClick={() => setOpen(false)} className="block border-t border-line px-4 py-2.5 text-center text-sm font-medium">{t("Open action inbox")}</Link>
        </Popover>
      )}
    </div>
  );
}

/** EN / ES switch in the top bar. The choice is kept in a cookie and the page renders again in that language. */
function LanguageMenu() {
  const { t, lang, setLang } = useT();
  const [open, setOpen] = useState(false);
  const ref = useOutside<HTMLDivElement>(open, () => setOpen(false));
  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen((o) => !o)} aria-label={t("Language")} title={t("Language")} aria-expanded={open} className="btn-secondary gap-1.5 px-2.5 font-normal">
        <Globe className="size-[18px]" strokeWidth={1.75} aria-hidden />
        <span className="text-sm font-medium uppercase">{lang}</span>
      </button>
      {open && (
        <Popover align="right" className="w-44 p-1.5">
          {LANGS.map((l) => (
            <button key={l.code} onClick={() => { setOpen(false); if (l.code !== lang) setLang(l.code); }} className="flex w-full items-center justify-between gap-2 rounded-ctl px-2.5 py-2 text-left hover:bg-surface-subtle">
              {l.name}
              {l.code === lang && <Check className="size-4 text-accent" aria-hidden />}
            </button>
          ))}
        </Popover>
      )}
    </div>
  );
}

/** Ends the demo visit and goes back to the website. */
export async function leaveDemo() {
  await fetch("/api/compliance-demo", { method: "DELETE" }).catch(() => null);
  window.location.assign("/");
}

function AccountMenu() {
  const me = useShellUser();
  const { t, lang, setLang } = useT();
  const demo = useDemo();
  const [open, setOpen] = useState(false);
  const ref = useOutside<HTMLDivElement>(open, () => setOpen(false));
  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen((o) => !o)} aria-label={t("Account menu")} aria-expanded={open} className="size-10 rounded-full bg-accent font-semibold text-white hover:bg-accent-hover">{me.initials}</button>
      {open && (
        <Popover align="right" className="w-60 p-1.5">
          <div className="px-2.5 py-2 border-b border-line-row mb-1">
            <div className="truncate font-medium">{t(me.name)}</div>
            <div className="truncate text-xs text-ink-muted">{t(me.email)} · {t(me.roleLabel)}</div>
          </div>
          <div className="flex items-center gap-2.5 px-2.5 pt-1.5 pb-1 text-xs text-ink-muted"><Languages className="size-4" aria-hidden />{t("Language")}</div>
          {LANGS.map((l) => (
            <button key={l.code} onClick={() => { setOpen(false); if (l.code !== lang) setLang(l.code); }} className="flex w-full items-center justify-between gap-2.5 rounded-ctl py-2 pr-2.5 pl-[34px] text-left hover:bg-surface-subtle">
              {l.name}
              {l.code === lang && <Check className="size-4 text-accent" aria-hidden />}
            </button>
          ))}
          <div className="my-1 border-t border-line-row" />
          {demo.changed && (
            <button onClick={() => { setOpen(false); demo.reset(); }} className="flex w-full items-center gap-2.5 rounded-ctl px-2.5 py-2 text-left hover:bg-surface-subtle"><RotateCcw className="size-4 text-ink-muted" aria-hidden />{t("Reset sample data")}</button>
          )}
          <button onClick={leaveDemo} className="flex w-full items-center gap-2.5 rounded-ctl px-2.5 py-2 text-left hover:bg-surface-subtle"><LogOut className="size-4 text-ink-muted" aria-hidden />{t("Leave demo")}</button>
        </Popover>
      )}
    </div>
  );
}

// Search ignores accents and case, so "mendez" finds Méndez and "acogida" finds the Spanish label.
const fold = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

const PAGES = [
  { label: "Dashboard", href: "/compliance-demo" },
  { label: "Action inbox", href: "/compliance-demo/inbox" },
  { label: "Workers", href: "/compliance-demo/workers" },
  { label: "Contracts", href: "/compliance-demo/workers/contracts" },
  { label: "Documents", href: "/compliance-demo/workers/documents" },
  { label: "Permits & immigration", href: "/compliance-demo/permits" },
  { label: "Site access", href: "/compliance-demo/site-access" },
  { label: "Calendar", href: "/compliance-demo/calendar" },
  { label: "Inspection packs", href: "/compliance-demo/inspection-packs" },
  { label: "Reports", href: "/compliance-demo/reports" },
  { label: "Settings", href: "/compliance-demo/settings" },
];

function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useT();
  const router = useRouter();
  const { workers, permits, siteBoard } = useDemo().data;
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  useEffect(() => { if (open) { setQ(""); setActive(0); setTimeout(() => inputRef.current?.focus(), 0); } }, [open]);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, [open, onClose]);
  if (!open) return null;

  // Every word typed must appear in the English original or the text as shown (translated).
  const words = fold(q).split(/\s+/).filter(Boolean);
  const m = (...fields: string[]) => {
    const hay = fold(fields.flatMap((f) => [f, t(f)]).join(" "));
    return words.every((w) => hay.includes(w));
  };
  type Hit = { t: string; s: string; href: string; status?: "ok" | "warn" | "bad" | "pending" };
  const groups: { label: string; icon: typeof Users; items: Hit[] }[] = [
    { label: t("Workers"), icon: Users, items: workers.filter((w) => m(w.name, w.role, w.company, w.site, w.nat)).slice(0, 5)
      .map((w) => ({ t: w.name, s: `${t(w.role)} · ${w.company} · ${w.site}`, href: `/compliance-demo/workers/${w.id}`, status: w.status })) },
    { label: t("Sites"), icon: HardHat, items: siteBoard.filter((b) => m(b.name, b.project)).slice(0, 4)
      .map((b) => ({ t: b.name, s: `${t(b.project)} · ${t("{n} workers", { n: b.assigned })}`, href: "/compliance-demo/site-access" })) },
    { label: t("Permits"), icon: IdCard, items: permits.filter((p) => m(p.name, p.type, p.stage, p.company)).slice(0, 3)
      .map((p) => ({ t: `${p.name} · ${t(p.stage)}`, s: t(p.type), href: `/compliance-demo/permits?open=${p.id}` })) },
    { label: t("Documents"), icon: FileText, items: documents.filter((d) => m(d.name, d.worker, d.file)).slice(0, 3)
      .map((d) => ({ t: t(d.name), s: `${d.worker} · ${d.file}`, href: "/compliance-demo/workers/documents", status: d.status })) },
    { label: t("Pages"), icon: ArrowRight, items: (words.length ? PAGES.filter((pg) => m(pg.label)) : []).slice(0, 4)
      .map((pg) => ({ t: t(pg.label), s: "", href: pg.href })) },
  ].filter((g) => g.items.length);
  const flat = groups.flatMap((g) => g.items);
  const go = (href: string) => { onClose(); router.push(href); };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(flat.length - 1, a + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(0, a - 1)); }
    else if (e.key === "Enter" && flat[active]) { e.preventDefault(); go(flat[active].href); }
  };
  let index = -1;
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-nav-bg/40 px-4 pt-[12vh] backdrop-blur-[2px]" onMouseDown={onClose}>
      <div role="dialog" aria-label={t("Search")} className="w-full max-w-[600px] overflow-hidden rounded-card border border-line bg-surface shadow-pop" onMouseDown={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search className="size-[18px] text-ink-muted" aria-hidden />
          <input ref={inputRef} value={q} onChange={(e) => { setQ(e.target.value); setActive(0); }} onKeyDown={onKey}
            role="combobox" aria-expanded aria-controls="search-results" aria-activedescendant={flat[active] ? `search-hit-${active}` : undefined}
            placeholder={t("Search workers, sites, documents, permits…")} className="h-14 flex-1 bg-transparent outline-hidden text-[15px]" />
          <span className="kbd">Esc</span>
        </div>
        <div ref={listRef} id="search-results" role="listbox" className="max-h-[420px] overflow-y-auto p-1.5 scroll-thin">
          {groups.length === 0 && <div className="px-3 py-10 text-center text-sm text-ink-muted">{t("No results for “{q}”", { q })}</div>}
          {groups.map((g) => (
            <div key={g.label} className="mb-1">
              <div className="eyebrow px-2.5 pt-2 pb-1">{g.label}</div>
              {g.items.map((it) => {
                index += 1;
                const i = index;
                const on = i === active;
                return (
                  <Link key={it.href + it.t} id={`search-hit-${i}`} role="option" aria-selected={on} href={it.href}
                    onClick={(e) => { e.preventDefault(); go(it.href); }} onMouseEnter={() => setActive(i)}
                    ref={(el) => { if (on && el) el.scrollIntoView({ block: "nearest" }); }}
                    className={cx("group flex items-center gap-3 rounded-ctl px-2.5 py-2 text-ink no-underline hover:text-ink", on && "bg-accent-tint")}>
                    <g.icon className="size-4 text-ink-muted" aria-hidden />
                    <span className="min-w-0 flex-1"><span className="block truncate font-medium">{it.t}</span>{it.s && <span className="block truncate text-xs text-ink-muted">{it.s}</span>}</span>
                    {it.status && it.status !== "ok" && <StatusText status={it.status}>{t({ warn: "Expiring", bad: "Blocked", pending: "Pending" }[it.status])}</StatusText>}
                    <CornerDownLeft className={cx("size-3.5 text-ink-muted", on ? "opacity-100" : "opacity-0")} aria-hidden />
                  </Link>
                );
              })}
            </div>
          ))}
        </div>
        <div className="flex items-center gap-4 border-t border-line bg-surface-subtle px-4 py-2 text-xs text-ink-muted">
          <span><span className="kbd">↑</span> <span className="kbd">↓</span> {t("to navigate")}</span>
          <span><span className="kbd">↵</span> {t("to open")}</span>
        </div>
      </div>
    </div>
  );
}

export function Topbar() {
  const { t } = useT();
  const [drawer, setDrawer] = useState(false);
  const [palette, setPalette] = useState(false);
  const pathname = usePathname();
  useEffect(() => setDrawer(false), [pathname]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setPalette((p) => !p); } };
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-30 print:hidden flex flex-wrap items-center gap-3 border-b border-line bg-surface/95 px-4 py-3 backdrop-blur-sm sm:px-7">
        <Suspense fallback={null}><NavProgress /></Suspense>
        <button onClick={() => setDrawer(true)} aria-label={t("Open navigation")} className="btn-secondary w-10 px-0 lg:hidden"><Menu className="size-[18px]" aria-hidden /></button>
        <CompanySwitcher />
        <button onClick={() => setPalette(true)} aria-label={t("Search")} className="btn-secondary w-10 px-0 sm:hidden"><Search className="size-[18px]" aria-hidden /></button>
        <button onClick={() => setPalette(true)} className="hidden sm:flex h-ctl max-w-[520px] flex-1 basis-[200px] items-center gap-2 rounded-ctl border border-line-input bg-surface-subtle px-3 text-left text-ink-muted hover:border-line-strong">
          <Search className="size-4" aria-hidden />
          <span className="flex-1 truncate">{t("Search workers, sites, documents, permits…")}</span>
          <span className="kbd hidden sm:inline">⌘K</span>
        </button>
        <div className="ml-auto flex items-center gap-2">
          <LanguageMenu />
          <Notifications />
          <AccountMenu />
        </div>
      </header>

      {drawer && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-nav-bg/50" onClick={() => setDrawer(false)} />
          <nav aria-label={t("Main navigation")} className="absolute inset-y-0 left-0 w-[272px] bg-nav-bg px-3 py-5 text-nav-text shadow-pop">
            <button onClick={() => setDrawer(false)} aria-label={t("Close navigation")} className="absolute right-3 top-5 inline-flex size-8 items-center justify-center rounded-ctl text-nav-text hover:bg-white/10"><X className="size-4" aria-hidden /></button>
            <SidebarNav onNavigate={() => setDrawer(false)} />
          </nav>
        </div>
      )}
      <CommandPalette open={palette} onClose={() => setPalette(false)} />
    </>
  );
}
