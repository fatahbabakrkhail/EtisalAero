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
    <section id="operations" className="ops section" aria-labelledby="operations-heading">
      <div className="shell ops-layout">
        <div>
          <p className="eyebrow">{label}</p>
          <h2 id="operations-heading">{airline("title")}</h2>
          <p className="lead">{airline("description")}</p>
          {topics.map((topic, index) => (
            <details key={topic} name="airline" open={index === 0}>
              <summary>{airline(`${topic}.title`)}</summary>
              <p>{airline(`${topic}.description`)}</p>
            </details>
          ))}
        </div>
        <figure>
          <Image src="/images/etisal-airline-operations.webp" alt="" fill sizes="(max-width: 900px) 100vw, 50vw" />
        </figure>
      </div>
    </section>
  );
}
