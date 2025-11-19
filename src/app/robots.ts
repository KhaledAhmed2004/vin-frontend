import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: "*",
                allow: "/",
                disallow: ["/user/", "/api/", "/admin/", "/_next/", "/static/", "*.json"],
                crawlDelay: 1,
            },
            {
                userAgent: "Googlebot",
                allow: "/",
                disallow: ["/user/", "/api/", "/admin/"],
                crawlDelay: 0,
            },
            {
                userAgent: "Bingbot",
                allow: "/",
                disallow: ["/user/", "/api/", "/admin/"],
                crawlDelay: 0,
            },
            {
                userAgent: "Googlebot-Image",
                allow: "/",
                disallow: ["/user/", "/api/", "/admin/"],
            },
            {
                userAgent: "AdsBot-Google",
                allow: "/",
                disallow: ["/user/", "/api/", "/admin/"],
            }
        ],
        sitemap: "https://www.chinavehiclehistory.com/sitemap.xml",
        host: "https://www.chinavehiclehistory.com",
    };
}
