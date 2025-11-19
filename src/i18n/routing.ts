import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "ar", "es", "pt", "az", "hy", "ur", "fa", "ru"],
  defaultLocale: "en",
  localePrefix: "always",
});
