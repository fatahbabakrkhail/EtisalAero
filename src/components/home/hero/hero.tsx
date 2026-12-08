import { ArrowRight } from "lucide-react";
import Image from "next/image";
import type { getTranslations } from "next-intl/server";

export function Hero({
  t,
}: {
  t: Awaited<ReturnType<typeof getTranslations<"Hero">>>;
}) {
  return (
    <section id="home" className="frame hero" aria-labelledby="hero-title">
      <Image
        className="hero-background"
        src="/images/etisal-cargo-hero.webp"
        alt=""
        fill
        sizes="(max-width: 640px) calc(100vw - 30px), (max-width: 900px) calc(100vw - 42px), (max-width: 1368px) calc(100vw - 96px), 1272px"
        fetchPriority="high"
        loading="eager"
      />
      <div className="hero-copy">
        <p className="eyebrow">{t("eyebrow")}</p>
        <h1 id="hero-title">{t("title")}</h1>
        <p>{t("description")}</p>
        <a className="cta" href="#services">
          {t("services")}
          <ArrowRight className="arrow" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
