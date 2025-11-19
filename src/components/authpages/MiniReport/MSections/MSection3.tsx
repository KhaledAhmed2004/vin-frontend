import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import React from "react";

const MSection3 = ({ userData }: any) => {
  const t = useTranslations();
  const locale = useLocale()
  // console.log("checking user data in section 3", userData);
  // console.log(locale);
  return (
    <section className="w-full h-full sticky bottom-0 left-1/2 right-1/2 ">
      <div className="w-full h-full">
        <div className="w-full h-full max-w-[1400px] mx-auto">
          <div className="flex flex-col gap-10 justify-center items-center font-semibold">
            <Link
              href={`/${locale}/pricing?vin=${userData?.vin}&email=${userData?.email}`}
              className="px-6 py-3 rounded-md shadow-md my-10 bg-FIREBRICK_COLOR text-white hover:scale-105 duration-300 ease-in-out"
              //   className="button-85 after:hover:bg-LIGHT_GRAY_COLOR after:bg-[#222] hover:scale-105 duration-300 ease-in-out my-10 "
            >
             {t("FreeVin.MSection3.FullReport")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MSection3;
