import type { getTranslations } from "next-intl/server";
import type { HomeService } from "@/components/home/services/services";

export function ServiceStrip({ t, services }: {
  t: Awaited<ReturnType<typeof getTranslations<"Hero">>>;
  services: readonly HomeService[];
}) {
  return (
    <div className="shrink-0 border-t-[3px] border-[#125BA1] bg-[#F0F5FA] dark:bg-neutral-800">
      <ul className="mx-auto grid max-w-7xl grid-cols-3 gap-y-2 px-4 py-3 text-center text-sm font-semibold sm:grid-cols-6 sm:px-6">
        {services.map(({ key }) => (
          <li key={key} className="grid min-h-11 place-items-center px-2">
            {t(key)}
          </li>
        ))}
      </ul>
    </div>
  );
}
