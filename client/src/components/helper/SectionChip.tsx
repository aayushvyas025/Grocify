import type { SectionChipsProps } from "@/types/pages/homePage.type";
import { CodeXml } from "lucide-react";

function SectionChip({
  text,
  style,
  icon: Icon = CodeXml,
}: SectionChipsProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold ${style} rounded-full mb-5`}
    >
      <Icon className="size-3" /> {text}
    </span>
  );
}

export default SectionChip;
