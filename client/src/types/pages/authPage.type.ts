import type { ReactElement } from "react";

export type AuthState = "login" | "register";

export type AuthFormData = {
  name?: string;
  email: string;
  password: string;
};

export type AuthLayoutProps = {
  children: ReactElement;
  state: string;
  handleAuthState: () => void;
};

export type AuthFormProps = {
  state: AuthState;
  formData: AuthFormData;
};
