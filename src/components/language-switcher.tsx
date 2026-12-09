"use client";

import Link from "next/link";
import type { MouseEvent } from "react";
import { localeHomePath } from "@/utils/locale-home-path";

export function LanguageSwitcher({ locale }: { locale: string }) {
  const isDari = locale === "fa-AF";

  const updateDirectionBeforeNavigation = (nextLocale: "en" | "fa-AF") => (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    document.documentElement.lang = nextLocale;
    document.documentElement.dir = nextLocale === "fa-AF" ? "rtl" : "ltr";
  };

  return (
    <div
      className="locale-switch"
      role="group"
      aria-label={isDari ? "زبان وب‌سایت" : "Website language"}
      dir="ltr"
    >
      <Link
        href={localeHomePath("en")}
        scroll={false}
        hrefLang="en"
        lang="en"
        aria-label="English"
        aria-current={isDari ? undefined : "page"}
        onClick={updateDirectionBeforeNavigation("en")}
      >
        <span className="locale-long">English</span>
        <span className="locale-short" aria-hidden="true">EN</span>
      </Link>
      <Link
        href={localeHomePath("fa-AF")}
        scroll={false}
        hrefLang="fa-AF"
        lang="fa-AF"
        dir="rtl"
        aria-current={isDari ? "page" : undefined}
        onClick={updateDirectionBeforeNavigation("fa-AF")}
      >
        دری
      </Link>
    </div>
  );
}
