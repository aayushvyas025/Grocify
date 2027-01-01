import type { ChangeEvent, Dispatch, SetStateAction, SubmitEvent } from "react";

export type User = {
  name: string;
  email: string;
  isAdmin: boolean;
};

export type SearchBarProps = {
  search: string;
  handleUserSearch: (e: ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: (e: SubmitEvent<HTMLFormElement>) => void;
};

export type NavUserActionsProps = {
  cartCount: number;
  handleCartDisplay: () => void;
  user: User;
  userMenuOpen: boolean;
  handleUserMenu: Dispatch<SetStateAction<boolean>>;
};

export type UserMenuDropdownProps = {
  user: User | null;
  handleCloseMenu: () => void;
  handleLogout: () => void;
};
