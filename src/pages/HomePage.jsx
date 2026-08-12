import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import { searchRepositories } from "../api/github";
import useDebounce from "../hooks/useDebounce";
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from "../components/StatusPanel";
import useRepositoryStore from "../store/useRepositoryStore";
import RepositoryCard from "../components/RepositoryCard";
import Filters from "../components/Filters";
import Pagination from "../components/Pagination";

const HomePage = () => {
  const query = useRepositoryStore((state) => state.query);
  const debouncedQuery = useDebounce(query, 500);
  const language = useRepositoryStore((state) => state.language);
  const sort = useRepositoryStore((state) => state.sort);
  const order = useRepositoryStore((state) => state.order);
  const page = useRepositoryStore((state) => state.page);

  const repositories = useRepositoryStore((state) => state.repositories);
  const error = useRepositoryStore((state) => state.error);
  const status = useRepositoryStore((state) => state.status);

  const fetchRepositories = useRepositoryStore(
    (state) => state.fetchRepositories,
  );
  const totalCount = useRepositoryStore((state) => state.totalCount);

  console.log("Repositories in HomePage:", repositories);

  useEffect(() => {
    fetchRepositories(debouncedQuery);
  }, [debouncedQuery, language, sort, order, page, fetchRepositories]);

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
          <SearchBar />

          <div className="mt-4">
            <Filters />
          </div>
        </section>
        <section className="mt-8">
          {!query.trim() && status === "idle" && (
            <div className="rounded-2xl border border-dashed border-slate-800 py-16 text-center text-sm text-slate-500">
              Ketik kata kunci untuk mulai mencari repository.
            </div>
          )}

          {status === "loading" && <LoadingState />}

          {status === "error" && (
            <ErrorState
              message={error}
              onRetry={() => fetchRepositories(debouncedQuery)}
            />
          )}

          {status === "success" && repositories.length === 0 && <EmptyState />}

          {status === "success" && repositories.length > 0 && (
            <>
              <div className="mb-4 flex items-center justify-between gap-3">
                <p className="text-sm text-slate-400">
                  Menampilkan{" "}
                  <strong className="text-slate-200">
                    {repositories.length}
                  </strong>{" "}
                  dari sekitar{" "}
                  <strong className="text-slate-200">
                    {new Intl.NumberFormat("id-ID").format(totalCount)}
                  </strong>{" "}
                  hasil
                </p>
              </div>

              <div className="space-y-3">
                {repositories.map((repository) => (
                  <RepositoryCard key={repository.id} repository={repository} />
                ))}
              </div>

              <div className="mt-6">
                <Pagination />
              </div>
            </>
          )}
        </section>
      </div>
    </main>
  );
};

export default HomePage;
