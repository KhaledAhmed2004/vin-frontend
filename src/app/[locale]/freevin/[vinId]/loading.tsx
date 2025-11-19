import Footer from "@/components/layout/Footer/Footer";
import Navbar from "@/components/layout/Navbar/Navbar";
import React from "react";

const SkeletonCard = () => (
    <div className="p-3 rounded-2xl bg-gray-200/30 animate-pulse h-32 w-80 shadow-md border-2 border-FIREBRICK_COLOR/50 flex justify-center items-center flex-col gap-3">
        <div className="h-6 bg-gray-300 rounded-md w-3/4 mb-2"></div>
        <div className="h-8 bg-gray-300 rounded-md w-1/2"></div>
    </div>
);

const SkeletonListItem = () => (
    <div className="w-full py-3 border-b border-FIREBRICK_COLOR/40 flex items-center justify-between gap-5 animate-pulse">
        <div className="h-6 bg-gray-300 rounded-md w-1/3"></div>
        <div className="h-6 bg-gray-300 rounded-md w-1/4"></div>
    </div>
);

const SkeletonLoader = () => (
    <div className="w-full h-full ">
        <Navbar />
        <div className="w-full h-full">
            {/* Section 1 Skeleton */}
            <section className="w-full h-full relative">
                <div className="w-full h-full bg-SPICED_CLAY_COLOR">
                    <div className="w-full h-full max-w-[1400px] mx-auto">
                        <div className="w-full h-full min-h-[80vh] flex justify-center items-center flex-col p-5 text-PEACH_PUFF_COLOR">
                            <div className="w-full md:w-3/6 mb-5 ">
                                <div className="h-6 bg-gray-300 rounded-md w-2/4 animate-pulse"></div>
                            </div>
                            <div className="h-10 bg-gray-300 rounded-md w-1/2 my-5 animate-pulse"></div>
                            <div className="w-full flex flex-col md:flex-row justify-center items-center gap-10 my-5">
                                <SkeletonCard />
                                <SkeletonCard />
                                <SkeletonCard />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section 2 Skeleton */}
            <section className="w-full h-full relative">
                <div className="w-full h-full">
                    <div className="w-full h-full max-w-[1400px] mx-auto">
                        <div className="w-full h-full p-5 flex flex-col text-gray-950">
                            <div className="my-5 flex items-center gap-5">
                                <div className="h-8 bg-gray-300 rounded-md w-1/6 animate-pulse"></div>
                                <div className="h-8 bg-gray-300 rounded-md w-10 animate-pulse"></div>
                            </div>
                            <div className="my-5 flex flex-col md:flex-row justify-between gap-20">
                                <div className="w-full h-full flex flex-col gap-5">
                                    {[...Array(10)].map((_, index) => (
                                        <SkeletonListItem key={index} />
                                    ))}
                                </div>
                                <div className="w-full h-full flex flex-col gap-5">
                                    {[...Array(10)].map((_, index) => (
                                        <SkeletonListItem key={index} />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section 3 Skeleton */}
            <section className="w-full h-full relative">
                <div className="w-full h-full">
                    <div className="w-full h-full max-w-[1400px] mx-auto">
                        <div className="flex flex-col gap-10 justify-center items-center">
                            <div className="h-12 bg-gray-300 rounded-md w-1/4 animate-pulse my-10"></div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
        <Footer />
    </div>
);

export default SkeletonLoader;
