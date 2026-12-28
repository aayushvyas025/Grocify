import type { AuthFormProps } from "@/types/pages/authPage.type";
import AuthInput from "../helper/AuthInput";

function AuthForm({
  state,
  formData,
  setFormData,
  onSubmit,
  handleAuthState,
}: AuthFormProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-5">
      {state === "register" && (
        <AuthInput
          type="text"
          label="Name"
          value={formData.name ?? ""}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
      )}
    </form>
  );
}

export default AuthForm;
