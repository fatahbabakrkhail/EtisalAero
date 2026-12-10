import Image from "next/image";
import type { getTranslations } from "next-intl/server";

const services = [
  { key: "airFreight", image: "air-freight" },
  { key: "aviation", image: "aviation" },
  { key: "groundLogistics", image: "ground-logistics" },
  { key: "warehousing", image: "warehousing" },
  { key: "courier", image: "courier" },
  { key: "projectHandling", image: "project-handling" },
] as const;

export function Services({
  t,
}: {
  t: Awaited<ReturnType<typeof getTranslations<"Hero">>>;
}) {
  const [featuredService, ...serviceRows] = services.map(({ key, image }) => (
    <article id={`service-${key}`} className="service" key={key}>
      <div className="service-media">
        <Image
          src={key === "airFreight" ? "/images/etisal-aero-air-freight.webp" : `/images/services/${image}.webp`}
          alt=""
          fill
          quality={key === "airFreight" ? 90 : 85}
          sizes={key === "airFreight" ? "(max-width: 760px) 100vw, 50vw" : "(max-width: 640px) 96px, 136px"}
        />
      </div>
      <div className="service-copy">
        <h3>{t(key)}</h3>
        <p>{t(`serviceDescriptions.${key}`)}</p>
      </div>
    </article>
  ));

  return (
    <section id="services" className="frame section scroll-mt-6 " aria-labelledby="services-heading">
      <h2 id="services-heading">{t("services")}</h2>
      <div className="service-layout">
        <div className="service-feature">{featuredService}</div>
        <div className="service-rows">{serviceRows}</div>
      </div>
    </section>
  );
}
