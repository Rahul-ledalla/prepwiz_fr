import { useEffect, useState } from "react";
import { getExams, updateExam, deleteExam } from "../../../../api/exams.api";
import { useDebouncedValue } from "../../../../hooks/useRateLimitedValue";

export default function useExams() {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebouncedValue(search, 400);

  const fetchExams = async () => {
    setLoading(true);
    try {
      const res = await getExams({
        page,
        limit: 10,
        search: debouncedSearch,
      });

      setExams(res.data.exams);
      setTotalPages(res.data.totalPages);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExams();
  }, [page, debouncedSearch]);

  const editExam = async (id, data) => {
    await updateExam(id, data);
    await fetchExams();
  };

  const removeExam = async (id) => {
    await deleteExam(id);
    await fetchExams();
  };

  return {
    exams,
    loading,
    page,
    totalPages,
    search,
    setPage,
    setSearch,
    fetchExams,
    editExam,
    removeExam,
  };
}
