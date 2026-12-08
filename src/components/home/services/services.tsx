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
    <section id="services" className="shell section" aria-labelledby="services-heading">
      <h2 className="section-head" id="services-heading">{t("services")}</h2>
      <div className="services">
        {featuredOrder.map((key, index) => {
          const service = services.find((item) => item.key === key)!;
          return (
            <article id={`service-${key}`} className="service" key={key}>
              <Image
                src={`/images/services/${service.image}.webp`}
                alt=""
                fill
                sizes={index < 2 ? "(max-width: 600px) 100vw, 50vw" : "(max-width: 600px) 100vw, (max-width: 900px) 50vw, 25vw"}
              />
              <h3>{t(key)}</h3>
              <p>{t(`serviceDescriptions.${key}`)}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
