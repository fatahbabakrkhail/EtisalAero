import type { getTranslations } from "next-intl/server";

const networkLanes = ["inbound", "outbound", "onward"] as const;

export function Network({ network }: {
  network: Awaited<ReturnType<typeof getTranslations<"Network">>>;
}) {
  return (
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
  );
}
