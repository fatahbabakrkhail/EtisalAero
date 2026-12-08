import type { getTranslations } from "next-intl/server";

export function About({ about }: {
  about: Awaited<ReturnType<typeof getTranslations<"About">>>;
}) {
  return (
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
  );
}
