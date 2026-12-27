import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import type { AuthFormData, AuthState } from "../../types/pages/authPage.type";


function AuthForm() {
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

  const handleFormSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    setLoading(true);
    setFormData({ name: "", email: "", password: "" });
    setTimeout(() => (window.location.href = "/"), 1000);
  };

  return <>first</>;
}

export default AuthForm;
