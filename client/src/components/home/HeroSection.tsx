import { assets } from "@/constants/content";

function HeroSection() {
  return <section className="relative overflow-hidden min-h-[540px] mb-10 rounded-3xl flex items-center p-2">
    <img src={assets.hero_bg} alt="hero-background" className="absolute inset-0 w-full h-full object-cover" />
    </section>;
}

export default HeroSection;
