import { TruckIcon, XIcon, ZapIcon } from "lucide-react";
import { useState } from "react";

function Banner() {
  const [showBanner, setShowBanner] = useState(
    () => sessionStorage.getItem("banner_dismissed") !== "true",
  );

  const handleRemoveBanner = () => {
    setShowBanner(false);
    sessionStorage.setItem("banner_dismissed", "true");
  };

  return (
    <>
      {showBanner && (
        <div className="bg-linear-to-r from-app-green via-emerald-800 to-app-green text-xs text-white sm:text-sm relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex-center gap-6">
            <div className="flex-center gap-2">

            <TruckIcon className="size-5 fill-blue-600 text-blue-500 shrink-0" /> 
            <span className="font-medium">Free delivery on all orders above ₹500!.</span>
            </div>
            <span className="hidden sm:inline text-white/40">|</span> 
            <div className="hidden sm:flex items-center gap-2">
                <ZapIcon className="size-5 fill-yellow-400 text-yellow-400 shrink-0" /> 
                <span className="font-medium">Fresh from Farms, Straight to Your Home!</span>
            </div>
          </div>
          <button
            onClick={handleRemoveBanner}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1 hover:bg-white/10 rounded-full transition-colors"
          >
            <XIcon className="size-3.5" />
          </button>
        </div>
      )}
    </>
  );
}

export default Banner;
