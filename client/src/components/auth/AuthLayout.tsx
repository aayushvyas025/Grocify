import { heroSectionData } from "@/constants/content";
import type { AuthLayoutProps } from "@/types/pages/authPage.type";
import { Link } from "react-router-dom";

function AuthLayout({ children, state }: AuthLayoutProps) {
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
      <div>

      </div>
      {/* Form Header */} 
      <div className="text-center mb-8">
        <Link to={'/'}>
        </Link>
      </div>
      {/* Auth Form */}
      {children}
      </div>
    </div>
  );
}

export default AuthLayout;
