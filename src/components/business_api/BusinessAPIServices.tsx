import React from "react";
import { 
  ShieldCheck, 
  Database, 
  CarFront, 
  BarChart, 
  FileSearch, 
  Wrench 
} from "lucide-react";
import VehicleAPIHeader from "./VehicleHeader";
import { useTranslations } from "next-intl";



export function APIServiceCards() {
  const t = useTranslations("BusinessApi");
  const apiServices = [
    {
      title:  t("vehicleApiService.VINDecoderAPI.title"),
      icon: CarFront,
      features: [
        t("vehicleApiService.VINDecoderAPI.features.0"),
        t("vehicleApiService.VINDecoderAPI.features.1"),
        t("vehicleApiService.VINDecoderAPI.features.2"),
        t("vehicleApiService.VINDecoderAPI.features.3")
      ]
    },
    {
      title: t("vehicleApiService.VehicleHistoryAPI.title"),
      icon: FileSearch,
      features: [
        t("vehicleApiService.VehicleHistoryAPI.features.0"),
        t("vehicleApiService.VehicleHistoryAPI.features.1"),
        t("vehicleApiService.VehicleHistoryAPI.features.2"),
        t("vehicleApiService.VehicleHistoryAPI.features.3"),
        t("vehicleApiService.VehicleHistoryAPI.features.4"),
        t("vehicleApiService.VehicleHistoryAPI.features.5")
      ]
    },
    {
      title: t("vehicleApiService.MaintenanceRecordsAPI.title"),
      icon: Wrench,
      features: [
        t("vehicleApiService.MaintenanceRecordsAPI.features.0"),
        t("vehicleApiService.MaintenanceRecordsAPI.features.1"),
        t("vehicleApiService.MaintenanceRecordsAPI.features.2"),
        t("vehicleApiService.MaintenanceRecordsAPI.features.3"),
        t("vehicleApiService.MaintenanceRecordsAPI.features.4"),
      ]
    }
  ];
  return (
    <div className="py-16 px-4 max-w-6xl mx-auto">
        <div className="mb-16">
            <VehicleAPIHeader/>
        </div>
      <div className="grid md:grid-cols-3 gap-8">
        {apiServices.map((service, index) => (
          <div 
            key={service.title} 
            className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 
            rounded-2xl p-6 hover:shadow-xl transition-all duration-300 
            transform hover:-translate-y-2"
            style={{ animationDelay: `${index * 200}ms` }}
          >
            <div className="mb-6 flex items-center justify-between">
              <service.icon className="w-12 h-12 text-red-500 dark:text-red-400" />
              <span className="text-sm bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-300 
              px-3 py-1 rounded-full">
                {t("vehicleApiService.badgeLabel")}
              </span>
            </div>
            <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
              {service.title}
            </h3>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
              {service.features.map(feature => (
                <li key={feature} className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-red-500 dark:text-red-400" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}