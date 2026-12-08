import { getTranslations } from "next-intl/server";
import { Hero } from "@/components/home/hero/hero";
import { ServiceStrip } from "@/components/home/service-strip/service-strip";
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
        <div className="flex h-[calc(100svh-78px)] flex-col sm:h-[calc(100svh-91px)]">
          <Hero t={t} />
          <ServiceStrip t={t} services={services} />
        </div>

        <Services t={t} />
        <AirlineOperations airline={airline} />
        <About about={about} />
        <Network network={network} />
      </main>

      <Footer footer={footer} />
    </>
  );
}
