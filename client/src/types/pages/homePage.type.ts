import type { ChangeEvent } from "react";

export type SearchBarProps = {
  search: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
};
