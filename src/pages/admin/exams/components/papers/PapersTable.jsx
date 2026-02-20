import PaperRow from "./PaperRow";
import AdminPagination from "../../../../../components/common/admin/AdminPagination";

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
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm min-w-[760px]">
          <thead className="bg-gray-50 text-gray-600 border-b border-gray-200">
            <tr>
              <th className="p-3 text-left font-semibold">Paper Name</th>
              <th className="p-3 text-left font-semibold">Code</th>
              <th className="p-3 text-center font-semibold">Sections</th>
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
      </div>

      <AdminPagination
        page={page}
        totalPages={totalPages}
        onPrev={() => setPage(page - 1)}
        onNext={() => setPage(page + 1)}
      />
    </div>
  );
}
