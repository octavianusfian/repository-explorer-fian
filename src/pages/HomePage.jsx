import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import { searchRepositories } from "../api/github";
import useDebounce from "../hooks/useDebounce";

const HomePage = () => {
  const [query, setQuery] = useState("");
  const [repositories, setRepositories] = useState([]);
  const debouncedQuery = useDebounce(query, 500);

  useEffect(() => {
    if (!debouncedQuery.trim()) return;

    // fetchRepositories();
  }, [debouncedQuery]);

  async function handleSearch() {
    if (!query.trim()) return;

    const data = await searchRepositories(query);
    setRepositories(data.items);
  }

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-400">
            {/* <Github className="h-4 w-4" />  */}
            GitHub REST API
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Repository Explorer
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base">
            Cari repository publik GitHub, filter hasilnya, lalu buka detail
            repository yang menarik.
          </p>
        </header>

        <section className="rounded-3xl border border-slate-800 bg-slate-900/40 p-4 shadow-2xl shadow-black/10 sm:p-6">
          <SearchBar value={query} onChange={(q) => setQuery(q)} />
          <button
            className="mt-2 py-2 px-4 bg-white text-black rounded-2xl"
            onClick={handleSearch}
          >
            Cari
          </button>
          <div className="mt-4">{/* <Filters /> */}</div>
        </section>
        <section className="mt-8">
          <>
            <div className="mb-4 flex items-center justify-between gap-3">
              <p className="text-sm text-slate-400">
                Menampilkan <strong className="text-slate-200">10</strong> dari
                sekitar <strong className="text-slate-200">50</strong> hasil
              </p>
            </div>

            <div className="space-y-3">{/* <RepositoryList /> */}</div>

            <div className="mt-6">{/* <Pagination /> */}</div>
          </>
        </section>
      </div>
    </main>
  );
};

export default HomePage;
