import Image from "next/image";
import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { ThemeToggle } from "@/components/theme-toggle";

export async function SiteHeader() {
  const [locale, t] = await Promise.all([
    getLocale(),
    getTranslations("Home"),
  ]);
  const alternateLocale = locale === "en" ? "fa-AF" : "en";

  return (
    <header className="border-b border-neutral-200 dark:border-neutral-800">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-3 sm:px-6">
        <Link href={`/${locale}`} className="shrink-0 rounded-sm p-1">
          <Image
            src="/brand/logo.png"
            alt={t("title")}
            width={1398}
            height={564}
            className="h-auto w-28 sm:w-36"
          />
        </Link>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={`/${alternateLocale}`}
            hrefLang={alternateLocale}
            lang={alternateLocale}
            className="rounded-sm px-2 py-2 text-sm font-medium underline-offset-4 hover:underline"
          >
            {alternateLocale === "fa-AF" ? "دری" : "English"}
          </Link>

          <ThemeToggle toLight={t("toLight")} toDark={t("toDark")} />
        </div>
      </div>
    </header>
  );
}