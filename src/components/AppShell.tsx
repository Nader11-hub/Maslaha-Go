import { Link } from "@tanstack/react-router";
import { MessageCircle, Map, Building2 } from "lucide-react";
import type { ReactNode } from "react";
import { LogoMark } from "./Logo";
import { useI18n, whatsappUrl } from "@/lib/i18n";

export function AppShell({ children }: { children: ReactNode }) {
  const { t, lang, setLang } = useI18n();
  const nav = "flex flex-1 flex-col items-center gap-0.5 py-2 text-xs font-medium text-muted-foreground";
  return (
    <div className="mx-auto flex min-h-screen max-w-xl flex-col pb-20">
      <header className="sticky top-0 z-20 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-border bg-background/90 px-4 py-3 backdrop-blur">
        <Link to="/" className="flex min-w-0 items-center gap-2">
          <LogoMark className="h-9 w-9 shrink-0" />
          <span className="truncate font-display text-lg font-bold text-primary">{t("appName")}</span>
        </Link>
        <button
          onClick={() => setLang(lang === "ar" ? "en" : "ar")}
          className="shrink-0 rounded-full border border-border bg-card px-3 py-1.5 text-sm font-semibold"
        >
          {lang === "ar" ? "English" : "العربية"}
        </button>
      </header>
      <main className="flex-1 px-4 py-5">{children}</main>
      <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-border bg-card">
        <div className="mx-auto flex max-w-xl">
          <Link to="/" className={nav} activeProps={{ className: "text-primary" }} activeOptions={{ exact: true }}>
            <Map className="h-5 w-5" />{t("navPlan")}
          </Link>
          <Link to="/offices" className={nav} activeProps={{ className: "text-primary" }}>
            <Building2 className="h-5 w-5" />{t("navOffices")}
          </Link>
          <a href={whatsappUrl(lang === "ar" ? "مرحباً، محتاج مساعدة في مصلحة جو" : "Hi, I need help with Maslaha Go")} target="_blank" rel="noreferrer" className={nav}>
            <MessageCircle className="h-5 w-5" />{t("help")}
          </a>
        </div>
      </nav>
    </div>
  );
}
