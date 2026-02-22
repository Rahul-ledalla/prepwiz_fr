import { useEffect, useState } from "react";
import useMocks from "./hooks/useMocks";
import { getExams } from "../../../api/exams.api";
import Spinner from "../../../components/common/Spinner";
import AdminPagination from "../../../components/common/admin/AdminPagination";

export default function AdminMocksPage() {
  const { mocks, loading, filters, setFilters, totalPages, deactivateMock } =
    useMocks();

  const [exams, setExams] = useState([]);

  useEffect(() => {
    const loadExams = async () => {
      const res = await getExams();
      setExams(res.data.exams || []);
    };
    loadExams();
  }, []);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Mock Management</h2>

      {/* Filters */}
      <div className="flex gap-4 items-end">
        <input
          placeholder="Search by title..."
          value={filters.search}
          onChange={(e) =>
            setFilters({ ...filters, search: e.target.value, page: 1 })
          }
          className="border p-2 rounded w-64"
        />

        <select
          value={filters.exam}
          onChange={(e) =>
            setFilters({ ...filters, exam: e.target.value, page: 1 })
          }
          className="border p-2 rounded w-48"
        >
          <option value="">All Exams</option>
          {exams.map((exam) => (
            <option key={exam._id} value={exam._id}>
              {exam.name}
            </option>
          ))}
        </select>

        <button
          onClick={() =>
            setFilters({ page: 1, limit: 10, exam: "", search: "" })
          }
          className="px-4 py-2 border rounded"
        >
          Reset
        </button>
      </div>

      {/* Table */}
      {loading ? (
        <Spinner />
      ) : (
        <div className="bg-white rounded-xl shadow border overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="p-3 text-left">Title</th>
                <th className="p-3 text-center">Exam</th>
                <th className="p-3 text-center">Duration</th>
                <th className="p-3 text-center">Questions</th>
                <th className="p-3 text-center">Created By</th>
                <th className="p-3 text-center">Type</th>
                <th className="p-3 text-center">Status</th>
                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {mocks.length === 0 ? (
                <tr>
                  <td colSpan={8} className="p-6 text-center text-gray-500">
                    No mocks found
                  </td>
                </tr>
              ) : (
                mocks.map((mock) => (
                  <tr key={mock._id} className="border-t hover:bg-gray-50">
                    <td className="p-3">{mock.title}</td>
                    <td className="p-3 text-center">{mock.exam?.name}</td>
                    <td className="p-3 text-center">
                      {mock.durationMinutes} min
                    </td>
                    <td className="p-3 text-center">{mock.questions.length}</td>
                    <td className="p-3 text-center">{mock.createdBy?.name}</td>
                    <td className="p-3 text-center">
                      {mock.isAdminMock ? "Admin" : "User"}
                    </td>
                    <td className="p-3 text-center">
                      {mock.isActive ? (
                        <span className="text-green-600">Active</span>
                      ) : (
                        <span className="text-red-600">Inactive</span>
                      )}
                    </td>
                    <td className="p-3 text-center">
                      {mock.isActive && (
                        <button
                          onClick={() =>
                            deactivateMock(mock._id, "Admin deactivated")
                          }
                          className="text-red-600 hover:underline"
                        >
                          Deactivate
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>

          <AdminPagination
            page={filters.page}
            totalPages={totalPages}
            onPrev={() => setFilters({ ...filters, page: filters.page - 1 })}
            onNext={() => setFilters({ ...filters, page: filters.page + 1 })}
          />
        </div>
      )}
    </div>
  );
}
