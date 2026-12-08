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
    <section id="network" className="section network" aria-labelledby="network-heading">
      <div className="shell">
        <div className="net-head">
          <div>
            <p className="eyebrow">{network("label")}</p>
            <h2 id="network-heading">{network("title")}</h2>
          </div>
          <p>{network("description")}</p>
        </div>
        <div className="network-board" aria-hidden="true">
          <div className="network-node">{network("inboundShort")}</div>
          <div className="hub">{location}</div>
          <div className="network-node">{network("outboundShort")}</div>
        </div>
        <div className="lanes">
          {lanes.map((lane) => (
            <article key={lane}>
              <h3>{network(`${lane}.title`)}</h3>
              <p>{network(`${lane}.description`)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
