import type { AuthFormProps } from "@/types/pages/authPage.type";
import AuthInput from "../helper/AuthInput";
import { Loader2Icon, LockIcon, Mail, UserIcon } from "lucide-react";

function AuthForm({
  state,
  formData,
  setFormData,
  onSubmit,
  loading,
}: AuthFormProps) {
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
        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
        required={true}
        placeholder="********"
        icon={LockIcon}
      />
      <button
        type="submit"
        className="flex-center bg-green-950 text-white rounded-xl hover:bg-green-900 transition-colors py-3 flex gap-2 justify-center w-full mt-5 disabled:opacity-50"
        disabled={loading}
      >
        {loading && (
          <>
            <Loader2Icon className="animate-spin size-6" />
            <span>{state === "login" ? "Logging...." : "Signing up..."} </span>
          </>
        )}
        {!loading && (state === "login" ? "Sign In" : "Sign Up")}
      </button>
    </form>
  );
}

export default AuthForm;
