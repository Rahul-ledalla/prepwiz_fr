export default function AdminFiltersCard({ children }) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm">
      <div className="flex flex-wrap items-end gap-3">{children}</div>
    </div>
  );
}
