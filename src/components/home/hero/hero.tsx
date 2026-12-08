import { ArrowRight } from "lucide-react";
import type { getTranslations } from "next-intl/server";
import { HeroSlider } from "./hero-slider";

export function Hero({
  t,
}: {
  t: Awaited<ReturnType<typeof getTranslations<"Hero">>>;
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
      <HeroSlider
        label={t("slider.label")}
        previousLabel={t("slider.previous")}
        nextLabel={t("slider.next")}
        slideLabels={[t("slider.cargo"), t("slider.operations"), t("airFreight")]}
      />
    </section>
  );
}
