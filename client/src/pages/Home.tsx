import HeroSection from "@/components/home/HeroSection";
import { Suspense } from "react";

function Home() {
  return <Suspense>
    <HeroSection />
  </Suspense>;
}

export default Home;
