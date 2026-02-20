export default function AdminPagination({
  page,
  totalPages,
  onPrev,
  onNext,
  className = "",
}) {
  return (
    <div
      className={`flex justify-between items-center p-4 border-t border-gray-200 bg-gray-50 ${className}`}
    >
      <span className="text-sm text-gray-600">
        Page <span className="font-semibold">{page}</span> of{" "}
        <span className="font-semibold">{totalPages}</span>
      </span>

      <div className="flex gap-2">
        <button
          disabled={page === 1}
          onClick={onPrev}
          className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed transition"
        >
          Prev
        </button>

        <button
          disabled={page === totalPages}
          onClick={onNext}
          className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed transition"
        >
          Next
        </button>
      </div>
    </div>
  );
}
