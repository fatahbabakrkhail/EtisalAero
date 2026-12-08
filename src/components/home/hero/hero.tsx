import { ArrowRight, MapPin } from "lucide-react";
import Image from "next/image";
import type { getTranslations } from "next-intl/server";

export function Hero({
  t,
  location,
}: {
  t: Awaited<ReturnType<typeof getTranslations<"Hero">>>;
  location: string;
}) {
  return (
    <section id="home" className="frame hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">{t("eyebrow")}</p>
        <h1 id="hero-title">{t("title")}</h1>
        <p>{t("description")}</p>
        <a className="cta" href="#services">
          {t("services")}
          <ArrowRight className="arrow" aria-hidden="true" />
        </a>
      </div>
      <figure className="hero-photo">
        <Image
          src="/images/etisal-cargo-hero.webp"
          alt=""
          width={837}
          height={573}
          sizes="(max-width: 640px) 100vw, 56vw"
          fetchPriority="high"
          loading="eager"
        />
        <figcaption>
          <MapPin aria-hidden="true" />
          {location}
        </figcaption>
      </figure>
    </section>
  );
}
