import { getLocale, getTranslations } from "next-intl/server";
import { Hero } from "@/components/home/hero/hero";
import { Services } from "@/components/home/services/services";
import { AirlineOperations } from "@/components/home/airline-operations/airline-operations";
import { WhyEtisalAero } from "@/components/home/why-etisal-aero/why-etisal-aero";
import { About } from "@/components/home/about/about";
import { Footer } from "@/components/home/footer/footer";
import { absoluteUrl } from "@/utils/site-url";

export default async function HomePage() {
  const [t, airline, why, about, footer] = await Promise.all([
    getTranslations("Hero"),
    getTranslations("AirlineOperations"),
    getTranslations("WhyEtisalAero"),
    getTranslations("About"),
    getTranslations("Footer"),
  ]);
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
      streetAddress: "Shahr-e-Naw, Ansari Square, 1st Street, behind Central Hotel, House No. 42",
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
      <main>
        <Hero t={t} />
        <WhyEtisalAero t={why} />
        <Services t={t} />
        <AirlineOperations airline={airline} label={footer("airlineOperations")} />
        <About about={about} />
      </main>

      <Footer
        footer={footer}
        officeLabel={about("officeLabel")}
      />
    </>
  );
}
