"use client";
import React, { useState } from "react";
import { IoCloseSharp } from "react-icons/io5";
import gsap from "gsap";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import Link from "next/link";

const languages = [
  { code: "en", name: "English" },
  { code: "ar", name: "Arabic" },
  { code: "es", name: "Spanish" },
  { code: "pt", name: "Portuguese" },
  { code: "az", name: "Azerbaijani" },
  { code: "hy", name: "Armenian" },
  { code: "ur", name: "Urdu" },
  { code: "fa", name: "Persian" },
  { code: "ru", name: "Russian" },
];

const Drawer = ({
  mobileMenuOpen,
  setMobileMenuOpen,
  isAuthenticated,
}: any) => {
  const locale = useLocale();
  const [selectedLocale, setSelectedLocale] = useState(locale);
  const { push } = useRouter();

  const handleLocaleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const newLocale = event.target.value;
    setSelectedLocale(newLocale);

    // Get current pathname
    const currentPath = window.location.pathname;

    // Check if current path starts with a locale
    const supportedLocales = [
      "en",
      "ar",
      "es",
      "pt",
      "az",
      "hy",
      "ur",
      "fa",
      "ru",
    ];
    const pathSegments = currentPath.split("/").filter(Boolean); // Remove empty strings
    const firstSegment = pathSegments[0];

    let pathWithoutLocale = "";

    if (supportedLocales.includes(firstSegment)) {
      // Path has locale: /en/manufacturer/geely -> /manufacturer/geely
      pathWithoutLocale = "/" + pathSegments.slice(1).join("/");
    } else {
      // Path has no locale: /manufacturer/geely -> /manufacturer/geely
      pathWithoutLocale = currentPath;
    }

    // Construct new path with new locale
    const newPath = `/${newLocale}${pathWithoutLocale}`;
    push(newPath);
    setMobileMenuOpen(false);
  };

  const scrollToSection = (sectionId: string) => {
    const section: any = document.getElementById(sectionId);
    if (section) {
      gsap.to(window, {
        duration: 1.5,
        scrollTo: {
          y: section,
          offsetY: 100,
        },
      });
    } else {
      // console.log(`${sectionId} section is not available on this page.`);
    }
    setMobileMenuOpen(false);
  };

  const t = useTranslations("drawer");

  return (
    <main
      className={
        "fixed overflow-hidden z-10 bg-gray-900 bg-opacity-70 inset-0 transform ease-in-out" +
        (mobileMenuOpen
          ? " transition-opacity opacity-100 duration-500 translate-x-0"
          : " transition-all delay-500 opacity-0 translate-x-full")
      }
    >
      <section
        className={
          "w-4/6 max-w-screen-sm md:max-w-lg right-0 absolute bg-[#d7dfef] h-full shadow-xl delay-400 duration-500 ease-in-out overflow-auto transition-all transform " +
          (mobileMenuOpen ? "translate-x-0" : "translate-x-full")
        }
      >
        <div className="w-full h-auto flex justify-between items-center p-5">
          <button
            className="font-bold rounded-md text-2xl"
            onClick={() => setMobileMenuOpen(false)}
          >
            <IoCloseSharp />
          </button>
        </div>

        <hr className="w-full h-1 bg-gray-50" />

        <div className="w-full h-full">
          <div className="w-full h-full p-5 flex flex-col gap-5 justify-start items-start">
            <Link href={`/${locale}`} onClick={() => setMobileMenuOpen(false)}>
              {t("home")}
            </Link>
            <Link
              href={`/${locale}/pricing`}
              onClick={() => setMobileMenuOpen(false)}
            >
              {t("pricing")}
            </Link>
            <Link
              href={`/${locale}/manufacturer`}
              onClick={() => setMobileMenuOpen(false)}
            >
              {t("manufacturer")}
            </Link>
            <Link
              href={`/${locale}/chinesevindecoderapi`}
              className="hover:opacity-80 transition-opacity"
            >
              {t("business(api)")}
            </Link>
            <Link
              href={`/${locale}/blog`}
              className="hover:opacity-80 transition-opacity"
            >
              {t("blog")}
            </Link>

            <button
              onClick={() => scrollToSection("SERVICE_SECTION_HOME_PAGE")}
            >
              {t("service")}
            </button>
            <button onClick={() => scrollToSection("ABOUT_SECTION_HOME_PAGE")}>
              {t("about")}
            </button>

            <select
              value={selectedLocale}
              onChange={handleLocaleChange}
              className={`bg-transparent border-2 border-SPICED_CLAY_COLOR text-SPICED_CLAY_COLOR`}
            >
              {languages.map((language) => (
                <option key={language.code} value={language.code}>
                  {language.name}
                </option>
              ))}
            </select>

            {/* Conditional Login/ Dashboard link */}
            <div className="w-full flex justify-center items-center my-5">
              <Link
                href={
                  isAuthenticated
                    ? `/${locale}/user/dashboard`
                    : `/${locale}/login`
                }
                className={`border  px-8 py-2 font-semibold rounded-md shadow-lg`}
              >
                {isAuthenticated ? t("dashboard") : t("login")}
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section
        className="w-screen h-full cursor-pointer"
        onClick={() => setMobileMenuOpen(false)}
      ></section>
    </main>
  );
};

export default Drawer;
