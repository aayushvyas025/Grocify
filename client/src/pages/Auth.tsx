import React, { useState, Suspense } from "react";
import { useSearchParams } from "react-router-dom";
import AuthForm from "@/components/auth/AuthForm";
import AuthLayout from "@/components/auth/AuthLayout";
import type { AuthFormData, AuthState } from "@/types/pages/authPage.type";

function Auth() {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlState = searchParams.get("state");
  const [formState, setFormState] = useState<AuthState>(
    urlState === "login" ? "login" : "register",
  );
  const [formData, setFormData] = useState<AuthFormData>({
    name: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const handleFormSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setFormData({ name: "", email: "", password: "" });
    setTimeout(() => (window.location.href = "/"), 1000);
  };

  const handleAuthState = () => {
    const nextState = formState === "login" ? "register" : "login";
    setFormState(nextState);
    setSearchParams({ state: nextState });
  };

  return (
    <Suspense>
      <AuthLayout state={formState} handleAuthState={handleAuthState}>
        <AuthForm
          state={formState}
          formData={formData}
          onSubmit={handleFormSubmit}
          setFormData={setFormData}
          handleAuthState={handleAuthState}
        />
      </AuthLayout>
    </Suspense>
  );
}

export default Auth;
