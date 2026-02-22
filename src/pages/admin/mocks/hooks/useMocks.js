import { useEffect, useState } from "react";
import api from "../../../../api/axios";

export default function useMocks() {
  const [mocks, setMocks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    page: 1,
    limit: 10,
    exam: "",
    search: "",
  });
  const [totalPages, setTotalPages] = useState(1);

  const fetchMocks = async () => {
    try {
      setLoading(true);

      const res = await api.get("/mocks", { params: filters });

      setMocks(res.data.mocks);
      setTotalPages(res.data.totalPages);
    } catch (err) {
      alert("Failed to fetch mocks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMocks();
  }, [filters]);

  const deactivateMock = async (id, reason) => {
    await api.patch(`/mocks/${id}/deactivate`, { reason });
    fetchMocks();
  };

  return {
    mocks,
    loading,
    filters,
    setFilters,
    totalPages,
    deactivateMock,
  };
}
