import { SearchIcon } from "lucide-react";

function SearchBar({ search, onChange }: SearchBarProps) {
  return (
    <form className="hidden sm:flex flex-1 max-w-sm text-xs sm:text-sm">
      <div className="relative w-full">
        <SearchIcon className="absolute left-2.5 top-1/2 -translate-y-1/2 size-5 text-zinc-500" />
        <input
          type="text"
          placeholder="Search for groceries..."
          value={search}
          onChange={onChange}
        />
      </div>
    </form>
  );
}

export default SearchBar;
