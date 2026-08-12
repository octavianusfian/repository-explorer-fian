import { AlertCircle, SearchX } from "lucide-react";

export function LoadingState() {
  return (
    <div className="space-y-3" aria-label="Memuat repository">
      {Array.from({ length: 4 }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse rounded-2xl border border-slate-800 bg-slate-900/60 p-5"
        >
          <div className="h-5 w-2/5 rounded bg-slate-800" />
          <div className="mt-3 h-4 w-full rounded bg-slate-800" />
          <div className="mt-2 h-4 w-3/4 rounded bg-slate-800" />
        </div>
      ))}
    </div>
  );
}

export function EmptyState() {
  return (
    <div className="rounded-2xl border border-dashed border-slate-700 py-16 text-center">
      <SearchX className="mx-auto h-10 w-10 text-slate-500" />
      <h2 className="mt-4 font-semibold text-slate-200">
        Repository tidak ditemukan
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        Coba kata kunci atau filter yang berbeda.
      </p>
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="rounded-2xl border border-red-500/20 bg-red-500/5 px-5 py-10 text-center">
      <AlertCircle className="mx-auto h-10 w-10 text-red-400" />
      <h2 className="mt-4 font-semibold text-red-200">Gagal mengambil data</h2>
      <p className="mx-auto mt-2 max-w-xl text-sm text-red-300/70">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-5 rounded-xl bg-red-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-red-300"
      >
        Coba lagi
      </button>
    </div>
  );
}
