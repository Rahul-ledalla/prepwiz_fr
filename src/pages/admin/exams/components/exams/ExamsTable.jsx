import { useNavigate } from "react-router-dom";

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
    <div className="bg-white rounded-xl shadow overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-gray-100 text-gray-600">
          <tr>
            <th className="p-3 text-left">Exam Name</th>
            <th className="p-3 text-left">Code</th>
            <th className="p-3 text-center">Actions</th>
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
                  className="text-yellow-600"
                >
                  ✏
                </button>

                <button onClick={() => onDelete(exam)} className="text-red-600">
                  🗑
                </button>
              </td>
            </tr>
          ))}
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
