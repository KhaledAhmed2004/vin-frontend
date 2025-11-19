"use client";

import React, { useEffect, useState } from "react";
// import { useSelector, useDispatch } from "react-redux";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
// import RDSection1 from "./RDSections/RDSection1";
// import RDSection2 from "./RDSections/RDSection2";
// import RDSection3 from "./RDSections/RDSection3";
// import RDSection4 from "./RDSections/RDSection4";
// import RDSection5 from "./RDSections/RDSection5";
import axios from "axios";
import { API_BASE_URL } from "@/services/api";
import FreeReport from "./FreeReport";
import PaidReport from "./PaidReport";
import Link from "next/link";

const ReportDetails = ({ reportId , paramEmail }: { reportId: string , paramEmail?: string }) => {
  const dispatch = useAppDispatch();
  const { emailForEnquiry } = useAppSelector((state) => state.vin);
  const { user } = useAppSelector((state) => state.auth);
  const [reportData, setReportData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Function to fetch specific report data
    const fetchReportData = async () => {
      setLoading(true);
      setError(null);
      
      try {
        // Use the email from vin state or fallback to user email
        const email = emailForEnquiry || user?.email || paramEmail;
        // console.log(email);
        if (!email) {
          throw new Error("User email is required");
        }
        
        // Fetch the specific report by ID
        const response = await axios.get(
          `${API_BASE_URL}/api/reports/details/${reportId}?email=${email}`,
          { withCredentials: true }
        );
        if (response.data.success) {
          setReportData(response.data.data);
          // console.log(reportData);
        } else {
          throw new Error(response.data.message || "Failed to fetch report details");
        }
      } catch (err: any) {
        setError(err.message || "Failed to load report details");
        console.error("Error fetching report:", err);
      } finally {
        setLoading(false);
      }
    };

    if (reportId) {
      fetchReportData();
    }
  }, [reportId, emailForEnquiry, user]);

  if (loading) {
    return (
      <div className="w-full h-screen flex justify-center items-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-4">Loading Report Details...</h2>
          <div className="w-16 h-16 border-4 border-t-FIREBRICK_COLOR border-r-transparent border-b-FIREBRICK_COLOR border-l-transparent rounded-full animate-spin mx-auto"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full h-screen flex justify-center items-center">
        <div className="text-center max-w-md p-8 bg-red-50 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold text-red-700 mb-4">Error Loading Report</h2>
          <p className="text-red-600">{error}</p>
          <div className="mt-12">
          <Link 
            className=" px-6 py-2 bg-FIREBRICK_COLOR text-white rounded-md hover:bg-red-700 transition"
            href="/"
          >
            Go Back
          </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!reportData) {
    return (
      <div className="w-full h-screen flex justify-center items-center">
        <div className="text-center max-w-md p-8 bg-gray-50 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold mb-4">Report Not Found</h2>
          <p>The report you&apos;re looking for doesn&apos;t exist or you don&apos;t have permission to view it.</p>
          <button 
            className="mt-6 px-6 py-2 bg-FIREBRICK_COLOR text-white rounded-md hover:bg-red-700 transition"
            onClick={() => window.history.back()}
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <main className="w-full h-full">
      {
        reportData?.paymentDetails ?  <PaidReport car_details={reportData}/> : <FreeReport car_details={reportData} />
      }
      {/* Pass the specific report data to each section */}
      {/* <RDSection1 car_details={reportData} />
      <RDSection2 car_details={reportData} />
      <RDSection3 car_details={reportData} />
      <RDSection4 car_details={reportData} />
      <RDSection5 car_details={reportData} /> */}
    </main>
  );
};

export default ReportDetails;