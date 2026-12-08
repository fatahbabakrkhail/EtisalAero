import { Box, Container, Mail, Plane, Truck, Warehouse } from "lucide-react";
import type { getTranslations } from "next-intl/server";
import type { HomeService } from "../services/services";

const serviceIcons = {
  aviation: Plane,
  airFreight: Box,
  courier: Mail,
  warehousing: Warehouse,
  groundLogistics: Truck,
  projectHandling: Container,
} satisfies Record<HomeService["key"], typeof Plane>;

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
        {services.map(({ key }) => {
          const Icon = serviceIcons[key];

          return (
            <li key={key}>
              <a href={`#service-${key}`}>
                <Icon aria-hidden="true" />
                <span>{t(key)}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
