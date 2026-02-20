import { useState } from "react";
import Spinner from "../../../components/common/Spinner";
import ExamsTable from "./components/exams/ExamsTable";
import CreateExamModal from "./components/exams/CreateExamModal";
import ConfirmDialog from "../../../components/common/ConfirmDialog";
import useExams from "./hooks/useExams";

export default function ExamsPage() {
  const {
    exams,
    loading,
    page,
    totalPages,
    search,
    setPage,
    setSearch,
    fetchExams,
    removeExam,
  } = useExams();

  const [showModal, setShowModal] = useState(false);
  const [editExam, setEditExam] = useState(null);
  const [confirmExam, setConfirmExam] = useState(null);
  const isModalOpen = showModal || !!editExam;

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">Exam Management</h2>

        <button
          onClick={() => {
            setEditExam(null);
            setShowModal(true);
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          + Create Exam
        </button>
      </div>

      {/* Search */}
      <div className="mb-4">
        <input
          placeholder="Search exams..."
          className="border p-2 rounded w-72"
          value={search}
          onChange={(e) => {
            setPage(1);
            setSearch(e.target.value);
          }}
        />
      </div>

      {loading ? (
        <Spinner />
      ) : (
        <ExamsTable
          exams={exams}
          page={page}
          totalPages={totalPages}
          setPage={setPage}
          onEdit={(exam) => {
            setShowModal(false);
            setEditExam(exam);
          }}
          onDelete={setConfirmExam}
        />
      )}

      <CreateExamModal
        open={isModalOpen}
        exam={editExam}
        onClose={() => {
          setShowModal(false);
          setEditExam(null);
        }}
        refresh={fetchExams}
      />

      {/* Delete */}
      {confirmExam && (
        <ConfirmDialog
          isOpen={!!confirmExam}
          title="Delete Exam"
          message="Deleting this exam will also delete its papers and sections."
          onClose={() => setConfirmExam(null)}
          onConfirm={async () => {
            await removeExam(confirmExam._id);
            setConfirmExam(null);
          }}
        />
      )}
    </div>
  );
}
