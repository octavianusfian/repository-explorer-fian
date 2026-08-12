import { create } from "zustand";
import { searchRepositories } from "../api/github";

const initialSearchState = {
  repositories: [],
  totalCount: 0,
  status: "idle",
  error: "",
};
let activeController = null;

const useRepositoryStore = create((set) => ({
  query: "",
  language: "",
  sort: "stars",
  order: "desc",
  page: 1,
  perPage: 10,
  ...initialSearchState,

  setQuery: (query) =>
    set({
      query,
    }),

  setRepositories: (repositories) =>
    set({
      repositories,
    }),

  fetchRepositories: async (debouncedQuery) => {
    if (!debouncedQuery.trim()) {
      activeController?.abort();
      set(initialSearchState);
      return;
    }

    activeController?.abort();
    activeController = new AbortController();

    set({ status: "loading", error: "" });


    console.log("Debounced Query in Store:", debouncedQuery);

    try {
      const data = await searchRepositories({
        query: debouncedQuery,
        signal: activeController.signal,
      });

      set({
        repositories: data.items ?? [],
        totalCount: data.total_count ?? 0,
        status: "success",
      });
    } catch (error) {
      if (error.name === "AbortError") return;
      set({
        repositories: [],
        totalCount: 0,
        status: "error",
        error: error.message,
      });
    }
  },
}));

export default useRepositoryStore;
