import type { getTranslations } from "next-intl/server";

export function HomeNavigation({
  t,
}: {
  t: Awaited<ReturnType<typeof getTranslations<"Footer">>>;
}) {
  return (
    <>
      <a href="#home">{t("home")}</a>
      <a href="#why-etisal-aero">{t("whyEtisalAero")}</a>
      <a href="#services">{t("services")}</a>
      <a href="#operations">{t("airlineOperations")}</a>
      <a href="#about">{t("about")}</a>
    </>
  );
}
