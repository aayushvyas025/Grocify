import type { AuthInputProps } from "@/types/pages/authPage.type";
import { CodeXml } from "lucide-react";

function AuthInput({
  type,
  label="",
  value,
  onChange,
  required,
  placeholder,
  icon: Icon = CodeXml,
}: AuthInputProps) {
  return (
    <label
      htmlFor={label.toLocaleLowerCase()}
      className="text-sm flex flex-col gap-1"
    >
      {label}
      <div className="relative">
        <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 size-5 text-app-text-light" />
        <input
          id={label.toLocaleLowerCase()}
          type={type}
          value={value}
          onChange={onChange}
          required={required}
          placeholder={placeholder}
          className="w-full pl-11 pr-4 py-3 text-sm bg-white rounded-xl border not-focus:border-app-border transition-all"
        />
      </div>
    </label>
  );
}

export default AuthInput;
