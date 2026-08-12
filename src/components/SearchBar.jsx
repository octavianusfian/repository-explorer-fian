import { Search, X } from "lucide-react";
import useRepositoryStore from "../store/useRepositoryStore";

export default function SearchBar() {
  const query = useRepositoryStore((state) => state.query);
  const setQuery = useRepositoryStore((state) => state.setQuery);
  const clearSearch = useRepositoryStore((state) => state.clearSearch);
  return (
    <div className="relative">
      <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Cari repository, mis. react dashboard"
        aria-label="Cari repository GitHub"
        className="w-full rounded-2xl border border-slate-700 bg-slate-900 py-3.5 pl-12 pr-12 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 sm:text-base"
      />

      {query && (
        <button
          type="button"
          onClick={clearSearch}
          aria-label="Hapus pencarian"
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-slate-400 transition hover:bg-slate-800 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
