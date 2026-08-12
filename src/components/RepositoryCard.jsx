import { GitFork, Star } from "lucide-react";
import { Link } from "react-router-dom";

function compactNumber(value) {
  return new Intl.NumberFormat("id-ID", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}

export default function RepositoryCard({ repository }) {
  console.log("RepositoryCard received repository:", repository);
  return (
    <article className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 transition hover:-translate-y-0.5 hover:border-slate-700 hover:bg-slate-900">
      <div className="flex items-start gap-4">
        <img
          src={repository.owner.avatar_url}
          alt={`Avatar ${repository.owner.login}`}
          className="h-11 w-11 shrink-0 rounded-xl border border-slate-700 object-cover"
          loading="lazy"
        />

        <div className="min-w-0 flex-1">
          <Link
            to={`/repository/${repository.owner.login}/${repository.name}`}
            className="break-words text-base font-semibold text-blue-400 transition hover:text-blue-300 sm:text-lg"
          >
            {repository.full_name}
          </Link>

          <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-400">
            {repository.description ||
              "Repository ini tidak memiliki deskripsi."}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-400">
            {repository.language && (
              <span className="rounded-full bg-slate-800 px-2.5 py-1 text-slate-300">
                {repository.language}
              </span>
            )}

            <span className="inline-flex items-center gap-1.5">
              <Star className="h-4 w-4" />{" "}
              {compactNumber(repository.stargazers_count)}
            </span>

            <span className="inline-flex items-center gap-1.5">
              <GitFork className="h-4 w-4" />{" "}
              {compactNumber(repository.forks_count)}
            </span>

            <span>
              Diperbarui{" "}
              {new Date(repository.updated_at).toLocaleDateString("id-ID")}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
