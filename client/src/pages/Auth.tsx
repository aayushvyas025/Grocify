import AuthForm from "@/components/auth/AuthForm";
import AuthLayout from "@/components/auth/AuthLayout";
import { Suspense } from "react";

function Auth() {
  return (
    <Suspense>
      <AuthLayout>
        <AuthForm />
      </AuthLayout>
    </Suspense>
  );
}

export default Auth;
