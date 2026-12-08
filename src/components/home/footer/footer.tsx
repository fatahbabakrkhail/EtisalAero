import Image from "next/image";
import type { getTranslations } from "next-intl/server";

const socialLinks: { label: string; href: string }[] = [
  // Replace the example URLs with your official profiles, then uncomment.
  { label: "Facebook", href: "https://www.facebook.com/your-official-page" },
  { label: "Instagram", href: "https://www.instagram.com/your-official-page/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/your-official-page/" },
];

export function Footer({ footer }: {
  footer: Awaited<ReturnType<typeof getTranslations<"Footer">>>;
}) {
  return (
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
  );
}
