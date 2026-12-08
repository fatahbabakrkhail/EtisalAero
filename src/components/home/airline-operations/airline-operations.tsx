import Image from "next/image";
import type { getTranslations } from "next-intl/server";

const airlineTopics = ["charter", "ground", "sales"] as const;

export function AirlineOperations({ airline }: {
  airline: Awaited<ReturnType<typeof getTranslations<"AirlineOperations">>>;
}) {
  return (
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
  );
}
