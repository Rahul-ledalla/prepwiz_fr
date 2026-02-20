import { useState, useEffect } from "react";
import {
  getPapers,
  updatePaper,
  deletePaper,
} from "../../../../api/papers.api";

export default function usePapers(examId) {
  const [papers, setPapers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchPapers = async () => {
    setLoading(true);
    try {
      const res = await getPapers(examId, { page, limit: 10 });
      setPapers(res.data.papers);
      setTotalPages(res.data.totalPages);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPapers();
  }, [page]);

  const editPaper = async (id, data) => {
    await updatePaper(id, data);
    fetchPapers();
  };

  const removePaper = async (id) => {
    await deletePaper(id);
    fetchPapers();
  };

  const refresh = () => {
    setPage(1);
    fetchPapers();
  };

  return {
    papers,
    loading,
    page,
    totalPages,
    setPage,
    fetchPapers,
    editPaper,
    removePaper,
    refresh,
  };
}
