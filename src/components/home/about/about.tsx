import Image from "next/image";
import type { getTranslations } from "next-intl/server";

export function About({
  about,
}: {
  about: Awaited<ReturnType<typeof getTranslations<"About">>>;
}) {
  return (
    <section id="about" className="frame section about about-feature -scroll-mt-22 max-xl:-scroll-mt-31 max-lg:-scroll-mt-25 max-md:-scroll-mt-16 max-sm:-scroll-mt-12" aria-labelledby="about-heading">
      <figure className="about-photo">
        <Image
          src="/images/etisal-aero-about.webp"
          alt=""
          width={1659}
          height={948}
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
