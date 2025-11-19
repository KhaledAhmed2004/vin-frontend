// components/SkeletonLoader.tsx
import React from "react";

const SkeletonLoader = () => {
  return (
    <div className="w-full h-full bg-SPICED_CLAY_COLOR animate-pulse">
      <div className="w-full h-full max-w-[1400px] mx-auto">
        <div className="w-full h-full min-h-[80vh] flex justify-center items-center flex-col p-5 text-PEACH_PUFF_COLOR">
          {/* Skeleton for heading */}
          <div className="w-64 h-10 bg-gray-300 rounded-md mb-10"></div>
          <div className="w-96 h-12 bg-gray-300 rounded-md mb-10"></div>

          {/* Skeleton for input field and button */}
          <div className="w-full md:w-2/3 flex flex-col md:flex-row rounded-none md:rounded-full justify-center items-center overflow-hidden my-10 gap-5 md:gap-0">
            <div className="w-3/4 h-12 bg-gray-300 rounded-md mb-4"></div>
            <div className="w-40 h-12 bg-gray-300 rounded-md mb-4"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkeletonLoader;
