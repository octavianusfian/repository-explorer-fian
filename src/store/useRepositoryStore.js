import { create } from "zustand";
import { searchRepositories } from "../api/github";

const initialSearchState = {
  repositories: [],
  totalCount: 0,
  status: "idle",
  error: "",
};
let activeController = null;

const useRepositoryStore = create((set, get) => ({
  query: "",
  language: "",
  sort: "stars",
  order: "desc",
  page: 1,
  perPage: 10,
  ...initialSearchState,

  setQuery: (query) => set({ query, page: 1 }),
  setLanguage: (language) => set({ language, page: 1 }),
  setSort: (sort) => set({ sort, page: 1 }),
  setOrder: (order) => set({ order, page: 1 }),
  setPage: (page) => set({ page }),

  clearSearch: () => {
    activeController?.abort();
    activeController = null;
    set({
      query: "",
      page: 1,
      ...initialSearchState,
    });
  },

  fetchRepositories: async (debouncedQuery) => {
    if (!debouncedQuery.trim()) {
      activeController?.abort();
      set(initialSearchState);
      return;
    }

    activeController?.abort();
    activeController = new AbortController();

    const { language, sort, order, page, perPage } = get();
    set({ status: "loading", error: "" });

    console.log("Debounced Query in Store:", debouncedQuery);

    try {
      const data = await searchRepositories({
        query: debouncedQuery,
        signal: activeController.signal,
        language,
        sort,
        order,
        page,
        perPage,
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
