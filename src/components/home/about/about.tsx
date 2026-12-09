import Image from "next/image";
import type { getTranslations } from "next-intl/server";

export function About({
  about,
}: {
  about: Awaited<ReturnType<typeof getTranslations<"About">>>;
}) {
  return (
    <section id="about" className="frame section about about-feature" aria-labelledby="about-heading">
      <figure className="about-photo">
        <Image
          src="/images/services/ground-logistics.webp"
          alt=""
          width={420}
          height={239}
          sizes="(max-width: 640px) 100vw, 53vw"
        />
      </figure>
      <div className="about-story">
        <p className="eyebrow">{about("label")}</p>
        <h2 id="about-heading">{about("title")}</h2>
        <h3>{about("subtitle")}</h3>
        <p className="about-description">{about("description")}</p>
        <div className="about-operations">
          <p>{about("operations")}</p>
        </div>
      </div>
    </section>
  );
}
