import type { AuthFormProps } from "@/types/pages/authPage.type";
import AuthInput from "../helper/AuthInput";
import { Mail, UserIcon } from "lucide-react";

function AuthForm({ state, formData, setFormData, onSubmit }: AuthFormProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      {state === "register" && (
        <AuthInput
          type="text"
          label="Name"
          value={formData.name ?? ""}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required={true}
          placeholder="Your Name"
          icon={UserIcon}
        />
      )}
      <AuthInput
        type="email"
        label="Email"
        value={formData.email ?? ""}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        required={true}
        placeholder="you@example.com"
        icon={Mail}
      />
      <AuthInput
        type="password"
        label="Password"
        value={formData.password ?? ""}
      />
    </form>
  );
}

export default AuthForm;
