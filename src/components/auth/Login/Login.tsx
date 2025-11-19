"use client";

import { setAuthenticated } from "@/redux/features/auth/authSlice";
import { loginUser, loginWithGoogle } from "@/services/authService";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useLocale, useTranslations } from "next-intl";
import { toast } from "react-toastify";
import { FcGoogle } from "react-icons/fc";
import Head from "next/head";
import { trackLogin } from "@/lib/analytics";

/**
 * Login Component
 *
 * GA4 Tracking:
 * - login event: Tracks successful user login
 * - method: 'email' or 'google'
 * - Helps measure user engagement and retention
 */
const Login = () => {
  const dispatch = useDispatch();
  const t = useTranslations("login");
  const router = useRouter();
  const locale = useLocale();
  const supportedLocales = [
    "en",
    "az",
    "ar",
    "hy",
    "es",
    "fa",
    "pt",
    "ru",
    "ur",
  ];
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const [errors, setErrors] = useState({ email: "", password: "" });

  const validateForm = () => {
    let isValid = true;
    const newErrors = { email: "", password: "" };

    if (!email) {
      newErrors.email = "Email is required.";
      isValid = false;
    }

    if (
      !password ||
      password.length < 6 ||
      !/[a-zA-Z]/.test(password) ||
      !/\d/.test(password)
    ) {
      newErrors.password =
        "Password must be at least 6 characters and contain both letters and numbers.";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setLoading(true);

    try {
      const user = await loginUser(email, password);
      dispatch(setAuthenticated(true));

      // Track login in GA4
      trackLogin({
        method: 'email',
        user_id: user?.uid,
      });

      console.log('[Login] GA4 login event tracked:', {
        method: 'email',
        user_id: user?.uid,
      });

      toast.success("Logged in successfully!");

      const redirectPath = sessionStorage.getItem("redirectAfterLogin");
      if (redirectPath) {
        sessionStorage.removeItem("redirectAfterLogin");
        router.replace(redirectPath);
      } else {
        router.replace(`/${locale}/user/dashboard`);
      }
    } catch (error: any) {
      console.error(error);
      toast.error("Please give correct details");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const user = await loginWithGoogle();
      dispatch(setAuthenticated(true));

      // Track Google login in GA4
      trackLogin({
        method: 'google',
        user_id: user?.uid,
      });

      console.log('[Login] GA4 login event tracked:', {
        method: 'google',
        user_id: user?.uid,
      });

      toast.success("Logged in with Google!");

      const redirectPath = sessionStorage.getItem("redirectAfterLogin");
      if (redirectPath) {
        sessionStorage.removeItem("redirectAfterLogin");
        router.replace(redirectPath);
      } else {
        router.replace(`/${locale}/user/dashboard`);
      }
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || "Google login failed");
    }
  };

  return (
    <>
      <Head>
        <meta name="robots" content="noindex, nofollow" />
        <meta name="googlebot" content="noindex, nofollow" />
        <link
          rel="canonical"
          href={`https://www.chinavehiclehistory.com/${locale}/login`}
        />
        {/* Hreflang tags for all supported locales, including self-referencing */}
        {supportedLocales.map((lang) => (
          <link
            key={lang}
            rel="alternate"
            hrefLang={lang}
            href={`https://www.chinavehiclehistory.com/${lang}/login`}
          />
        ))}
        {/* x-default tag for fallback */}
        <link
          rel="alternate"
          hrefLang="x-default"
          href={`https://www.chinavehiclehistory.com/en/login`} // Default to English
        />
      </Head>
      <main className="w-full h-full">
        <section className="w-full h-full relative">
          <div className="w-full h-full bg-SPICED_CLAY_COLOR">
            <div className="w-full h-full max-w-[1400px] mx-auto">
              <div className="min-h-screen flex flex-col justify-center items-center p-5">
                <h1 className="text-4xl font-semibold my-5 text-PEACH_PUFF_COLOR">
                  {t("loginTitle")}
                </h1>

                <form
                  onSubmit={handleSubmit}
                  className="w-full md:w-[500px] flex flex-col gap-8"
                >
                  <div className="flex flex-col gap-2 text-PEACH_PUFF_COLOR">
                    <p>{t("emailLabel")}</p>
                    <input
                      type="email"
                      value={email}
                      required
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full h-10 p-2 border border-PEACH_PUFF_COLOR rounded-md bg-transparent"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm">{errors.email}</p>
                    )}
                  </div>

                  <div className="flex flex-col gap-2 text-PEACH_PUFF_COLOR">
                    <p>{t("passwordLabel")}</p>
                    <input
                      type="password"
                      value={password}
                      required
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full h-10 p-2 border border-PEACH_PUFF_COLOR rounded-md bg-transparent"
                    />
                    {errors.password && (
                      <p className="text-red-500 text-sm">{errors.password}</p>
                    )}
                  </div>
                  <button
                    type="submit"
                    className="my-5 px-8 py-3 rounded-md font-semibold hover:bg-red-700 duration-200 bg-FIREBRICK_COLOR text-PEACH_PUFF_COLOR"
                    disabled={loading}
                  >
                    {loading ? "Logging in..." : "Login"}
                  </button>

                  {/* OR Separator */}
                  <div className="flex items-center gap-2 text-PEACH_PUFF_COLOR">
                    <div className="flex-1 h-px bg-PEACH_PUFF_COLOR" />
                    <span>OR</span>
                    <div className="flex-1 h-px bg-PEACH_PUFF_COLOR" />
                  </div>

                  {/* Google Login Button */}
                  <button
                    type="button"
                    onClick={handleGoogleLogin} // or handleGoogleSignup
                    className="my-5 px-8 py-3 rounded-md font-semibold flex items-center justify-center gap-2 bg-white hover:bg-gray-100 duration-200 text-gray-700 border border-gray-300"
                  >
                    <FcGoogle size={24} />
                    Sign in with Google
                  </button>
                </form>

                <p className="text-sm text-PEACH_PUFF_COLOR my-5">
                  {t("noAccount")}{" "}
                  <Link
                    href={`/${locale}/signup`}
                    className="hover:underline text-FIREBRICK_COLOR"
                  >
                    {t("createAccountLink")}
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Login;
