import Image from "next/image";
import type { getTranslations } from "next-intl/server";

export const services = [
  { key: "aviation", image: "aviation" },
  { key: "airFreight", image: "air-freight" },
  { key: "courier", image: "courier" },
  { key: "warehousing", image: "warehousing" },
  { key: "groundLogistics", image: "ground-logistics" },
  { key: "projectHandling", image: "project-handling" },
] as const;

export type HomeService = (typeof services)[number];

const featuredOrder = [
  "airFreight",
  "aviation",
  "groundLogistics",
  "warehousing",
  "courier",
  "projectHandling",
] as const satisfies readonly HomeService["key"][];

export function Services({
  t,
}: {
  t: Awaited<ReturnType<typeof getTranslations<"Hero">>>;
}) {
  return (
    <section id="services" className="frame section" aria-labelledby="services-heading">
      <h2 id="services-heading">{t("services")}</h2>
      <div className="service-grid photo-grid">
        {featuredOrder.map((key) => {
          const service = services.find((item) => item.key === key)!;

          return (
            <article id={`service-${key}`} className="service photo-card" key={key}>
              <div className="photo-card-media">
                <Image
                  src={`/images/services/${service.image}.webp`}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw"
                />
              </div>
              <div className="photo-card-copy">
                <h3>{t(key)}</h3>
                <p>{t(`serviceDescriptions.${key}`)}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
