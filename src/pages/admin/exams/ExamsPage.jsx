import { useState } from "react";
import Spinner from "../../../components/common/Spinner";
import ExamsTable from "./components/exams/ExamsTable";
import CreateExamModal from "./components/exams/CreateExamModal";
import ConfirmDialog from "../../../components/common/ConfirmDialog";
import useExams from "./hooks/useExams";
import AdminSectionHeader from "../../../components/common/admin/AdminSectionHeader";
import AdminFiltersCard from "../../../components/common/admin/AdminFiltersCard";
import AdminSearchInput from "../../../components/common/admin/AdminSearchInput";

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
    <div className="space-y-5">
      <AdminSectionHeader
        title="Exam Management"
        subtitle="Create, edit, and manage exam-level configurations."
        actionLabel="+ Create Exam"
        onAction={() => {
          setEditExam(null);
          setShowModal(true);
        }}
      />

      <AdminFiltersCard>
        <AdminSearchInput
          placeholder="Search exams..."
          value={search}
          onChange={(e) => {
            setPage(1);
            setSearch(e.target.value);
          }}
        />
      </AdminFiltersCard>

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
