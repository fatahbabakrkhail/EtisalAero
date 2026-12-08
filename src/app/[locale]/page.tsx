import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";

export default async function HomePage() {
  const [locale, t] = await Promise.all([
    getLocale(),
    getTranslations("Home"),
  ]);
  const alternateLocale = locale === "en" ? "fa-AF" : "en";

  return (
    <main className="mx-auto max-w-4xl space-y-4 p-8">
      <Link
        href={`/${alternateLocale}`}
        hrefLang={alternateLocale}
        lang={alternateLocale}
        className="underline underline-offset-4"
      >
        {alternateLocale === "fa-AF" ? "دری" : "English"}
      </Link>

      <h1 className="text-4xl font-bold">{t("title")}</h1>
      <p>{t("tagline")}</p>
    </main>
  );
}