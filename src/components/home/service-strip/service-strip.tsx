import { ArrowRight } from "lucide-react";
import type { getTranslations } from "next-intl/server";
import type { HomeService } from "../services/services";

export function ServiceStrip({
  t,
  services,
}: {
  t: Awaited<ReturnType<typeof getTranslations<"Hero">>>;
  services: readonly HomeService[];
}) {
  return (
    <nav className="frame service-shortcuts" aria-label={t("services")}>
      <ul className="shortcuts">
        {services.map(({ key }) => (
          <li key={key}>
            <a href={`#service-${key}`}>
              {t(key)}
              <ArrowRight className="arrow" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
