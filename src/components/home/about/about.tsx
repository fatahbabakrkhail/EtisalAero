import Image from "next/image";
import type { getTranslations } from "next-intl/server";

export function About({
  about,
}: {
  about: Awaited<ReturnType<typeof getTranslations<"About">>>;
}) {
  return (
    <section id="about" className="shell section about" aria-labelledby="about-heading">
      <div>
        <p className="eyebrow">{about("label")}</p>
        <h2 id="about-heading">{about("title")}</h2>
        <figure>
          <Image src="/images/services/ground-logistics.webp" alt="" fill sizes="(max-width: 900px) 100vw, 55vw" />
          <figcaption className="office">
            <span>{about("officeLabel")}</span>
            <strong>{about("officeLocation")}</strong>
          </figcaption>
        </figure>
      </div>
      <div className="about-story">
        <h3>{about("subtitle")}</h3>
        <p>{about("description")}</p>
        <p>{about("operations")}</p>
      </div>
    </section>
  );
}
