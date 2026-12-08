import { ArrowRight } from "lucide-react";
import type { getTranslations } from "next-intl/server";
import Image from "next/image";
import { ServiceStrip } from "../service-strip/service-strip";

export function Hero({
  t,
}: {
  t: Awaited<ReturnType<typeof getTranslations<"Hero">>>;
}) {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <Image
        className="hero-image"
        src="/images/etisal-cargo-hero-hd.webp"
        alt=""
        fill
        sizes="100vw"
        fetchPriority="high"
        loading="eager"
      />
      <div className="frame hero-content">
        <div className="hero-copy">
          <p className="eyebrow">{t("eyebrow")}</p>
          <h1 id="hero-title">{t("title")}</h1>
          <p>{t("description")}</p>
          <a className="cta" href="#services">
            {t("services")}
            <ArrowRight className="arrow" aria-hidden="true" />
          </a>
        </div>
      </div>
      <ServiceStrip t={t} />
    </section>
  );
}
