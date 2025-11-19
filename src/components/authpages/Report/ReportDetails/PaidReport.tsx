import React, { FC, useRef } from "react";
// import { useTranslations } from "next-intl";
import { FileDown } from "lucide-react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import PaidSection1 from "./PaidSections/PaidSection1";
import PaidSection2 from "./PaidSections/PaidSection2";
import PaidSection3 from "./PaidSections/PaidSection3";
import PaidSection4 from "./PaidSections/PaidSection4";
import PaidSection5 from "./PaidSections/PaidSection5";
// import PaidSection6 from "./PaidSections/PaidSection6";

interface ICar_Details {
  car_details: any;
}

// Error boundary component for sections
class SectionErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: any) {
    console.error("Section rendering error:", error);
    return { hasError: true };
  }

  componentDidCatch(error: any, errorInfo: any) {
    console.error("Section error details:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-4 text-red-600 bg-red-50 rounded">
          Error loading this section. Please refresh the page.
        </div>
      );
    }

    return this.props.children;
  }
}

const PaidReport: FC<ICar_Details> = ({ car_details }) => {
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

  // console.log(
  //   "PaidReport - car_details:",
  //   JSON.stringify(car_details, null, 2)
  // );
  // console.log("PaidReport - reportData structure:", car_details?.reportData);
  // console.log("PaidReport - basic data:", car_details?.reportData?.basic);
  // console.log("PaidReport - standard data:", car_details?.reportData?.standard);
  // console.log("PaidReport - premium data:", car_details?.reportData?.premium);
  return (
    <div className="w-full h-full bg-gray-50 relative">
      <div ref={reportRef} className="print-container overflow-hidden mb-28">
        <SectionErrorBoundary>
          <PaidSection1
            vehicleData={car_details?.reportData}
            reportData={car_details}
          />
        </SectionErrorBoundary>
        {/* <SectionErrorBoundary>
          <PaidSection2
            vehicleData={car_details?.reportData}
            reportData={car_details}
          />
        </SectionErrorBoundary> */}
        <SectionErrorBoundary>
          <PaidSection3
            vehicleData={car_details?.reportData}
            reportData={car_details}
          />
        </SectionErrorBoundary>
        <SectionErrorBoundary>
          <PaidSection4
            vehicleData={car_details?.reportData}
            reportData={car_details}
          />
        </SectionErrorBoundary>
        {/* <SectionErrorBoundary>
          <PaidSection6
            vehicleData={car_details?.reportData}
            reportData={car_details}
          />
        </SectionErrorBoundary> */}
        <SectionErrorBoundary>
          <PaidSection5
            vehicleData={car_details?.reportData}
            reportData={car_details}
          />
        </SectionErrorBoundary>
       
      </div>

      {/* Fixed bottom PDF download button */}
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

export default PaidReport;
