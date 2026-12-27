import { assets, heroSectionData } from "@/constants/content";
import type { AuthLayoutProps } from "@/types/pages/authPage.type";
import { Link } from "react-router-dom";
import GrocifyLogo from "../helper/GrocifyLogo";

function AuthLayout({
  children,
  state,
  handleFormStateChange,
}: AuthLayoutProps) {
  return (
    <div className="min-h-screen flex">
      {/* Left Side */}
      <div className="hidden lg:flex lg:w-1/2 bg-app-green relative items-center justify-center">
        <img
          src={heroSectionData.hero_image}
          alt="background image"
          className="absolute inset-0 object-cover h-full bg-center opacity-10"
        />
        <div className="relative text-center px-12">
          <h2 className="text-4xl font-semibold text-white mb-4">
            {" "}
            {`Welcome ${state === "login" ? "back" : ""} to Grocify`}
          </h2>
          <p className="text-white/60 font-serif text-xl max-w-sm mx-auto tracking-wider">
            Fresh groceries and organic produce, delivered to your doorstep
          </p>
        </div>
      </div>
      {/* Right Side */}
      <div className="flex-1 flex-center px-4 py-12 bg-app-cream">
        <div className="w-full max-w-md">
          {/* Form Header */}
          <div className="text-center mb-8">
            <Link
              to={"/"}
              className="inline-flex items-center gap-1 mb-6 group"
            >
              <GrocifyLogo style="size-10 sm:size-11 lg:size-12 shrink-0 [stroke:url(#grocify-gradient)] transition-transform duration-300  group-hover:scale-110" />
              <img
                src={assets.logo_two}
                alt="Grocify"
                className="w-28 sm:w-32 lg:w-36 h-auto object-contain"
              />
            </Link>
            <h1 className="text-2xl font-semibold text-app-green">
              {state === "login" ? "Sign in to your" : "Signup for an"} account
            </h1>
            <p>
              {state === "login" ? "Don't have " : "Already have"} an account ?
              <button
                className="text-orange-500 ml-1"
                onClick={() =>
                  handleFormStateChange(
                    state === "login" ? "register" : "login",
                  )
                }
              >
                {state === "login" ? "Create One" : "Sign-in"}
              </button>
            </p>
          </div>
        </div>
        {/* Auth Form */}
        {children}
      </div>
    </div>
  );
}

export default AuthLayout;
