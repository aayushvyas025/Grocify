import { assets } from "@/constants/content";

function GrocifyLogo({ style = "" }: { style?: string }) {
  return (
    <img
      src={assets.logo_one}
      alt="Grocify"
      className={style}
      loading="eager"
    />
  );
}

export default GrocifyLogo;
