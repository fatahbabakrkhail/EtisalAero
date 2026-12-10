import type { Metadata } from "next";
import type { ReactNode } from "react";
import { cookies } from "next/headers";
import { getLocale, getTranslations } from "next-intl/server";
import { SiteHeader } from "@/components/site-header";
import { routing } from "@/i18n/routing";
import { absoluteUrl, siteUrl } from "@/utils/site-url";
import "../globals.css";

export const instant = false;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const [locale, seo] = await Promise.all([getLocale(), getTranslations("SEO")]);
  const canonicalPath = locale === "fa-AF" ? "/fa" : "/";
  const openGraphLocale = locale === "fa-AF" ? "fa_AF" : "en_US";
  const title = seo("title");
  const description = seo("description");
  const image = {
    url: "/images/etisal-cargo-hero-hd.webp",
    width: 1672,
    height: 941,
    alt: seo("imageAlt"),
  };

  return {
    metadataBase: siteUrl,
    title,
    description,
    applicationName: "Etisal Aero",
    publisher: "Etisal Aero",
    category: "Aviation and logistics",
    keywords: seo("keywords"),
    alternates: {
      canonical: canonicalPath,
      languages: {
        en: "/",
        "fa-AF": "/fa",
        "x-default": "/",
      },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type: "website",
      url: absoluteUrl(canonicalPath),
      siteName: "Etisal Aero",
      title,
      description,
      locale: openGraphLocale,
      alternateLocale: locale === "fa-AF" ? ["en_US"] : ["fa_AF"],
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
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
