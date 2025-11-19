"use client";

import React from "react";
import ReportDetails from "@/components/authpages/Report/ReportDetails/ReportDetails";
import { useSearchParams } from "next/navigation";

const ReportDetailsPage = ({ params }: { params: { reportId: string } }) => {

  const searchParams = useSearchParams();
  const email = searchParams.get("paramEmail") || "" ;
  // console.log("email", email);
    
  return (
    <div className="w-full h-full">
      <ReportDetails reportId={params.reportId} paramEmail={email} />
    </div>
  );
};

export default ReportDetailsPage;