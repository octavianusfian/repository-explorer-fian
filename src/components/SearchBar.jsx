export default function SearchBar({ value, onChange }) {
  return (
    <input
      type="search"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder="Cari repository..."
      className="w-full rounded-xl border p-3"
    />
  );
}
