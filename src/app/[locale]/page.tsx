import Image from "next/image";
import { getTranslations } from "next-intl/server";

const services = [
  { key: "aviation", image: "aviation" },
  { key: "airFreight", image: "air-freight" },
  { key: "courier", image: "courier" },
  { key: "warehousing", image: "warehousing" },
  { key: "groundLogistics", image: "ground-logistics" },
  { key: "projectHandling", image: "project-handling" },
] as const;

const airlineTopics = ["charter", "ground", "sales"] as const;

const networkLanes = ["inbound", "outbound", "onward"] as const;

const socialLinks: { label: string; href: string }[] = [
  // Replace the example URLs with your official profiles, then uncomment.
  { label: "Facebook", href: "https://www.facebook.com/your-official-page" },
  { label: "Instagram", href: "https://www.instagram.com/your-official-page/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/your-official-page/" },
];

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
          <section
            aria-labelledby="hero-title"
            className="relative isolate flex min-h-0 flex-1 flex-col justify-center overflow-hidden border-t-[3px] border-[#D0232C] bg-[#10253B] text-white"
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

          <div className="shrink-0 border-t-[3px] border-[#125BA1] bg-[#F0F5FA] dark:bg-neutral-800">
            <ul className="mx-auto grid max-w-7xl grid-cols-3 gap-y-2 px-4 py-3 text-center text-sm font-semibold sm:grid-cols-6 sm:px-6">
              {services.map(({ key }) => (
                <li key={key} className="grid min-h-11 place-items-center px-2">
                  {t(key)}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <section
          id="services"
          aria-labelledby="services-heading"
          className="mx-auto flex min-h-svh w-full max-w-7xl flex-col scroll-mt-4 px-4 py-12 sm:px-6 sm:py-16"
        >
          <h2
            id="services-heading"
            className="mb-6 text-3xl font-semibold sm:text-4xl"
          >
            {t("services")}
          </h2>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(({ key, image }) => (
              <article
                key={key}
                className="overflow-hidden rounded-lg border border-neutral-200 bg-white dark:border-neutral-700 dark:bg-neutral-800/50"
              >
                <div className="relative aspect-video">
                  <Image
                    src={`/images/services/${image}.webp`}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 400px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>

                <div className="p-4">
                  <h3 className="text-lg leading-tight font-semibold">
                    {t(key)}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                    {t(`serviceDescriptions.${key}`)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="airline-operations"
          aria-labelledby="airline-operations-heading"
          className="bg-[#F0F5FA] dark:bg-neutral-800/50"
        >
          <div className="mx-auto grid max-w-7xl lg:grid-cols-2">
            <div className="relative aspect-video lg:aspect-auto">
              <Image
                src="/images/etisal-airline-operations.webp"
                alt=""
                fill
                sizes="(min-width: 1280px) 640px, (min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>

            <div className="px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
              <h2
                id="airline-operations-heading"
                className="text-3xl leading-tight font-semibold sm:text-4xl"
              >
                {airline("title")}
              </h2>

              <p className="mt-4 leading-relaxed text-neutral-600 dark:text-neutral-300">
                {airline("description")}
              </p>

              <div className="mt-6 border-b border-neutral-300 dark:border-neutral-700">
                {airlineTopics.map((topic) => (
                  <details
                    key={topic}
                    className="border-t border-neutral-300 dark:border-neutral-700"
                  >
                    <summary className="min-h-11 cursor-pointer py-3 font-medium marker:text-[#125BA1] focus-visible:outline-2 dark:marker:text-blue-300">
                      {airline(`${topic}.title`)}
                    </summary>

                    <p className="pb-4 ps-4 leading-relaxed text-neutral-600 dark:text-neutral-300">
                      {airline(`${topic}.description`)}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="about"
          aria-labelledby="about-heading"
          className="mx-auto grid max-w-7xl scroll-mt-4 gap-6 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-16"
        >
          <div>
            <p className="mb-3 text-sm font-semibold text-[#125BA1] dark:text-blue-300">
              {about("label")}
            </p>

            <h2
              id="about-heading"
              className="text-3xl leading-tight font-semibold sm:text-4xl"
            >
              {about("title")}
              <span className="block">{about("subtitle")}</span>
            </h2>
          </div>

          <div className="space-y-3 leading-relaxed text-neutral-600 dark:text-neutral-300">
            <p>{about("description")}</p>
            <p>{about("operations")}</p>

            <dl className="mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-t border-neutral-200 pt-4 dark:border-neutral-700">
              <dt>{about("officeLabel")}</dt>
              <dd className="font-semibold text-neutral-900 dark:text-neutral-100">
                {about("officeLocation")}
              </dd>
            </dl>
          </div>
        </section>

        <section
          id="network"
          aria-labelledby="network-heading"
          className="scroll-mt-4 bg-[#F0F5FA] dark:bg-neutral-800/50"
        >
          <div className="mx-auto grid max-w-7xl items-start gap-6 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14">
            <div>
              <p className="mb-3 text-sm font-semibold text-[#125BA1] dark:text-blue-300">
                {network("label")}
              </p>

              <h2
                id="network-heading"
                className="text-3xl leading-tight font-semibold sm:text-4xl"
              >
                {network("title")}
              </h2>

              <p className="mt-4 max-w-md leading-relaxed text-neutral-600 dark:text-neutral-300">
                {network("description")}
              </p>
            </div>

            <dl className="divide-y divide-neutral-300 border-y border-neutral-300 dark:divide-neutral-700 dark:border-neutral-700">
              {networkLanes.map((lane) => (
                <div key={lane} className="py-4">
                  <dt className="text-base font-semibold">
                    {network(`${lane}.title`)}
                  </dt>

                  <dd className="mt-1 leading-relaxed text-neutral-600 dark:text-neutral-300">
                    {network(`${lane}.description`)}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <footer className="border-t-[3px] border-[#125BA1] bg-[#F0F5FA] dark:bg-neutral-800/50">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <Image
                src="/brand/logo.png"
                alt={footer("brand")}
                width={1398}
                height={564}
                className="h-auto w-36"
              />

              <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-300">
                {footer("location")}
              </p>
            </div>

            <nav aria-label={footer("navigation")}>
              <h2 className="font-semibold">{footer("navigation")}</h2>

              <ul className="mt-3 space-y-2 text-sm text-neutral-600 dark:text-neutral-300">
                <li>
                  <a href="#services" className="hover:underline">
                    {footer("services")}
                  </a>
                </li>
                <li>
                  <a href="#airline-operations" className="hover:underline">
                    {footer("airlineOperations")}
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:underline">
                    {footer("about")}
                  </a>
                </li>
                <li>
                  <a href="#network" className="hover:underline">
                    {footer("network")}
                  </a>
                </li>
              </ul>
            </nav>

            <div>
              <h2 className="font-semibold">{footer("contact")}</h2>

              <ul className="mt-3 space-y-2 text-sm text-neutral-600 dark:text-neutral-300">
                <li>
                  <a
                    href="tel:+93786122221"
                    dir="ltr"
                    className="inline-block hover:underline"
                  >
                    +93 786 122 221
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:sales@etisalaero.com"
                    dir="ltr"
                    className="inline-block hover:underline"
                  >
                    sales@etisalaero.com
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:ops@etisalaero.com"
                    dir="ltr"
                    className="inline-block hover:underline"
                  >
                    ops@etisalaero.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-neutral-200 pt-4 text-sm text-neutral-600 dark:border-neutral-700 dark:text-neutral-300">
            <p>© 2026 {footer("brand")}</p>

            {socialLinks.length > 0 && (
              <nav aria-label={footer("social")}>
                <ul className="flex flex-wrap gap-x-5 gap-y-2">
                  {socialLinks.map(({ label, href }) => (
                    <li key={label}>
                      <a
                        href={href}
                        lang="en"
                        dir="ltr"
                        className="inline-block rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>
        </div>
      </footer>
    </>
  );
}