import { useTranslations } from "next-intl";
import Image from "next/image";
import React from "react";

const MSection6 = () => {
    const t = useTranslations();
    const headers = [
      t("FreeVin.MSection6.headers.date"),
      t("FreeVin.MSection6.headers.mileage"),
      t("FreeVin.MSection6.headers.maintenanceType"),
      t("FreeVin.MSection6.headers.description"),
      t("FreeVin.MSection6.headers.materials"),
    ];
    const rows = Array(3).fill(Array(5).fill("Paid Report Only"));

    return (
        <section className="w-full h-full relative">
            <div className="w-full h-full">
                <div className="w-full h-full max-w-[1400px] mx-auto">
                    <div className="w-full h-full p-5">
                        <div className="w-full h-full flex flex-col my-5">
                            <div className="my-5 flex items-center gap-5">
                                <Image
                                    src={"/assets/report/cm1.png"}
                                    alt="chinavehiclereport"
                                    height={500}
                                    width={500}
                                    quality={100}
                                    className="h-10 w-auto object-cover"
                                />
                                <h3 className="font-semibold text-2xl">
                                    Car Maintenance Records
                                </h3>
                            </div>

                            <div className="w-full h-full">
                                <table className="min-w-full bg-white  ">
                                    <thead>
                                        <tr>
                                            {headers.map((header, index) => (
                                                <th
                                                    key={index}
                                                    className={` py-4 px-4 border-b bg-PEACH_PUFF_COLOR `}
                                                >
                                                    {header}
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {rows.map((row, rowIndex) => (
                                            <tr
                                                key={rowIndex}
                                                className={`${
                                                    rowIndex % 2 === 0
                                                        ? " bg-white"
                                                        : "bg-PEACH_PUFF_COLOR/40"
                                                } text-center`}
                                            >
                                                {row.map(
                                                    (
                                                        cell: string,
                                                        cellIndex: number
                                                    ) => (
                                                        <td
                                                            key={cellIndex}
                                                            className="py-4 px-4 font-semibold border border-FIREBRICK_COLOR/20"
                                                        >
                                                            {cell}
                                                        </td>
                                                    )
                                                )}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MSection6;
