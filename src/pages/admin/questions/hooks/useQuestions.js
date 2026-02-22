import { useEffect, useState } from "react";
import {
  getQuestions,
  createQuestion,
  updateQuestion,
  deleteQuestion,
} from "../../../../api/questions.api";
import { useDebouncedValue } from "../../../../hooks/useRateLimitedValue";

export default function useQuestions() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedQuestions, setSelectedQuestions] = useState(() => {
    const stored = localStorage.getItem("admin_mock_selection");
    return stored ? JSON.parse(stored) : [];
  });

  const [filters, setFilters] = useState({
    exam: "",
    paper: "",
    section: "",
    search: "",
    page: 1,
    limit: 10,
  });
  const debouncedSearch = useDebouncedValue(filters.search, 400);

  const [totalPages, setTotalPages] = useState(1);

  const fetchQuestions = async () => {
    setLoading(true);
    try {
      const searchValue = (
        debouncedSearch ??
        filters.questionText ??
        ""
      ).trim();
      const queryParams = {
        ...filters,
        search: searchValue,
      };
      const res = await getQuestions(queryParams);
      setQuestions(res.data.questions);
      setTotalPages(res.data.totalPages);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuestions();
  }, [
    filters.exam,
    filters.paper,
    filters.section,
    filters.page,
    filters.limit,
    debouncedSearch,
  ]);

  const createNew = async (data) => {
    await createQuestion(data);
    fetchQuestions();
  };

  const updateExisting = async (id, data) => {
    await updateQuestion(id, data);
    fetchQuestions();
  };

  const remove = async (id) => {
    await deleteQuestion(id);
    fetchQuestions();
  };

  const toggleStatus = async (id, isActive) => {
    await updateQuestion(id, { isActive });
    fetchQuestions();
  };

  useEffect(() => {
    localStorage.setItem(
      "admin_mock_selection",
      JSON.stringify(selectedQuestions),
    );
  }, [selectedQuestions]);

  const toggleSelection = (question) => {
    setSelectedQuestions((prev) => {
      const exists = prev.find((q) => q._id === question._id);

      if (exists) {
        return prev.filter((q) => q._id !== question._id);
      }

      return [...prev, question];
    });
  };

  const clearSelection = () => {
    setSelectedQuestions([]);
    localStorage.removeItem("admin_mock_selection");
  };

  return {
    questions,
    selectedQuestions,
    setSelectedQuestions,
    toggleSelection,
    loading,
    filters,
    setFilters,
    totalPages,
    createNew,
    updateExisting,
    remove,
    toggleStatus,
    clearSelection,
  };
}
