import { FileCheck2, Globe2, MessageCircleMore, Plane } from "lucide-react";
import type { getTranslations } from "next-intl/server";

const strengths = [
  { key: "experience", icon: Plane },
  { key: "coordination", icon: MessageCircleMore },
  { key: "customs", icon: FileCheck2 },
  { key: "localInsight", icon: Globe2 },
] as const;

export function WhyEtisalAero({
  t,
}: {
  t: Awaited<ReturnType<typeof getTranslations<"WhyEtisalAero">>>;
}) {
  return (
    <section
      id="why-etisal-aero"
      className="frame section why-etisal-aero -scroll-mt-11"
      aria-labelledby="why-etisal-aero-heading"
    >
      <div className="why-layout">
        <div className="why-aside">
          <p className="why-kicker">{t("title")}</p>
          <h2 id="why-etisal-aero-heading">{t("headline")}</h2>
          <p className="why-summary">{t("intro")}</p>
        </div>

        <div className="why-details">
          <div className="why-journey">
            <div className="why-journey-heading">
              <p className="why-overline">{t("ownership.label")}</p>
              <h3>{t("ownership.title")}</h3>
            </div>
            <div className="why-journey-copy">
              <p>{t("ownership.description")}</p>
              <ul className="why-steps" aria-label={t("ownership.title")}>
                <li>{t("stages.booking")}</li>
                <li>{t("stages.clearance")}</li>
                <li>{t("stages.handover")}</li>
              </ul>
            </div>
          </div>

          <div className="why-strengths">
            {strengths.map(({ key, icon: Icon }) => (
              <article className="why-strength" key={key}>
                <span className="why-strength-icon" aria-hidden="true">
                  <Icon />
                </span>
                <h3>{t(`${key}.title`)}</h3>
                <p>{t(`${key}.description`)}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
