import Image from "next/image";
import type { getTranslations } from "next-intl/server";

export const services = [
  { key: "aviation", image: "aviation" },
  { key: "airFreight", image: "air-freight" },
  { key: "courier", image: "courier" },
  { key: "warehousing", image: "warehousing" },
  { key: "groundLogistics", image: "ground-logistics" },
  { key: "projectHandling", image: "project-handling" },
] as const;

export type HomeService = (typeof services)[number];

export function Services({ t }: {
  t: Awaited<ReturnType<typeof getTranslations<"Hero">>>;
}) {
  return (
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
  );
}
