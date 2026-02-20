import PaperRow from "./PaperRow";

export default function PapersTable({
  papers,
  page,
  totalPages,
  setPage,
  onEdit,
  onDelete,
  refresh,
}) {
  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-gray-100 text-gray-600">
          <tr>
            <th className="p-3 text-left">Paper Name</th>
            <th className="p-3 text-left">Code</th>
            <th className="p-3 text-center">Sections</th>
          </tr>
        </thead>

        <tbody>
          {papers.length === 0 ? (
            <tr>
              <td colSpan="3" className="p-4 text-center text-gray-500">
                No papers found
              </td>
            </tr>
          ) : (
            papers.map((paper) => (
              <PaperRow
                key={paper._id}
                paper={paper}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))
          )}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="flex justify-between items-center p-4 border-t">
        <span className="text-sm text-gray-500">
          Page {page} of {totalPages}
        </span>

        <div className="flex gap-2">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
          >
            Prev
          </button>

          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
