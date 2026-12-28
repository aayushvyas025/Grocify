import type { AuthFormProps } from "@/types/pages/authPage.type";
import AuthInput from "../helper/AuthInput";

function AuthForm({
  state,
  formData,
  onSubmit,
  handleAuthState,
}: AuthFormProps) {
  return <form onSubmit={onSubmit} className="space-y-5">
    {state === 'register' && <AuthInput />}
  </form>;
}

export default AuthForm;
