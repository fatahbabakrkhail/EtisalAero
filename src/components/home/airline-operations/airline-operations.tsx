import Image from "next/image";
import type { getTranslations } from "next-intl/server";

const topics = ["charter", "ground", "sales"] as const;

export function AirlineOperations({
  airline,
  label,
}: {
  airline: Awaited<ReturnType<typeof getTranslations<"AirlineOperations">>>;
  label: string;
}) {
  return (
    <section id="operations" className="frame ops operations-feature scroll-mt-4" aria-labelledby="operations-heading">
      <div className="operations-cover">
        <Image
          src="/images/etisal-airline-operations.webp"
          alt=""
          fill
          quality={90}
          sizes="(max-width: 1368px) 100vw, 1272px"
        />
        <div className="operations-title">
          <p className="eyebrow">{label}</p>
          <h2 id="operations-heading">{airline("title")}</h2>
        </div>
      </div>
      <div className="operations-body">
        <p className="description">{airline("description")}</p>
        <div className="operation-panels">
          {topics.map((topic, index) => (
            <details key={topic} open={index === 0}>
              <summary>{airline(`${topic}.title`)}</summary>
              <p>{airline(`${topic}.description`)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
