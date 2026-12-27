import { useRef } from "react";

interface SearchBarProps {
  setSearchText: (value: string) => void;
}

const SearchBar = ({ setSearchText }: SearchBarProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSearch = () => {
    setSearchText(inputRef.current?.value ?? "");
  };

  return (
    <div className="mx-auto flex w-full max-w-6xl justify-end px-4 py-1">
      <div className="flex w-full max-w-md items-center gap-2">
        <input
          ref={inputRef}
          type="text"
          placeholder="Search users..."
          className="w-full rounded-full border border-zinc-300 bg-white px-4 py-2 text-sm text-zinc-900 placeholder-zinc-400 shadow-sm transition focus:border-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900/15"
        />
        <button
          type="button"
          onClick={handleSearch}
          className="shrink-0 rounded-full bg-zinc-900 px-5 py-2 text-sm font-medium text-white transition-transform duration-200 hover:scale-105 hover:bg-zinc-800 active:scale-95"
        >
          Search
        </button>
      </div>
    </div>
  );
};

export default SearchBar;
