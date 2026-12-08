import {defineRouting} from 'next-intl/routing';

export const routing = defineRouting({
  locales: ["en", "fa-AF"],
  defaultLocale: "en",
  localePrefix: {
    mode: "as-needed",
    prefixes: {
      "fa-AF": "/fa",
    },
  },
  localeDetection: false,
});