import Image from "next/image";
import Link from "next/link";
import { localeHomePath } from "@/utils/locale-home-path";
import { getLocale, getTranslations } from "next-intl/server";
import { LanguageSwitcher } from "@/components/language-switcher";
import { ThemeToggle } from "@/components/theme-toggle";

export async function SiteHeader() {
  const [locale, t] = await Promise.all([
    getLocale(),
    getTranslations("Home"),
  ]);

  return (
    <header className="border-b border-neutral-200 dark:border-neutral-800">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href={localeHomePath(locale)}
          className="shrink-0 rounded-sm p-1 focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <Image
            src="/brand/logo.png"
            alt={t("title")}
            width={1398}
            height={564}
            className="h-auto w-28 sm:w-36"
          />
        </Link>

        <div className="flex shrink-0 items-center gap-1">
          <LanguageSwitcher locale={locale} />
          <ThemeToggle toLight={t("toLight")} toDark={t("toDark")} />
        </div>
      </div>
    </header>
  );
}