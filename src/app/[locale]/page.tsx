import { getLocale, getTranslations } from "next-intl/server";
import { Landing } from "@/components/landing/landing";
import { absoluteUrl } from "@/utils/site-url";

export default async function HomePage() {
  const t = await getTranslations("Hero");
  const locale = await getLocale();
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${absoluteUrl("/")}#organization`,
    name: "Etisal Aero",
    url: absoluteUrl("/"),
    logo: absoluteUrl("/brand/logo.png"),
    image: absoluteUrl("/images/etisal-cargo-hero-hd.webp"),
    description: t("description"),
    inLanguage: locale,
    telephone: "+93 786 122 221",
    email: "sales@etisalaero.com",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Shahr-e-Naw, Ansari Square, 1st Street, behind Central Hotel, House No. 42",
      addressLocality: "Kabul",
      addressCountry: "AF",
    },
    areaServed: {
      "@type": "Country",
      name: "Afghanistan",
    },
    knowsAbout: ["Aviation", "Air cargo", "Airline cargo sales", "Logistics"],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Landing />
    </>
  );
}
