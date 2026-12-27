import { LucideGroceries } from "lucide-react";

function GrocifyLogo({ style = "" }: { style?: string }) {
  return (
    <>
      <svg className="absolute size-0" aria-hidden="true">
        <defs>
          <linearGradient
            id="grocify-gradient"
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#16A34A" />
            <stop offset="45%" stopColor="#65A30D" />
            <stop offset="100%" stopColor="#F97316" />
          </linearGradient>
        </defs>
      </svg>
      <LucideGroceries className={style} />
    </>
  );
}

export default GrocifyLogo;
