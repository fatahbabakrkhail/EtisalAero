import type { ReactNode } from "react";
import { getLocale } from "next-intl/server";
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
    <html lang={locale} dir={locale === "fa-AF" ? "rtl" : "ltr"}>
      <body>{children}</body>
    </html>
  );
}