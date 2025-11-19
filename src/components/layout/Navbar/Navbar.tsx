"use client";
import { useEffect, useState } from "react";
import { IoMdMenu } from "react-icons/io";
import Drawer from "./Drawer";
import { RootState } from "@/redux/store";
// import gsap from "gsap";
import Link from "next/link";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { useTranslations } from "next-intl";
import { logoutUser } from "@/services/authService";
import { ArrowDown } from "lucide-react";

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

const Navbar = () => {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  const [setBG, setSetBG] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const locale = useLocale();
  const [selectedLocale, setSelectedLocale] = useState(locale);

  const t = useTranslations("navbar");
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
  };

  useEffect(() => {
    if (window) {
      setSetBG(window.scrollY > 0 ? true : false);
    }

    window.addEventListener("scroll", () => {
      if (window.scrollY > 0) {
        setSetBG(true);
      } else {
        setSetBG(false);
      }
    });
  }, [setBG]);
  return (
    <header
      className={`w-full z-50 fixed top-0 left-0 duration-700 no-print ${
        setBG
          ? "bg-PEACH_PUFF_COLOR/95 backdrop-blur-sm shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="w-full h-16 flex flex-row rtl:flex-row-reverse justify-between md:justify-around items-center px-4 md:px-6">
        <div className="flex justify-center items-center gap-8 md:gap-12">
          <button className="text-xl md:text-2xl font-bold flex justify-center items-center duration-700 ease-in-out">
            {/* Logo here */}
          </button>

          <nav
            className={`hidden md:flex justify-center items-center text-sm md:text-base font-medium font-popins gap-8 ${
              setBG ? "text-SPICED_CLAY_COLOR" : "text-black"
            } duration-700 ease-in-out`}
          >
            <Link
              href={`/${locale}`}
              className="hover:opacity-80 transition-opacity"
            >
              {t("home")}
            </Link>
            <Link
              href={`/${locale}/pricing`}
              className="hover:opacity-80 transition-opacity"
            >
              {t("pricing")}
            </Link>
            <Link
              href={`/${locale}/manufacturer`}
              className="hover:opacity-80 transition-opacity"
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
          </nav>
        </div>

        <div className="hidden md:flex flex-row rtl:flex-row-reverse items-center gap-4 md:gap-6">
          {/* <a
            href="https://www.globalvin.co/"
            target="_blank"
            rel="noopener noreferrer"
            className={`text-xs hidden lg:block md:text-sm ${
              setBG ? "text-SPICED_CLAY_COLOR" : "text-PEACH_PUFF_COLOR"
            } hover:opacity-80 transition-opacity whitespace-nowrap`}
          >
            {t("partOfGlobalVinNetwork")}
          </a> */}

          <Link
            href={
              isAuthenticated ? `/${locale}/user/dashboard` : `/${locale}/login`
            }
            className={`border text-sm whitespace-nowrap hover:bg-opacity-10 hover:bg-white transition-all ${
              setBG
                ? "text-SPICED_CLAY_COLOR border-SPICED_CLAY_COLOR"
                : "text-black border-SPICED_CLAY_COLOR"
            } px-6 py-1.5 font-semibold rounded-md shadow-lg`}
          >
            {isAuthenticated ? t("dashboard") : t("login")}
          </Link>
          {isAuthenticated && (
            <button
              onClick={async () => {
                try {
                  await logoutUser(); // Wait for logout to complete
                  push(`/`); // Then redirect
                } catch (error) {
                  console.error("Logout failed:", error);
                }
              }}
              className={`border  text-sm whitespace-nowrap hover:bg-opacity-10 hover:bg-white transition-all ${
                setBG
                  ? "text-SPICED_CLAY_COLOR border-SPICED_CLAY_COLOR"
                  : "text-black border-SPICED_CLAY_COLOR"
              } px-6 py-1.5 font-semibold rounded-md shadow-lg`}
            >
              Logout
            </button>
          )}

          <div className="relative group">
            <select
              value={selectedLocale}
              onChange={handleLocaleChange}
              className={`appearance-none w-auto  text-sm font-bold text-left  
             bg-SPICED_CLAY_COLOR text-white
            focus:outline-none px-3 pr-10 py-2 rounded-md cursor-pointer
            shadow-lg hover:scale-105 transition-all`}
            >
              {languages.map((language) => (
                <option
                  key={language.code}
                  value={language.code}
                  className="text-base bg-white text-SPICED_CLAY_COLOR font-medium"
                >
                  {language.name}
                </option>
              ))}
            </select>
            <div
              className={`absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-lg font-bold 
             text-white`}
            >
              <ArrowDown />
            </div>
          </div>
        </div>

        <button
          className="block md:hidden"
          onClick={() => setMobileMenuOpen(true)}
        >
          <IoMdMenu
            className={`text-2xl ${
              setBG ? "text-SPICED_CLAY_COLOR" : "text-FIREBRICK_COLOR"
            }`}
          />
        </button>
      </div>
      <Drawer
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        isAuthenticated={isAuthenticated}
      />
    </header>
  );
};

export default Navbar;
