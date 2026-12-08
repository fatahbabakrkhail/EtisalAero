import { getTranslations } from "next-intl/server";

export default async function HomePage() {
  const t = await getTranslations("Home");

  return (
    <main className="mx-auto max-w-7xl space-y-4 px-4 py-12 sm:px-6">
      <h1 className="text-4xl font-bold">{t("title")}</h1>
      <p>{t("tagline")}</p>
    </main>
  );
}