import MiniReport from "@/components/authpages/MiniReport/MiniReport";
import Footer from "@/components/layout/Footer/Footer";
import Navbar from "@/components/layout/Navbar/Navbar";
import React from "react";

const page = (props: any) => {
    return (
        <main className="w-full h-full">
            <Navbar />
            <MiniReport props={props} />
            <Footer />
        </main>
    );
};

export default page;
