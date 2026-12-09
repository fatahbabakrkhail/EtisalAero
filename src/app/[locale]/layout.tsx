import type { ReactNode } from "react";
import { cookies } from "next/headers";
import { getLocale } from "next-intl/server";
import { SiteHeader } from "@/components/site-header";
import { routing } from "@/i18n/routing";
import "../globals.css";

export const instant = false;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
}: {
  children: ReactNode;
}) {
  const [locale, cookieStore] = await Promise.all([getLocale(), cookies()]);
  const isDark = cookieStore.get("etisal-aero-theme")?.value === "dark";
  const isHeaderScrolled = cookieStore.get("etisal-header-scrolled")?.value === "1";

  return (
    <html
      className={isDark ? "dark" : undefined}
      lang={locale}
      dir={locale === "fa-AF" ? "rtl" : "ltr"}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body id="top">
        <SiteHeader initialScrolled={isHeaderScrolled} />
        {children}
      </body>
    </html>
  );
}
