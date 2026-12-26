import type { Metadata } from "next";
import type { ReactNode } from "react";
import { getLocale } from "next-intl/server";
import messages from "@/i18n/messages/en.json";
import { routing } from "@/i18n/routing";
import { absoluteUrl, siteUrl } from "@/utils/site-url";
import "../globals.css";

export const instant = false;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

function buildMetadata(): Metadata {
  const seo = messages.SEO;
  const canonicalPath = "/";
  const openGraphLocale = "en_US";
  const title = seo.title;
  const description = seo.description;
  const image = {
    url: "/images/etisal-cargo-hero-hd.webp",
    width: 1672,
    height: 941,
    alt: seo.imageAlt,
  };

  return {
    metadataBase: siteUrl,
    title,
    description,
    applicationName: "Etisal Aero",
    publisher: "Etisal Aero",
    category: "Aviation and logistics",
    keywords: seo.keywords,
    alternates: {
      canonical: canonicalPath,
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

export const metadata: Metadata = buildMetadata();

export default async function LocaleLayout({
  children,
}: {
  children: ReactNode;
}) {
  const locale = await getLocale();

  return (
    <html
      lang={locale}
      dir="ltr"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body id="top">{children}</body>
    </html>
  );
}
