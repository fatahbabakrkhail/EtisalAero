import { FileCheck2, Globe2, PackageCheck, Plane } from "lucide-react";
import type { getTranslations } from "next-intl/server";

const strengths = [
  { key: "ownership", icon: PackageCheck },
  { key: "experience", icon: Plane },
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
      className="frame section why-etisal-aero scroll-mt-31"
      aria-labelledby="why-etisal-aero-heading"
    >
      <div className="why-intro">
        <h2 id="why-etisal-aero-heading">{t("title")}</h2>
        <p>{t("intro")}</p>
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
    </section>
  );
}
