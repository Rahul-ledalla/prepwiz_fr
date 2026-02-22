import { useEffect, useState } from "react";
import useQuestions from "./hooks/useQuestions";
import Spinner from "../../../components/common/Spinner";
import QuestionsTable from "./components/QuestionsTable";
import CreateQuestionModal from "./components/CreateQuestionModal";
import { getExams } from "../../../api/exams.api";
import { getPapers } from "../../../api/papers.api";
import AdminSectionHeader from "../../../components/common/admin/AdminSectionHeader";
import AdminFiltersCard from "../../../components/common/admin/AdminFiltersCard";
import AdminSearchInput from "../../../components/common/admin/AdminSearchInput";
import MockCreationBar from "./components/MockCreationBar";

export default function QuestionsPage() {
  const {
    questions,
    loading,
    filters,
    selectedQuestions,
    clearSelection,
    toggleSelection,
    setFilters,
    totalPages,
    createNew,
    updateExisting,
    remove,
    toggleStatus,
  } = useQuestions();

  const [showModal, setShowModal] = useState(false);
  const [exams, setExams] = useState([]);
  const [papers, setPapers] = useState([]);

  useEffect(() => {
    const loadExams = async () => {
      const res = await getExams();
      setExams(res.data.exams || []);
    };
    loadExams();
  }, []);

  useEffect(() => {
    const loadPapers = async () => {
      if (!filters.exam) {
        setPapers([]);
        return;
      }
      const res = await getPapers(filters.exam);
      setPapers(res.data.papers || []);
    };
    loadPapers();
  }, [filters.exam]);

  return (
    <div className="space-y-5">
      <AdminSectionHeader
        title="Question Management"
        subtitle="Manage question content, metadata, and active status."
        actionLabel="+ Create Question"
        onAction={() => setShowModal(true)}
      />

      <AdminFiltersCard>
        <AdminSearchInput
          placeholder="Search questions..."
          value={filters.search}
          onChange={(e) =>
            setFilters({
              ...filters,
              search: e.target.value,
              page: 1,
            })
          }
        />

        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
            Exam
          </span>
          <select
            value={filters.exam}
            onChange={(e) =>
              setFilters({
                ...filters,
                exam: e.target.value,
                paper: "",
                page: 1,
              })
            }
            className="border border-gray-300 p-2 rounded-lg w-56 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Exams</option>
            {exams.map((exam) => (
              <option key={exam._id} value={exam._id}>
                {exam.name}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
            Paper
          </span>
          <select
            value={filters.paper}
            onChange={(e) =>
              setFilters({
                ...filters,
                paper: e.target.value,
                page: 1,
              })
            }
            className="border border-gray-300 p-2 rounded-lg w-56 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:text-gray-400"
            disabled={!filters.exam}
          >
            <option value="">All Papers</option>
            {papers.map((paper) => (
              <option key={paper._id} value={paper._id}>
                {paper.name}
              </option>
            ))}
          </select>
        </label>

        <button
          type="button"
          onClick={() =>
            setFilters({
              ...filters,
              search: "",
              exam: "",
              paper: "",
              section: "",
              page: 1,
            })
          }
          className="px-4 h-10 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
        >
          Reset Filters
        </button>
      </AdminFiltersCard>

      {loading ? (
        <Spinner />
      ) : (
        <QuestionsTable
          questions={questions}
          filters={filters}
          setFilters={setFilters}
          totalPages={totalPages}
          onUpdate={updateExisting}
          onDelete={remove}
          onToggleStatus={toggleStatus}
          selectedQuestions={selectedQuestions}
          toggleSelection={toggleSelection}
        />
      )}

      <CreateQuestionModal
        open={showModal}
        onClose={() => setShowModal(false)}
        onCreate={createNew}
      />

      <MockCreationBar
        selectedQuestions={selectedQuestions}
        clearSelection={clearSelection}
      />
    </div>
  );
}
