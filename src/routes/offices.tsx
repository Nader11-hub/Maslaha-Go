import { createFileRoute } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { OFFICES } from "@/data/offices";
import { OfficeDetails } from "@/components/OfficeDetails";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/offices")({
  head: () => ({
    meta: [
      { title: "دليل المصالح – Maslaha Go" },
      { name: "description", content: "Hours, services and required documents for Cairo government offices." },
      { property: "og:title", content: "Office directory – Maslaha Go" },
      { property: "og:description", content: "Hours, services and required documents for Cairo government offices." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: OfficesPage,
});

function OfficesPage() {
  const { t, pick } = useI18n();
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-primary">{t("officesTitle")}</h1>
        <p className="text-sm text-muted-foreground">{t("officesIntro")} {t("sample")}</p>
      </div>
      {OFFICES.map((o) => (
        <article key={o.id} className="rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-soft)]">
          <h2 className="font-bold">{pick(o.name)}</h2>
          <p className="mb-3 flex items-center gap-1 text-xs text-muted-foreground"><MapPin className="h-3.5 w-3.5" />{pick(o.area)}</p>
          <OfficeDetails office={o} />
        </article>
      ))}
    </div>
  );
}
