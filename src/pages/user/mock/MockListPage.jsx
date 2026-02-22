import { useEffect, useState } from "react";
import api from "../../../api/axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../auth/AuthContext";
import ConfirmDialog from "../../../components/common/ConfirmDialog";
import AdminPagination from "../../../components/common/admin/AdminPagination";

export default function MockListPage({ examId }) {
  const [mocks, setMocks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [totalPages, setTotalPages] = useState(1);
  const [deletingId, setDeletingId] = useState(null);
  const [confirmDeleteMock, setConfirmDeleteMock] = useState(null);
  const [filters, setFilters] = useState({
    page: 1,
    limit: 10,
    search: "",
    type: "all",
  });
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    let cancelled = false;
    const params = {
      page: filters.page,
      limit: filters.limit,
      search: filters.search,
      type: filters.type,
    };

    if (examId && examId !== "undefined") {
      params.exam = examId;
    }

    setLoading(true);

    api
      .get("/mocks", { params })
      .then((res) => {
        if (!cancelled) {
          setMocks(res.data.mocks || []);
          setTotalPages(res.data.totalPages || 1);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setMocks([]);
          setTotalPages(1);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [examId, filters.page, filters.limit, filters.search, filters.type]);

  const startMock = async (mockId) => {
    const res = await api.post("/sessions/start", { mockId });
    navigate(`/dashboard/mock/attempt/${res.data.session._id}`);
  };

  const deleteMock = async (mockId) => {
    try {
      setDeletingId(mockId);
      await api.patch(`/mocks/${mockId}/delete`);

      if (mocks.length === 1 && filters.page > 1) {
        setFilters((prev) => ({ ...prev, page: prev.page - 1 }));
      } else {
        const params = {
          page: filters.page,
          limit: filters.limit,
          search: filters.search,
          type: filters.type,
        };
        if (examId && examId !== "undefined") {
          params.exam = examId;
        }

        const res = await api.get("/mocks", { params });
        setMocks(res.data.mocks || []);
        setTotalPages(res.data.totalPages || 1);
      }
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete mock");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between gap-4">
        <h2 className="text-2xl font-semibold">Mocks</h2>
        <input
          placeholder="Search by title..."
          value={filters.search}
          onChange={(e) =>
            setFilters((prev) => ({
              ...prev,
              search: e.target.value,
              page: 1,
            }))
          }
          className="border border-gray-300 rounded px-3 py-2 w-64"
        />
        <select
          value={filters.type}
          onChange={(e) =>
            setFilters((prev) => ({
              ...prev,
              type: e.target.value,
              page: 1,
            }))
          }
          className="border border-gray-300 rounded px-3 py-2"
        >
          <option value="all">All Mocks</option>
          <option value="admin">Admin Created</option>
          <option value="mine">Created By Me</option>
        </select>
      </div>

      <div className="grid gap-4">
        {loading ? <p className="text-sm text-gray-500">Loading...</p> : null}

        {!loading &&
          mocks.map((mock) => (
          <div
            key={mock._id}
            className="bg-white p-4 rounded shadow flex justify-between items-center"
          >
            <div>
              <h3 className="font-medium">{mock.title}</h3>
              <p className="text-sm text-gray-500">
                {mock.questions.length} Questions • {mock.durationMinutes} min
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => startMock(mock._id)}
                className="bg-blue-600 text-white px-4 py-2 rounded"
              >
                Start
              </button>

              {!mock.isAdminMock &&
              mock.createdBy &&
              String(mock.createdBy._id || mock.createdBy) === String(user?.id) ? (
                <button
                  onClick={() => setConfirmDeleteMock(mock)}
                  disabled={deletingId === mock._id}
                  className="bg-red-600 text-white px-4 py-2 rounded disabled:bg-gray-400"
                >
                  {deletingId === mock._id ? "Deleting..." : "Delete"}
                </button>
              ) : null}
            </div>
          </div>
        ))}

        {!loading && mocks.length === 0 ? (
          <p className="text-sm text-gray-500">No mocks found for this filter.</p>
        ) : null}
      </div>

      <div className="mt-4">
        <AdminPagination
          page={filters.page}
          totalPages={totalPages}
          onPrev={() =>
            setFilters((prev) => ({ ...prev, page: Math.max(prev.page - 1, 1) }))
          }
          onNext={() =>
            setFilters((prev) => ({
              ...prev,
              page: Math.min(prev.page + 1, totalPages),
            }))
          }
        />
      </div>

      <ConfirmDialog
        isOpen={!!confirmDeleteMock}
        title="Delete Mock"
        message={
          confirmDeleteMock
            ? `Delete "${confirmDeleteMock.title}"? This action cannot be undone.`
            : ""
        }
        onClose={() => setConfirmDeleteMock(null)}
        onConfirm={() => {
          if (confirmDeleteMock?._id) {
            deleteMock(confirmDeleteMock._id);
          }
        }}
      />
    </div>
  );
}
