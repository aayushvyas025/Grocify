import type { LucideIcon } from "lucide-react";
import type {
  ReactElement,
  SubmitEventHandler,
  HTMLElementType,
  ChangeEvent,
} from "react";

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
  onSubmit: SubmitEventHandler<HTMLFormElement>;
  handleAuthState: () => void;
};

export type AuthInputProps = {
  type: HTMLElementType;
  label: string;
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  placeholder?: string;
  icon?: LucideIcon;
};
