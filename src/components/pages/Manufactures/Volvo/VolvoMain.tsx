import React from "react";
import Topbar from "../Utils/Topbar";
import { useLocale, useTranslations } from "next-intl";
import Head from "next/head";

const VolvoMain = () => {
  const t = useTranslations();
  const locale = useLocale();
  return (
    <>
      <Head>
        <meta name="robots" content="index, follow" />
        <meta name="googlebot" content="index, follow" />
        <link rel="canonical" href={`https://www.chinavehiclehistory.com/${locale}/volvo`} />
      </Head>
      <section className="w-full h-full relative">
        <div className="w-full h-full">
          <div className="w-full h-full max-w-[1400px] mx-auto ">
            {/* Topbar */}
            <div className="w-full h-full flex justify-center items-end bg-SPICED_CLAY_COLOR text-PEACH_PUFF_COLOR ">
              <Topbar
                topbarImage={"/assets/manufacturer/byd.png"}
                topbarTitle={t("Manufactures.Volvo.topbarTitle")}
              />
            </div>

            <div className="w-full h-full flex p-5">
              {/* Content */}
              <div className="w-full h-full flex flex-col">
                <p className="text-lg font-medium text-SPICED_CLAY_COLOR">
                  {t("Manufactures.Volvo.content.paragraph1")}
                  <br /> <br />
                  {t("Manufactures.Volvo.content.paragraph2")}
                  <br /> <br />
                  {t("Manufactures.Volvo.content.paragraph3")}
                  <br /> <br />
                  {t("Manufactures.Volvo.content.paragraph4")}
                  <br /> <br />
                  {t("Manufactures.Volvo.content.paragraph5")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default VolvoMain;
