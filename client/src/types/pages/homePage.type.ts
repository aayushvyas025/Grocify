import type { ChangeEvent, Dispatch, SetStateAction } from "react";

export type User = {
  name: string;
  email: string; 
  isAdmin:boolean;
};

export type SearchBarProps = {
  search: string;
  handleUserSearch: (e: ChangeEvent<HTMLInputElement>) => void;
};

export type NavUserActionsProps = {
  cartCount: number;
  handleCartDisplay: () => void;
  user: User;
  userMenuOpen:boolean;
  handleCloseUserMenu:Dispatch<SetStateAction<boolean>>
};

export type UserMenuDropdownProps = {
    user:User;
    handleCloseMenu:() => void
}