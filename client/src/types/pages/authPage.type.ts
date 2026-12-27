export type AuthState = "login" | "register";

export type AuthFormData = {
  name?: string;
  email: string;
  password: string;
};
