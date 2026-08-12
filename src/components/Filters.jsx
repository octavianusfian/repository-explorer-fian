import useRepositoryStore from "../store/useRepositoryStore";

const languages = [
  ["", "Semua bahasa"],
  ["JavaScript", "JavaScript"],
  ["TypeScript", "TypeScript"],
  ["Python", "Python"],
  ["Java", "Java"],
  ["Go", "Go"],
  ["PHP", "PHP"],
  ["C#", "C#"],
];

export default function Filters() {
  const language = useRepositoryStore((state) => state.language);
  const sort = useRepositoryStore((state) => state.sort);
  const order = useRepositoryStore((state) => state.order);
  const setLanguage = useRepositoryStore((state) => state.setLanguage);
  const setSort = useRepositoryStore((state) => state.setSort);
  const setOrder = useRepositoryStore((state) => state.setOrder);

  const selectClass =
    "rounded-xl border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm text-slate-200 outline-none transition focus:border-blue-500";

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-400">
        Bahasa
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className={selectClass}
        >
          {languages.map(([value, label]) => (
            <option key={label} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-400">
        Urutkan
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className={selectClass}
        >
          <option value="stars">Bintang</option>
          <option value="updated">Terakhir diperbarui</option>
          <option value="forks">Fork</option>
        </select>
      </label>

      <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-400">
        Arah
        <select
          value={order}
          onChange={(e) => setOrder(e.target.value)}
          className={selectClass}
        >
          <option value="desc">Tertinggi / terbaru</option>
          <option value="asc">Terendah / terlama</option>
        </select>
      </label>
    </div>
  );
}
