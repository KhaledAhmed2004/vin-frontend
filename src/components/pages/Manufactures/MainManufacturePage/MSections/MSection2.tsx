import Link from "next/link";
import { useLocale } from "next-intl";
import { useTranslations } from "next-intl";

const MSection2 = () => {
  const locale = useLocale(); // Dynamically get the current locale
  const t = useTranslations("Manufactures.MSection2"); // Get translations

  const linkData = [
    { key: "BYD", path: "/manufacturer/byd" },
    { key: "Geely", path: "/manufacturer/geely" },
    { key: "Chery", path: "/manufacturer/chery" },
    { key: "GreatWall", path: "/manufacturer/great-wall-motors" },
    { key: "Changan", path: "/manufacturer/changan" },
    { key: "SAICMotor", path: "/manufacturer/saic-motor" },
    { key: "Dongfeng", path: "/manufacturer/dongfeng-motor-corporation" },
    { key: "BAIC", path: "/manufacturer/baic" },
    { key: "FAWGroup", path: "/manufacturer/faw-group" },
    { key: "Jetour", path: "/manufacturer/jetour" },
    { key: "Volvo", path: "/manufacturer/volvo" },
  ];

  return (
    <section className="w-full h-full relative">
      <div className="w-full h-full">
        <div className="w-full h-full max-w-[1400px] mx-auto">
          <div className="w-full h-full flex flex-col justify-center items-center gap-5 p-5 my-10">
            <h2 className="text-3xl text-center text-LIGHT_GRAY_COLOR font-extrabold">
              {t("title")}
            </h2>
            <div className="my-10 w-full flex flex-wrap gap-10 justify-center items-center">
              {linkData.map((item, index) => (
                <Link
                  href={`/${locale}${item.path}`} // Prefix the path with locale
                  key={index}
                  className="w-auto py-3 px-6 rounded shadow-md hover:shadow-lg duration-300 bg-FIREBRICK_COLOR hover:bg-PEACH_PUFF_COLOR text-white hover:text-LIGHT_GRAY_COLOR"
                >
                  <h3 className="font-semibold">{t(`${item.key}.name`)}</h3>
                  <p className="text-sm opacity-90 mt-1">
                    {t(`${item.key}.description`)}
                  </p>
                </Link>
              ))}
            </div>
            <h4 className="text-LIGHT_GRAY_COLOR text-center max-w-5xl leading-loose">
              {t("description")}
            </h4>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MSection2;
