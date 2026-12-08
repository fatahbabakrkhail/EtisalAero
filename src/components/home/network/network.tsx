import { MapPin } from "lucide-react";
import type { getTranslations } from "next-intl/server";

const lanes = ["inbound", "outbound", "onward"] as const;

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
        <MapPin aria-hidden="true" />
        <strong>{location}</strong>
      </div>
      <ul className="routes route-branches">
        {lanes.map((lane) => (
          <li key={lane}>
            <h3>{network(`${lane}.title`)}</h3>
            <p>{network(`${lane}.description`)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
