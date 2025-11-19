"use client";

import React, { useState } from "react";
import { registerUser, loginWithGoogle } from "@/services/authService";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { setAuthenticated } from "@/redux/features/auth/authSlice";
import { useTranslations, useLocale } from "next-intl";
import { toast } from "react-toastify";
import Link from "next/link";
import { FcGoogle } from "react-icons/fc";
import Head from "next/head";
import { trackSignUp } from "@/lib/analytics";

/**
 * Sign Up Component
 *
 * GA4 Tracking:
 * - sign_up event: Tracks successful user registration
 * - method: 'email' or 'google'
 * - Helps measure user acquisition and growth
 */
const SignUp = () => {
  const [name, setName] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();
  const dispatch = useDispatch();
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
  const validateForm = () => {
    if (!email) {
      toast.error("Email is required.");
      return false;
    }
    if (
      !password ||
      password.length < 6 ||
      !/[a-zA-Z]/.test(password) ||
      !/\d/.test(password)
    ) {
      toast.error(
        "Password must be at least 6 characters and contain both letters and numbers."
      );
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setLoading(true);

    try {
      const user = await registerUser(email, password, name, photoURL);
      dispatch(setAuthenticated(true));

      // Track sign up in GA4
      trackSignUp({
        method: 'email',
        user_id: user?.uid,
      });

      console.log('[Sign Up] GA4 sign_up event tracked:', {
        method: 'email',
        user_id: user?.uid,
      });

      toast.success("Registered Succesfully!");
      router.push(`/${locale}/user/dashboard`);
    } catch (error: any) {
      console.error(error);
      toast.error(
        error.message == "Firebase: Error (auth/email-already-in-use)."
          ? "Already registered using the given email"
          : error.message
      );
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    try {
      const user = await loginWithGoogle();
      dispatch(setAuthenticated(true));

      // Track Google sign up in GA4
      trackSignUp({
        method: 'google',
        user_id: user?.uid,
      });

      console.log('[Sign Up] GA4 sign_up event tracked:', {
        method: 'google',
        user_id: user?.uid,
      });

      toast.success("Signed up with Google!");
      router.push(`/${locale}/user/dashboard`);
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || "Google signup failed");
    }
  };

  return (
    <>
      <Head>
        <meta name="robots" content="noindex, nofollow" />
        <meta name="googlebot" content="noindex, nofollow" />
        <link
          rel="canonical"
          href={`https://www.chinavehiclehistory.com/${locale}/signup`}
        />
        {/* Hreflang tags for all supported locales, including self-referencing */}
        {supportedLocales.map((lang) => (
          <link
            key={lang}
            rel="alternate"
            hrefLang={lang}
            href={`https://www.chinavehiclehistory.com/${lang}/signup`}
          />
        ))}
        {/* x-default tag for fallback */}
        <link
          rel="alternate"
          hrefLang="x-default"
          href={`https://www.chinavehiclehistory.com/en/signup`} // Default to English
        />
      </Head>
      <main className="w-full h-full">
        <section className="w-full h-full">
          <div className="w-full h-full bg-SPICED_CLAY_COLOR">
            <div className="w-full h-full max-w-[1400px] mx-auto">
              <div className="min-h-screen flex flex-col justify-center items-center p-5">
                <h1 className="text-4xl font-semibold my-5 text-PEACH_PUFF_COLOR">
                  Signup
                </h1>

                <form
                  onSubmit={handleSubmit}
                  className="w-full md:w-[500px] flex flex-col gap-8"
                >
                  {/* Name */}
                  <div className="flex flex-col gap-2 text-PEACH_PUFF_COLOR">
                    <p>Name</p>
                    <input
                      type="text"
                      value={name}
                      required
                      onChange={(e) => setName(e.target.value)}
                      className="w-full h-10 p-2 border border-PEACH_PUFF_COLOR rounded-md bg-transparent"
                    />
                  </div>

                  {/* Email */}
                  <div className="flex flex-col gap-2 text-PEACH_PUFF_COLOR">
                    <p>Email</p>
                    <input
                      type="email"
                      value={email}
                      required
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full h-10 p-2 border border-PEACH_PUFF_COLOR rounded-md bg-transparent"
                    />
                  </div>

                  {/* Password */}
                  <div className="flex flex-col gap-2 text-PEACH_PUFF_COLOR">
                    <p>Password</p>
                    <input
                      type="password"
                      value={password}
                      required
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full h-10 p-2 border border-PEACH_PUFF_COLOR rounded-md bg-transparent"
                    />
                  </div>

                  {/* Photo URL */}
                  <div className="flex flex-col gap-2 text-PEACH_PUFF_COLOR">
                    <p>Photo URL</p>
                    <input
                      type="text"
                      value={photoURL}
                      onChange={(e) => setPhotoURL(e.target.value)}
                      className="w-full h-10 p-2 border border-PEACH_PUFF_COLOR rounded-md bg-transparent"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="my-5 px-8 py-3 rounded-md font-semibold hover:bg-red-700 duration-200 bg-FIREBRICK_COLOR text-PEACH_PUFF_COLOR"
                    disabled={loading}
                  >
                    {loading ? "Creating..." : "Signup"}
                  </button>

                  {/* OR Separator */}
                  <div className="flex items-center gap-2 text-PEACH_PUFF_COLOR">
                    <div className="flex-1 h-px bg-PEACH_PUFF_COLOR" />
                    <span>OR</span>
                    <div className="flex-1 h-px bg-PEACH_PUFF_COLOR" />
                  </div>

                  {/* Google Sign Up Button */}
                  <button
                    type="button"
                    onClick={handleGoogleSignup} // or handleGoogleSignup
                    className="my-5 px-8 py-3 rounded-md font-semibold flex items-center justify-center gap-2 bg-white hover:bg-gray-100 duration-200 text-gray-700 border border-gray-300"
                  >
                    <FcGoogle size={24} />
                    Sign up with Google
                  </button>
                </form>

                <p className="text-sm text-PEACH_PUFF_COLOR my-5">
                  Already have an account?{" "}
                  <Link
                    href={`/${locale}/login`}
                    className="hover:underline text-FIREBRICK_COLOR"
                  >
                    Click here to login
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

export default SignUp;
