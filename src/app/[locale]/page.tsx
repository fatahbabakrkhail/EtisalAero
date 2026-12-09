import { getTranslations } from "next-intl/server";
import { Hero } from "@/components/home/hero/hero";
import { Services } from "@/components/home/services/services";
import { AirlineOperations } from "@/components/home/airline-operations/airline-operations";
import { WhyEtisalAero } from "@/components/home/why-etisal-aero/why-etisal-aero";
import { About } from "@/components/home/about/about";
import { Footer } from "@/components/home/footer/footer";

export default async function HomePage() {
  const [t, airline, why, about, footer] = await Promise.all([
    getTranslations("Hero"),
    getTranslations("AirlineOperations"),
    getTranslations("WhyEtisalAero"),
    getTranslations("About"),
    getTranslations("Footer"),
  ]);

  return (
    <>
      <main>
        <Hero t={t} />
        <Services t={t} />
        <AirlineOperations airline={airline} label={footer("airlineOperations")} />
        <WhyEtisalAero t={why} />
        <About about={about} />
      </main>

      <Footer
        footer={footer}
        officeLabel={about("officeLabel")}
      />
    </>
  );
}
