import {
  ArrowLeft,
  CircleDot,
  ExternalLink,
  Eye,
  GitFork,
  Scale,
  Star,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getRepository } from "../api/github";

function formatNumber(value) {
  return new Intl.NumberFormat("id-ID").format(value ?? 0);
}

function StatCard({ icon: Icon, label, value }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
      <Icon className="h-5 w-5 text-slate-400" />
      <p className="mt-3 text-2xl font-bold text-white">
        {formatNumber(value)}
      </p>
      <p className="mt-1 text-xs text-slate-500">{label}</p>
    </div>
  );
}

export default function RepositoryDetailPage() {
  const { owner, repo } = useParams();
  const [repository, setRepository] = useState(null);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadRepository() {
      setStatus("loading");
      setError("");

      try {
        const data = await getRepository(owner, repo, controller.signal);
        setRepository(data);
        setStatus("success");
      } catch (err) {
        if (err.name === "AbortError") return;
        setError(err.message);
        setStatus("error");
      }
    }

    loadRepository();
    return () => controller.abort();
  }, [owner, repo]);

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" /> Kembali ke pencarian
        </Link>

        {status === "loading" && (
          <div className="mt-8 animate-pulse rounded-3xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8">
            <div className="h-8 w-1/2 rounded bg-slate-800" />
            <div className="mt-5 h-4 w-full rounded bg-slate-800" />
            <div className="mt-2 h-4 w-3/4 rounded bg-slate-800" />
          </div>
        )}

        {status === "error" && (
          <div className="mt-8 rounded-3xl border border-red-500/20 bg-red-500/5 p-8 text-center">
            <h1 className="text-xl font-bold text-red-200">
              Detail repository gagal dimuat
            </h1>
            <p className="mt-2 text-sm text-red-300/70">{error}</p>
          </div>
        )}

        {status === "success" && repository && (
          <>
            <section className="mt-8 rounded-3xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex min-w-0 items-start gap-4">
                  <img
                    src={repository.owner.avatar_url}
                    alt={`Avatar ${repository.owner.login}`}
                    className="h-14 w-14 rounded-2xl border border-slate-700"
                  />
                  <div className="min-w-0">
                    <p className="text-sm text-slate-500">
                      {repository.owner.login}
                    </p>
                    <h1 className="mt-1 break-words text-2xl font-bold text-white sm:text-3xl">
                      {repository.name}
                    </h1>
                  </div>
                </div>

                <a
                  href={repository.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
                >
                  Buka di GitHub <ExternalLink className="h-4 w-4" />
                </a>
              </div>

              <p className="mt-6 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
                {repository.description ||
                  "Repository ini tidak memiliki deskripsi."}
              </p>

              <div className="mt-6 flex flex-wrap gap-2 text-xs">
                {repository.language && (
                  <span className="rounded-full bg-blue-500/10 px-3 py-1.5 text-blue-300">
                    {repository.language}
                  </span>
                )}
                {repository.license?.spdx_id &&
                  repository.license.spdx_id !== "NOASSERTION" && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-800 px-3 py-1.5 text-slate-300">
                      <Scale className="h-3.5 w-3.5" />{" "}
                      {repository.license.spdx_id}
                    </span>
                  )}
                <span className="rounded-full bg-slate-800 px-3 py-1.5 text-slate-300">
                  Default branch: {repository.default_branch}
                </span>
              </div>
            </section>

            <section className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
              <StatCard
                icon={Star}
                label="Stars"
                value={repository.stargazers_count}
              />
              <StatCard
                icon={GitFork}
                label="Forks"
                value={repository.forks_count}
              />
              <StatCard
                icon={Eye}
                label="Watchers"
                value={
                  repository.subscribers_count ?? repository.watchers_count
                }
              />
              <StatCard
                icon={CircleDot}
                label="Open issues"
                value={repository.open_issues_count}
              />
            </section>

            <section className="mt-4 rounded-3xl border border-slate-800 bg-slate-900/60 p-6">
              <h2 className="font-semibold text-white">Informasi tambahan</h2>
              <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-slate-500">Dibuat</dt>
                  <dd className="mt-1 text-slate-200">
                    {new Date(repository.created_at).toLocaleString("id-ID")}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Terakhir diperbarui</dt>
                  <dd className="mt-1 text-slate-200">
                    {new Date(repository.updated_at).toLocaleString("id-ID")}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Visibility</dt>
                  <dd className="mt-1 capitalize text-slate-200">
                    {repository.visibility}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Ukuran</dt>
                  <dd className="mt-1 text-slate-200">
                    {formatNumber(repository.size)} KB
                  </dd>
                </div>
              </dl>
            </section>
          </>
        )}
      </div>
    </main>
  );
}
