import type { LucideIcon } from "lucide-react";
import type {
  ReactElement,
  SubmitEventHandler,
  ChangeEvent,
  SetStateAction,
  Dispatch,
  HTMLInputTypeAttribute,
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
  setFormData:Dispatch<SetStateAction<AuthFormData>>
  onSubmit: SubmitEventHandler<HTMLFormElement>;
  handleAuthState: () => void;
};

export type AuthInputProps = {
  type:HTMLInputTypeAttribute;
  label: string;
  value: string ;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  placeholder?: string;
  icon?: LucideIcon;
};
