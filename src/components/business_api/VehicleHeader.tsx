'use client'
import React from "react";
import { Badge } from "@/components/ui/badge";
import { Car, Shield, Activity, Database, Lock, Gauge } from "lucide-react";
import { useTranslations } from "next-intl";

export default function VehicleAPIHeader() {
  const  t  = useTranslations();
  const IconComponents = [Car, Database, Lock, Gauge];
  const features = [
    { Icon: Activity, text: t("BusinessApi.vehicleHeader.features.0") },
    { Icon: Database, text: t("BusinessApi.vehicleHeader.features.1") },
    { Icon: Lock, text: t("BusinessApi.vehicleHeader.features.2") },
    { Icon: Gauge, text: t("BusinessApi.vehicleHeader.features.3") }
  ];

  return (
    <div className="relative text-center py-24">
      {/* Enhanced background with multiple gradients */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {/* Primary gradient */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px]
          bg-gradient-to-r from-red-200/40 via-rose-300/30 to-orange-200/40
          dark:from-red-900/30 dark:via-rose-800/20 dark:to-orange-900/30
          rounded-full blur-3xl animate-pulse" />
        
        {/* Secondary floating gradients */}
        <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px]
          bg-gradient-to-br from-blue-200/20 to-cyan-200/20
          dark:from-blue-900/10 dark:to-cyan-900/10
          rounded-full blur-2xl animate-float" 
          style={{ animation: 'float 8s ease-in-out infinite' }} />
        
        <div className="absolute bottom-1/4 right-1/4 w-[250px] h-[250px]
          bg-gradient-to-tr from-purple-200/20 to-pink-200/20
          dark:from-purple-900/10 dark:to-pink-900/10
          rounded-full blur-2xl animate-float"
          style={{ animation: 'float 7s ease-in-out infinite', animationDelay: '1s' }} />
      </div>

      {/* Floating icons background */}
      <div className="absolute inset-0 -z-5 overflow-hidden">
        {['top-20 left-20', 'top-32 right-24', 'bottom-24 left-32', 'bottom-20 right-20'].map((position, index) => {
          const IconComponent = IconComponents[index % IconComponents.length];
          return (
            <div key={index} className={`absolute ${position} opacity-20 dark:opacity-10 animate-float`}
                 style={{ animation: `float ${6 + index}s ease-in-out infinite`, animationDelay: `${index * 0.5}s` }}>
              <IconComponent size={24} className="text-red-500 dark:text-red-400" />
            </div>
          );
        })}
      </div>

      {/* Main content */}
      <div className="relative">
        {/* Enhanced badge with multiple icons */}
        <div className=" items-center gap-2 mb-8 animate-fadeIn">
          <Badge className="px-6 py-2
            bg-gradient-to-r from-red-500 via-rose-500 to-red-500
            dark:from-red-400 dark:via-rose-400 dark:to-red-400
            text-white border-0 rounded-full text-sm font-medium
            shadow-lg shadow-red-200/50 dark:shadow-red-900/30
            hover:shadow-xl hover:scale-105 transition-all duration-300 rtl:gap-2 ">
            <Car className="w-4 h-4 mr-2 animate-bounce" />
            {t("BusinessApi.vehicleHeader.badge")}
            <Shield className="w-4 h-4 ml-2 animate-pulse" />
          </Badge>
        </div>

        {/* Enhanced heading with dynamic border */}
        <div className="relative inline-block mb-8">
          <h2 className="text-5xl md:text-6xl font-bold
            bg-gradient-to-r from-gray-900 via-red-800 to-gray-900
            dark:from-white dark:via-red-200 dark:to-white
            bg-clip-text text-transparent
            drop-shadow-sm">
            {t("BusinessApi.vehicleHeader.heading")}
          </h2>
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-1
            bg-gradient-to-r from-transparent via-red-500 to-transparent
            dark:from-transparent dark:via-red-400 dark:to-transparent
            rounded-full animate-pulse" />
        </div>

        {/* Enhanced description with icons */}
        <div className="max-w-3xl mx-auto mb-12">
          <p className="text-xl text-gray-700 dark:text-gray-200 leading-relaxed mb-6">
          {t("BusinessApi.vehicleHeader.description")}
          </p>
          <div className="flex flex-col items-center md:grid md:grid-cols-4 justify-center gap-8 text-sm text-gray-600 dark:text-gray-300">
            {features.map((item, index) => (
              <div key={index} className="flex items-center gap-2 animate-fadeIn"
                   style={{ animationDelay: `${index * 0.1}s` }}>
                <item.Icon className="w-12 h-12 text-red-500 dark:text-red-400" />
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Dynamic indicators */}
        <div className="absolute top-4 right-4 flex gap-3">
          {[
            "bg-green-500 dark:bg-green-400",
            "bg-blue-500 dark:bg-blue-400",
            "bg-red-500 dark:bg-red-400"
          ].map((color, index) => (
            <div key={index} 
                 className={`w-2 h-2 rounded-full ${color} animate-ping`}
                 style={{ 
                   animationDuration: '2s',
                   animationDelay: `${index * 0.3}s`,
                   animationIterationCount: 'infinite' 
                 }} />
          ))}
        </div>
      </div>

      {/* Add custom keyframes for animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}