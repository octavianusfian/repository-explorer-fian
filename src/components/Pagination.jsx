import { ChevronLeft, ChevronRight } from "lucide-react";
import useRepositoryStore from "../store/useRepositoryStore";

export default function Pagination() {
  const page = useRepositoryStore((state) => state.page);
  const perPage = useRepositoryStore((state) => state.perPage);
  const totalCount = useRepositoryStore((state) => state.totalCount);
  const setPage = useRepositoryStore((state) => state.setPage);

  const totalPages = Math.min(Math.ceil(totalCount / perPage), 100);

  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-between gap-4 border-t border-slate-800 pt-5">
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => setPage(page - 1)}
        className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-3 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronLeft className="h-4 w-4" /> Sebelumnya
      </button>

      <span className="text-center text-sm text-slate-400">
        Halaman <strong className="text-slate-200">{page}</strong> dari{" "}
        {totalPages}
      </span>

      <button
        type="button"
        disabled={page >= totalPages}
        onClick={() => setPage(page + 1)}
        className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-3 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Berikutnya <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}
