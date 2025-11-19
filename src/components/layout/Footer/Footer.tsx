import Image from "next/image";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import React from "react";
import { BsLinkedin , BsInstagram, BsFacebook} from "react-icons/bs";


const Footer = () => {
  const t = useTranslations("footer");
  const tEnhanced = useTranslations("footerEnhanced");
  const local = useLocale();

  return (
    <footer className="bg-[#FEFBF6] no-print  ">
      <div className="">
        {/* Main footer content */}
        <div className="mx-auto flex justify-center py-[50px] mb-40 md:mb-0">
          <div className="flex flex-col md:flex-row justify-between items-start gap-8 max-w-6xl w-full px-6">
            {/* Left side - Logo and tagline */}
            <div className="flex flex-col w-full md:w-[338px]">
              <div className="flex items-center mb-4">
                <Image
                  alt="logo"
                  src={"/assets/logo/l1.png"}
                  height={120}
                  width={120}
                  quality={100}
                  className="h-[148px] w-[200px] object-cover mr-3"
                />
              </div>
              <p className="text-[#070707] text-[18px] max-w-md">
                {t("tagline")}
              </p>
            </div>

            {/* Middle - Navigation links */}
            <div className="flex flex-col items-start justify-start">
              <h3 className="text-[20px] font-bold text-[#070707] mb-4">{tEnhanced("quickLinksHeading")}</h3>
              <div className="grid grid-cols-2 gap-x-8 gap-y-3">
                {/* First column */}
                <div className="space-y-3 text-[16px] font-normal">
                  <Link
                    className="block text-black hover:text-gray-900 transition-colors hover:underline"
                    href={`/${local}/`}
                  >
                    {t("links.home")}
                  </Link>
                  <Link
                    className="block text-black hover:text-gray-900 transition-colors hover:underline"
                    href={`/${local}/blog`}
                  >
                    {t("links.blog")}
                  </Link>
                  <Link
                    className="block text-black hover:text-gray-900 transition-colors hover:underline"
                    href={`/${local}/chinesevindecoderapi`}
                  >
                    {tEnhanced("links.api")}
                  </Link>
                </div>

                {/* Second column */}
                <div className="space-y-3 text-[16px] font-normal">
                  <Link
                    className="block text-black hover:text-gray-900 transition-colors hover:underline"
                    href={`/${local}/pricing`}
                  >
                    {t("links.pricing")}
                  </Link>
                  <Link
                    className="block text-black hover:text-gray-900 transition-colors hover:underline"
                    href={`/${local}/manufacturer`}
                  >
                    {t("links.manufacturer")}
                  </Link>
                </div>
              </div>
            </div>

            {/* Right side - Popular Manufacturers */}
            <div className="flex flex-col items-start justify-start">
              <h3 className="text-[20px] font-bold text-[#070707] mb-4">{tEnhanced("popularBrandsHeading")}</h3>
              <div className="grid grid-cols-2 gap-x-8 gap-y-3">
                <div className="space-y-3 text-[16px] font-normal">
                  <Link
                    className="block text-black hover:text-gray-900 transition-colors hover:underline"
                    href={`/${local}/manufacturer/byd`}
                  >
                    {tEnhanced("links.byd")}
                  </Link>
                  <Link
                    className="block text-black hover:text-gray-900 transition-colors hover:underline"
                    href={`/${local}/manufacturer/geely`}
                  >
                    {tEnhanced("links.geely")}
                  </Link>
                  <Link
                    className="block text-black hover:text-gray-900 transition-colors hover:underline"
                    href={`/${local}/manufacturer/great-wall-motors`}
                  >
                    {tEnhanced("links.greatWall")}
                  </Link>
                  <Link
                    className="block text-black hover:text-gray-900 transition-colors hover:underline"
                    href={`/${local}/manufacturer/changan`}
                  >
                    {tEnhanced("links.changan")}
                  </Link>
                </div>
                <div className="space-y-3 text-[16px] font-normal">
                  <Link
                    className="block text-black hover:text-gray-900 transition-colors hover:underline"
                    href={`/${local}/manufacturer/jetour`}
                  >
                    {tEnhanced("links.jetour")}
                  </Link>
                  <Link
                    className="block text-black hover:text-gray-900 transition-colors hover:underline"
                    href={`/${local}/manufacturer/chery`}
                  >
                    {tEnhanced("links.chery")}
                  </Link>
                  <Link
                    className="block text-black hover:text-gray-900 transition-colors hover:underline"
                    href={`/${local}/manufacturer/saic-motor`}
                  >
                    {tEnhanced("links.saicMotor")}
                  </Link>
                  <Link
                    className="block text-black hover:text-gray-900 transition-colors hover:underline"
                    href={`/${local}/manufacturer/dongfeng-motor-corporation`}
                  >
                    {tEnhanced("links.dongfeng")}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Social Media Section */}
        <div className="flex justify-center pb-8">
          <div className="flex space-x-10 text-3xl p-1">
            {/* Linkedin logo and url */}
            <Link
              href="https://www.linkedin.com/company/orient-inspect"
              className="text-black hover:text-gray-900 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <BsLinkedin className="text-sky-600" />
            </Link>
            {/* instagram logo and url */}
            <Link
              href="https://www.instagram.com/orientinspect/"
              className="text-black hover:text-gray-900 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <BsInstagram className="text-rose-600" />
            </Link>
            {/* Facebook logo and url */}
            <Link
              href="https://www.facebook.com/orientinspect"
              className="text-black hover:text-gray-900 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <BsFacebook className="text-sky-600" />
            </Link>
          </div>
        </div>

        {/* Bottom section */}
        <div className=" pt-[30px] pb-[50px] flex flex-col md:flex-row justify-center  border-t border-gray-400 gap-3">
          {/* <p className="text-center text-black font-bold text-[16px] md:text-[24px]">
            {t("network")}{" "}
            <Link
              href="https://www.globalvin.co/"
              className="text-blue-600 hover:text-blue-800 underline font-normal"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("network_name")}
            </Link>
          </p> */}
          <p className="text-center text-[#874F41] font-bold text-[16px] md:text-[24px]">
            {t("creator")}{" "}
            <Link
              href="https://www.genailabs.agency"
              className="text-blue-600 hover:text-blue-800 underline font-normal "
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("creator_name")}
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
