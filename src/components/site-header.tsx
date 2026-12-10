import Image from "next/image";
import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { HomeNavigation } from "@/components/home-navigation";
import { HeaderScrollState } from "@/components/header-scroll-state";
import { LanguageSwitcher } from "@/components/language-switcher";
import { MobileNavigation } from "@/components/mobile-navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import { localeHomePath } from "@/utils/locale-home-path";

export async function SiteHeader({ initialScrolled }: { initialScrolled: boolean }) {
  const [locale, t, footer] = await Promise.all([
    getLocale(),
    getTranslations("Home"),
    getTranslations("Footer"),
  ]);

  return (
    <header className={`site-header${initialScrolled ? " is-scrolled" : ""}`}>
      <HeaderScrollState />
      <div className="frame top">
        <Link className="brand" href={localeHomePath(locale)}>
          <Image src="/brand/logo.png" alt={t("title")} width={1398} height={564} sizes="112px" />
        </Link>
        <nav className="nav" aria-label={footer("navigation")}>
          <HomeNavigation t={footer} />
        </nav>
        <div className="tools">
          <div className="header-desktop-tools">
            <LanguageSwitcher locale={locale} />
            <ThemeToggle toLight={t("toLight")} toDark={t("toDark")} />
          </div>
          <MobileNavigation label={locale === "fa-AF" ? "منو" : "Menu"} navigationLabel={footer("navigation")}>
            <HomeNavigation t={footer} />
            <div className="mobile-menu-tools">
              <LanguageSwitcher locale={locale} />
              <ThemeToggle toLight={t("toLight")} toDark={t("toDark")} />
            </div>
          </MobileNavigation>
        </div>
      </div>
    </header>
  );
}
