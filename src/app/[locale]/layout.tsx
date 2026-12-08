import type { ReactNode } from "react";
import { getLocale } from "next-intl/server";
import Script from "next/script";
import { SiteHeader } from "@/components/site-header";
import { routing } from "@/i18n/routing";
import "../globals.css";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
}: {
  children: ReactNode;
}) {
  const locale = await getLocale();

  return (
    <html
      lang={locale}
      dir={locale === "fa-AF" ? "rtl" : "ltr"}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col bg-white text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100">
        <Script src="/theme.js" strategy="afterInteractive" />
        <div className="shrink-0">
          <SiteHeader />
        </div>
        {children}
      </body>
    </html>
  );
}
