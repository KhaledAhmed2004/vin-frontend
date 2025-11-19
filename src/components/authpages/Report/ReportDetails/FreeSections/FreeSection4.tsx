import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const ListItem = ({
  title,
  description,
  locale,
}: {
  title: string;
  description: string | any;
  locale: string;
}) => (
  <div className="w-full py-3 border-b font-semibold border-FIREBRICK_COLOR/40 flex items-center text-gray-950 justify-between gap-5">
    <h4 className="capitalize">{title}</h4>
    {description === "Paid Report Only" ? (
      <Link
        href={`/${locale}/pricing`}
        className="line-clamp-1 font-semibold text-FIREBRICK_COLOR hover:text-red-700 hover:text-[17px] duration-200"
      >
        {description === "" ? "No Data Found" : description}
      </Link>
    ) : (
      <p className="line-clamp-1">
        {description === "" ? "No Data found" : description}
      </p>
    )}
  </div>
);

const FreeSection4 = ({ vehicleData }: any) => {
  const t = useTranslations();
  const locale = useLocale();
  const listItems = [
    {
      title: t("FreeVin.MSection2.listData1.title"),
      description: t("FreeVin.MSection2.listData1.description"),
    },
    {
      title: t("FreeVin.MSection2.listData2.title"),
      description: t("FreeVin.MSection2.listData2.description"),
    },
    {
      title: t("FreeVin.MSection2.listData3.title"),
      description: t("FreeVin.MSection2.listData3.description"),
    },
    {
      title: t("FreeVin.MSection2.listData4.title"),
      description: t("FreeVin.MSection2.listData4.description"),
    },
    {
      title: t("FreeVin.MSection2.listData5.title"),
      description: t("FreeVin.MSection2.listData5.description"),
    },
    {
      title: t("FreeVin.MSection2.listData6.title"),
      description: t("FreeVin.MSection2.listData6.description"),
    },
    {
      title: t("FreeVin.MSection2.listData7.title"),
      description: t("FreeVin.MSection2.listData7.description"),
    },
    {
      title: t("FreeVin.MSection2.listData8.title"),
      description: t("FreeVin.MSection2.listData8.description"),
    },
    {
      title: t("FreeVin.MSection2.listData9.title"),
      description: vehicleData?.year ?? "",
    },
    {
      title: t("FreeVin.MSection2.listData10.title"),
      description: vehicleData?.vin ?? "",
    },
    {
      title: t("FreeVin.MSection2.listData11.title"),
      description: vehicleData?.name ?? "",
    },
    {
      title: t("FreeVin.MSection2.listData12.title"),
      description: t("FreeVin.MSection2.listData12.description"),
    },
    {
      title: t("FreeVin.MSection2.listData13.title"),
      description: t("FreeVin.MSection2.listData13.description"),
    },
    {
      title: t("FreeVin.MSection2.listData14.title"),
      description: t("FreeVin.MSection2.listData14.description"),
    },
    {
      title: t("FreeVin.MSection2.listData15.title"),
      description: t("FreeVin.MSection2.listData15.description"),
    },
    {
      title: t("FreeVin.MSection2.listData16.title"),
      description: t("FreeVin.MSection2.listData16.description"),
    },
    {
      title: t("FreeVin.MSection2.listData17.title"),
      description: t("FreeVin.MSection2.listData17.description"),
    },
    {
      title: t("FreeVin.MSection2.listData18.title"),
      description: t("FreeVin.MSection2.listData18.description"),
    },
    {
      title: t("FreeVin.MSection2.listData19.title"),
      description: t("FreeVin.MSection2.listData19.description"),
    },
    {
      title: t("FreeVin.MSection2.listData20.title"),
      description: t("FreeVin.MSection2.listData20.description"),
    },
    {
      title: t("FreeVin.MSection2.listData21.title"),
      description: t("FreeVin.MSection2.listData21.description"),
    },
    {
      title: t("FreeVin.MSection2.listData22.title"),
      description: t("FreeVin.MSection2.listData22.description"),
    },
    {
      title: t("FreeVin.MSection2.listData23.title"),
      description: t("FreeVin.MSection2.listData23.description"),
    },
    {
      title: t("FreeVin.MSection2.listData24.title"),
      description: t("FreeVin.MSection2.listData24.description"),
    },
    {
      title: t("FreeVin.MSection2.listData25.title"),
      description: t("FreeVin.MSection2.listData25.description"),
    },
    {
      title: t("FreeVin.MSection2.listData26.title"),
      description: t("FreeVin.MSection2.listData26.description"),
    },
    {
      title: t("FreeVin.MSection2.listData27.title"),
      description: t("FreeVin.MSection2.listData27.description"),
    },
    {
      title: t("FreeVin.MSection2.listData28.title"),
      description: t("FreeVin.MSection2.listData28.description"),
    },
    {
      title: t("FreeVin.MSection2.listData29.title"),
      description: t("FreeVin.MSection2.listData29.description"),
    },
    {
      title: t("FreeVin.MSection2.listData30.title"),
      description: t("FreeVin.MSection2.listData30.description"),
    },
    {
      title: t("FreeVin.MSection2.listData31.title"),
      description: t("FreeVin.MSection2.listData31.description"),
    },
    {
      title: t("FreeVin.MSection2.listData32.title"),
      description: t("FreeVin.MSection2.listData32.description"),
    },
    {
      title: t("FreeVin.MSection2.listData33.title"),
      description: t("FreeVin.MSection2.listData33.description"),
    },
    {
      title: t("FreeVin.MSection2.listData34.title"),
      description: t("FreeVin.MSection2.listData34.description"),
    },
    {
      title: t("FreeVin.MSection2.listData35.title"),
      description: t("FreeVin.MSection2.listData35.description"),
    },
    {
      title: t("FreeVin.MSection2.listData36.title"),
      description: t("FreeVin.MSection2.listData36.description"),
    },
  ];

  const halfLength = Math.ceil((listItems.length - 2) / 2);
  const firstPart = listItems.slice(0, halfLength);
  const secondPart = listItems.slice(halfLength);

  return (
    <section className="w-full h-full relative">
      <div className="w-full h-full">
        <div className="w-full h-full max-w-[1400px] mx-auto">
          <div className="w-full h-full p-5 flex flex-col text-gray-950">
            <div className="my-5 flex items-center gap-5">
              <h3 className="font-semibold text-2xl">
                {t("FreeVin.MSection2.SpecsAndDetails")}
              </h3>
              <Image
                src={"/assets/report/sd1.png"}
                alt="chinavehiclereport"
                height={500}
                width={500}
                quality={100}
                className="w-16 h-16 object-contain"
                unoptimized
              />
            </div>

            <div className="my-5 flex flex-col md:flex-row justify-between gap-20">
              {/* 1st part */}
              <div className="w-full h-full flex flex-col gap-5">
                {firstPart.map((item, index) => (
                  <ListItem
                    key={index}
                    title={item.title}
                    description={item.description}
                    locale={locale}
                  />
                ))}
              </div>

              {/* 2nd part */}
              <div className="w-full h-full flex flex-col gap-2">
                {secondPart.map((item, index) => (
                  <ListItem
                    key={index}
                    title={item.title}
                    description={item.description}
                    locale={locale}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FreeSection4;
