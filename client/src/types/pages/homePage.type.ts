import type { ChangeEvent } from "react";

export type SearchBarProps = {
  search: string;
  handleUserSearch: (e: ChangeEvent<HTMLInputElement>) => void;
};
