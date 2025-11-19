import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";

export default function NotFoundPage() {
    const locale = useLocale()
    const t = useTranslations();
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-SPICED_CLAY_COLOR text-dark_GRAY  p-4">
            <h2 className="text-7xl font-lora mb-4 font-bold  text-white">
               {t("FreeVin.notFound.Line1")}
            </h2>
            <p className="text-lg mb-8 text-PEACH_PUFF_COLOR">
            {t("FreeVin.notFound.Line2")}
            </p>
            <Link
                href={`/${locale}/manufacturer`}
                className=" bg-FIREBRICK_COLOR text-white py-2 px-4 rounded hover:bg-red-400 hover:text-dark_GRAY transition duration-300"
            >
                {t("FreeVin.notFound.Return")}
            </Link>
        </div>
    );
}
