import Image from "next/image";
import { getTranslations } from "next-intl/server";

const serviceKeys = [
  "aviation",
  "airFreight",
  "courier",
  "warehousing",
  "groundLogistics",
  "projectHandling",
] as const;

export default async function HomePage() {
  const t = await getTranslations("Hero");

  return (
    <main className="flex min-h-0 flex-1 flex-col">
      <section
        aria-labelledby="hero-title"
        className="relative isolate flex min-h-[60svh] flex-1 flex-col justify-center overflow-hidden border-t-[3px] border-[#D0232C] bg-[#10253B] text-white"
      >
        <Image
          src="/images/etisal-cargo-hero.webp"
          alt=""
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          className="z-[-2] object-cover object-center"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 z-[-1] bg-linear-to-r from-[#07192B]/95 via-[#07192B]/75 to-[#07192B]/40 rtl:bg-linear-to-l"
        />

        <div className="mx-auto flex w-full max-w-7xl items-center px-4 py-12 sm:px-6 sm:py-16">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm font-semibold tracking-wide uppercase rtl:tracking-normal">
              {t("eyebrow")}
            </p>

            <h1
              id="hero-title"
              className="text-4xl leading-tight font-bold tracking-tight sm:text-5xl lg:text-6xl rtl:tracking-normal"
            >
              {t("title")}
            </h1>

            <p className="mt-2 text-xl font-semibold sm:text-2xl">
              {t("tagline")}
            </p>

            <p className="mt-4 max-w-md leading-relaxed text-slate-100">
              {t("description")}
            </p>

            <a
              href="#services"
              className="mt-6 inline-flex min-h-11 items-center rounded-md bg-[#125BA1] px-5 font-semibold text-white hover:bg-[#0D477F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              {t("services")}
            </a>
          </div>
        </div>
      </section>

      <section
        id="services"
        aria-label={t("services")}
        className="shrink-0 scroll-mt-4 border-t-[3px] border-[#125BA1] bg-[#F0F5FA] dark:bg-neutral-800"
      >
        <ul className="mx-auto grid max-w-7xl grid-cols-3 gap-y-2 px-4 py-3 text-center text-sm font-semibold sm:grid-cols-6 sm:px-6">
          {serviceKeys.map((key) => (
            <li key={key} className="grid min-h-11 place-items-center px-2">
              {t(key)}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
