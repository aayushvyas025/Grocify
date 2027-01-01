import { assets, heroSectionData } from "@/constants/content";
import { ArrowRightIcon, LeafIcon } from "lucide-react";
import { Link } from "react-router-dom";
import SectionChip from "../helper/SectionChip";

function HeroSection() {
 export const  heroSecBtn = [
    {id:1, text:'Shop Now', style:''}
  ]
  return (
    <section className="relative overflow-hidden min-h-[540px] mb-10 rounded-3xl flex items-center p-2">
      <img
        src={assets.hero_bg}
        alt="hero-background"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-r from-app-green via-app-green/65 to-transparent" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="max-w-xl xl:pl-10">
          <SectionChip
            icon={LeafIcon}
            style="text-orange-300 bg-orange-300/10"
            text="Farm-Fresh and Organic"
          />
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white leading-tight mb-5">
            Freshness for your home,{" "}
            <span className="text-orange-300">every single day</span>.
          </h1>
          <p className="text-base text-white/70 leading-relaxed mb-8 max-w-md">
            {heroSectionData.description}
          </p>
          <div>
            <Link
              to={"/products"}
              className="px-7 py-3 bg-orange-400 text-white font-semibold rounded-full hover:bg-orange-500 transition-all flex-center gap-2 active:scale-[0.98]"
            >
              Shop Now <ArrowRightIcon className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
