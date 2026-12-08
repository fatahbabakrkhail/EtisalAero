import { ArrowRight } from "lucide-react";
import Image from "next/image";
import type { getTranslations } from "next-intl/server";
import { ServiceStrip } from "../service-strip/service-strip";
import { services } from "../services/services";

export function Hero({
  t,
}: {
  t: Awaited<ReturnType<typeof getTranslations<"Hero">>>;
}) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <Image
        src="/images/etisal-cargo-hero.webp"
        alt=""
        fill
        sizes="100vw"
        fetchPriority="high"
        loading="eager"
      />
      <div className="shell hero-content">
        <p className="eyebrow">{t("eyebrow")}</p>
        <h1 id="hero-title">{t("title")}</h1>
        <p>{t("description")}</p>
        <a className="cta" href="#services">
          {t("services")}
          <ArrowRight className="arrow" aria-hidden="true" />
        </a>
      </div>
      <ServiceStrip t={t} services={services} />
    </section>
  );
}
