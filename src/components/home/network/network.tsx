import type { getTranslations } from "next-intl/server";
import { Box, MapPin, Plane, Truck } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const lanes = ["inbound", "outbound", "onward"] as const;
const laneIcons: Record<(typeof lanes)[number], LucideIcon> = {
  inbound: Box,
  outbound: Plane,
  onward: Truck,
};

export function Network({
  network,
  location,
}: {
  network: Awaited<ReturnType<typeof getTranslations<"Network">>>;
  location: string;
}) {
  return (
    <section id="network" className="frame network network-feature" aria-labelledby="network-heading">
      <div className="network-intro">
        <div>
          <p className="eyebrow">{network("label")}</p>
          <h2 id="network-heading">{network("title")}</h2>
        </div>
        <p className="description">{network("description")}</p>
      </div>
      <div className="network-hub">
        <span className="network-hub-mark">
          <MapPin aria-hidden="true" />
        </span>
        <strong>{location}</strong>
      </div>
      <ul className="routes route-branches">
        {lanes.map((lane) => {
          const Icon = laneIcons[lane];

          return (
            <li key={lane}>
              <span className="route-icon">
                <Icon aria-hidden="true" />
              </span>
              <h3>{network(`${lane}.title`)}</h3>
              <p>{network(`${lane}.description`)}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
