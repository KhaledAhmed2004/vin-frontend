import { routing } from "@/i18n/routing";
import { manufacturers } from "@/lib/manufacturers";
import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = "https://www.chinavehiclehistory.com";

    // 1. Static pages
    const staticPages = [
        "", // Home
        "/pricing",
        "/manufacturer",
        "/chinesevindecoderapi",
        "/blog",
    ];

    // Non-localized static pages (without language code)
    const nonLocalizedStaticPaths = staticPages.map((path) => ({
        url: `${baseUrl}${path}`,
        lastModified: new Date(),
    }));

    // Localized static pages (with language code)
    const localizedStaticPaths = routing.locales.flatMap((locale) =>
        staticPages.map((path) => ({
            url: `${baseUrl}/${locale}${path}`,
            lastModified: new Date(),
        }))
    );

    // Non-localized manufacturer pages (without language code)
    const nonLocalizedDynamicPaths = manufacturers.map((manufacturer) => ({
        url: `${baseUrl}/manufacturer/${manufacturer.slug}`,
        lastModified: new Date(),
    }));

    // Localized manufacturer pages (with language code)
    const localizedDynamicPaths = routing.locales.flatMap((locale) =>
        manufacturers.map((manufacturer) => ({
            url: `${baseUrl}/${locale}/manufacturer/${manufacturer.slug}`,
            lastModified: new Date(),
        }))
    );

    return [
        ...nonLocalizedStaticPaths,
        ...localizedStaticPaths,
        ...nonLocalizedDynamicPaths,
        ...localizedDynamicPaths,
    ];
}
