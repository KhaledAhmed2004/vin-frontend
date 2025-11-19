import React, { FC, useRef } from "react";
import { useTranslations } from "next-intl";
import FreeSection1 from "./FreeSections/FreeSection1";
import FreeSection2 from "./FreeSections/FreeSection2";
import FreeSection4 from "./FreeSections/FreeSection4";
import FreeSection5 from "./FreeSections/FreeSection5";
import { FileDown } from "lucide-react";
import FreeSection3 from "./FreeSections/FreeSection3";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
interface ICar_Details {
  car_details: any;
}

const FreeReport: FC<ICar_Details> = ({ car_details }) => {
  const reportRef = useRef<HTMLDivElement>(null);

  const handleDownloadPdf = async () => {
    const element = reportRef.current;
    if (!element) return;

    // Wait for fonts to load
    await document.fonts.ready;
    await new Promise((resolve) => setTimeout(resolve, 500));

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      scrollY: -window.scrollY,
    });

    const imgData = canvas.toDataURL("image/jpeg", 1.0);
    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "px",
      format: [canvas.width, canvas.height],
    });

    pdf.addImage(imgData, "JPEG", 0, 0, canvas.width, canvas.height);
    pdf.save(`vin-report-${Date.now()}.pdf`);
  };

  return (
    <div className="w-full h-full bg-gray-50 relative">
      <div ref={reportRef} className="print-container overflow-hidden">
        <FreeSection1
          vehicleData={car_details?.reportData}
          reportID={car_details?.report_data?.report_id}
        />
        <FreeSection2 vehicleData={car_details?.reportData?.data} />
        <FreeSection3 />
        <FreeSection4 vehicleData={car_details?.reportData?.data} />
        <FreeSection5 />
      </div>

      <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full bg-white py-4 shadow-md flex justify-center z-50 print:hidden">
        <button
          onClick={handleDownloadPdf}
          className="flex items-center gap-2 px-6 py-3 rounded-md shadow-md bg-FIREBRICK_COLOR text-white hover:scale-105 duration-300 ease-in-out"
        >
          <FileDown size={20} />
          <span>Download PDF</span>
        </button>
      </div>
    </div>
  );
};

export default FreeReport;
