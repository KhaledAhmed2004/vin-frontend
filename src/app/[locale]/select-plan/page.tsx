import Footer from "@/components/layout/Footer/Footer";
// import Navbar from "@/components/layout/Navbar/Navbar";
import { Metadata } from "next";

import React from "react";

import Navbar from "@/components/layout/Navbar/Navbar";
import SelectPlan from "@/components/Select-Plan/Select-Plan";

// You can use absulate insite of title to get rid of the extra sring in last

export const metadata: Metadata = {
    title: "Select-plan",
};

const page = () => {
    return (
        <div className="w-full h-full">
            <Navbar />
            <SelectPlan />
            <Footer />
        </div>
    );
};

export default page;