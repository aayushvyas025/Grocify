import type { SearchBarProps } from "@/types/layout/layout.type";
import { SearchIcon } from "lucide-react";


function SearchBar({ search, handleUserSearch, handleSubmit }: SearchBarProps) {
  return (
    <form className="hidden sm:flex flex-1 max-w-sm text-xs sm:text-sm" onSubmit={handleSubmit}>
      <div className="relative w-full">
        <SearchIcon className="absolute left-2.5 top-1/2 -translate-y-1/2 size-5 text-zinc-500" />
        <input
          type="text"
          placeholder="Search for groceries..."
          value={search}
          onChange={handleUserSearch}
          className="w-full pl-8 p-2 bg-orange-50 rounded-lg ring ring-app-orange/15 focus:ring-app-orange/30"
        />
      </div>
    </form>
  );
}

export default SearchBar;
