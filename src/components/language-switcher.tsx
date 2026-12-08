"use client";

import { useEffect, useRef } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import Link from "next/link";
import { localeHomePath } from "@/utils/locale-home-path";

const languages = [
  { locale: "en", label: "English", direction: "ltr" },
  { locale: "fa-AF", label: "دری", direction: "rtl" },
] as const;

export function LanguageSwitcher({ locale }: { locale: string }) {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const summaryRef = useRef<HTMLElement>(null);

  const isDari = locale === "fa-AF";
  const menuLabel = isDari ? "انتخاب زبان" : "Choose language";
  const currentLanguage = isDari ? "دری" : "English";

  useEffect(() => {
    function closeOnOutsidePress(event: PointerEvent) {
      const details = detailsRef.current;

      if (details?.open && !event.composedPath().includes(details)) {
        details.open = false;
      }
    }

    document.addEventListener("pointerdown", closeOnOutsidePress);

    return () => {
      document.removeEventListener("pointerdown", closeOnOutsidePress);
    };
  }, []);

  function closeMenu(restoreFocus = false) {
    if (detailsRef.current) {
      detailsRef.current.open = false;
    }

    if (restoreFocus) {
      summaryRef.current?.focus();
    }
  }

  return (
    <details
      ref={detailsRef}
      className="group relative"
      onKeyDown={(event) => {
        if (event.key === "Escape" && event.currentTarget.open) {
          event.stopPropagation();
          closeMenu(true);
        }
      }}
    >
      <summary
        ref={summaryRef}
        aria-label={`${menuLabel} — ${currentLanguage}`}
        className="flex h-11 cursor-pointer list-none items-center gap-2 rounded-full border border-neutral-200 px-3 text-sm font-medium hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 group-open:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800 dark:group-open:bg-neutral-800 [&::-webkit-details-marker]:hidden"
      >
        <Globe aria-hidden="true" className="size-4 shrink-0" />

        <span dir="auto">{isDari ? "دری" : "EN"}</span>

        <ChevronDown
          aria-hidden="true"
          className="size-3.5 shrink-0 text-neutral-500 transition-transform group-open:rotate-180 motion-reduce:transition-none dark:text-neutral-400"
        />
      </summary>

      <ul
        aria-label={menuLabel}
        className="absolute end-0 top-full z-30 mt-2 w-36 space-y-0.5 rounded-[10px] border border-neutral-200 bg-white p-1 shadow-md shadow-black/10 dark:border-neutral-700 dark:bg-neutral-900 dark:shadow-black/30"
      >
        {languages.map(({ locale: value, label, direction }) => {
          const active = locale === value;

          return (
            <li key={value}>
              <Link
                href={localeHomePath(value)}
                hrefLang={value}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-11 items-center justify-between gap-2 rounded-md px-2.5 text-sm transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 motion-reduce:transition-none ${
                  active
                    ? "bg-neutral-100 font-semibold text-neutral-950 dark:bg-neutral-800 dark:text-white"
                    : "font-medium text-neutral-600 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
                }`}
                onClick={(event) => {
                  if (active) {
                    event.preventDefault();
                  }

                  closeMenu(active);
                }}
              >
                <span lang={value} dir={direction}>
                  {label}
                </span>

                {active && (
                  <Check
                    aria-hidden="true"
                    className="size-4 shrink-0 text-[#125BA1] dark:text-blue-300"
                  />
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </details>
  );
}