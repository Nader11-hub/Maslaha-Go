import { FileText, Flag } from "lucide-react";
import type { Office } from "@/data/offices";
import { fmtTime, useI18n, whatsappUrl } from "@/lib/i18n";

export function OfficeDetails({ office }: { office: Office }) {
  const { t, pick, lang } = useI18n();
  const reportText = lang === "ar" ? `معلومة غلط في: ${office.name.ar}\nالتفاصيل: ` : `Wrong info for: ${office.name.en}\nDetails: `;
  return (
    <div className="space-y-3 text-sm">
      <p className="text-muted-foreground">
        {t("hours")}: {fmtTime(office.open, lang)} – {fmtTime(office.close, lang)}
      </p>
      <div>
        <p className="mb-1 flex items-center gap-1.5 font-semibold"><FileText className="h-4 w-4 text-primary" />{t("bring")}</p>
        <ul className="list-disc space-y-0.5 ps-5">{office.documents.map((d) => <li key={d.en}>{pick(d)}</li>)}</ul>
      </div>
      <div>
        <p className="mb-1 font-semibold">{t("services")}</p>
        <ul className="list-disc space-y-0.5 ps-5 text-muted-foreground">{office.services.map((d) => <li key={d.en}>{pick(d)}</li>)}</ul>
      </div>
      <a href={whatsappUrl(reportText)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-xs font-medium text-primary underline-offset-4 hover:underline">
        <Flag className="h-3.5 w-3.5" />{t("report")}
      </a>
    </div>
  );
}
