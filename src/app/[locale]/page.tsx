import { getTranslations } from "next-intl/server";
import { ServiceStrip } from "@/components/home/service-strip/service-strip";
import { Hero } from "@/components/home/hero/hero";
import { Services, services } from "@/components/home/services/services";
import { AirlineOperations } from "@/components/home/airline-operations/airline-operations";
import { About } from "@/components/home/about/about";
import { Network } from "@/components/home/network/network";
import { Footer } from "@/components/home/footer/footer";

export default async function HomePage() {
  const [t, airline, about, network, footer] = await Promise.all([
    getTranslations("Hero"),
    getTranslations("AirlineOperations"),
    getTranslations("About"),
    getTranslations("Network"),
    getTranslations("Footer"),
  ]);

  return (
    <>
      <main>
        <Hero t={t} location={about("officeLocation")} />
        <ServiceStrip t={t} services={services} />
        <Services t={t} />
        <AirlineOperations airline={airline} label={footer("airlineOperations")} />
        <About about={about} />
        <Network network={network} location={about("officeLocation")} />
      </main>

      <Footer
        footer={footer}
        officeLabel={about("officeLabel")}
        headline={t("tagline")}
        tagline={footer("brandDescription")}
      />
    </>
  );
}
