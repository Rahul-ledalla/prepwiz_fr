import { useNavigate } from "react-router-dom";
import AdminPagination from "../../../../../components/common/admin/AdminPagination";

export default function ExamsTable({
  exams,
  page,
  totalPages,
  setPage,
  onEdit,
  onDelete,
}) {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm min-w-[700px]">
          <thead className="bg-gray-50 text-gray-600 border-b border-gray-200">
            <tr>
              <th className="p-3 text-left font-semibold">Exam Name</th>
              <th className="p-3 text-left font-semibold">Code</th>
              <th className="p-3 text-center font-semibold">Actions</th>
            </tr>
          </thead>

          <tbody>
            {exams.map((exam) => (
              <tr
                key={exam._id}
                className="border-t hover:bg-gray-50 cursor-pointer"
                onClick={() => navigate(`/admin/exams/${exam._id}/papers`)}
              >
                <td className="p-3">{exam.name}</td>
                <td className="p-3">{exam.code}</td>

                <td
                  className="p-3 text-center space-x-3"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    onClick={() => onEdit(exam)}
                    className="px-3 py-1.5 text-xs font-medium rounded-md bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => onDelete(exam)}
                    className="px-3 py-1.5 text-xs font-medium rounded-md bg-red-50 text-red-700 hover:bg-red-100 transition"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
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
