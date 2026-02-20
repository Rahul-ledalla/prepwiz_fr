export default function AdminSearchInput({
  label = "Search",
  placeholder = "Search...",
  value,
  onChange,
  widthClass = "w-72",
}) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
        {label}
      </span>
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`border border-gray-300 p-2 rounded-lg ${widthClass} focus:outline-none focus:ring-2 focus:ring-blue-500`}
      />
    </label>
  );
}
