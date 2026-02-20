import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import usePapers from "./hooks/usePapers";
import Spinner from "../../../components/common/Spinner";
import CreatePaperModal from "./components/papers/CreatePaperModal";
import PapersTable from "./components/papers/PapersTable";
import ConfirmDialog from "../../../components/common/ConfirmDialog";

export default function PapersPage() {
  const { examId } = useParams();
  const navigate = useNavigate();

  const { papers, loading, page, totalPages, setPage, refresh, removePaper } =
    usePapers(examId);

  const [showModal, setShowModal] = useState(false);
  const [editPaper, setEditPaper] = useState(null);
  const [confirmPaper, setConfirmPaper] = useState(null);

  return (
    <div>
      {/* 🔙 Back + Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <button
            onClick={() => navigate("/admin/exams")}
            className="text-blue-600 hover:text-blue-800 mb-2"
          >
            ← Back to Exams
          </button>

          <h2 className="text-2xl font-semibold">Papers</h2>

          <p className="text-sm text-gray-500">
            Manage papers and sections under this exam
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          + Create Paper
        </button>
      </div>

      {/* Table */}
      {loading ? (
        <Spinner />
      ) : (
        <PapersTable
          papers={papers}
          page={page}
          totalPages={totalPages}
          setPage={setPage}
          onEdit={setEditPaper}
          onDelete={setConfirmPaper}
          refresh={refresh}
        />
      )}

      {/* Modal */}
      <CreatePaperModal
        open={showModal}
        onClose={() => setShowModal(false)}
        examId={examId}
        refresh={refresh}
      />
      {/* Edit Modal */}
      {editPaper && (
        <CreatePaperModal
          open={!!editPaper}
          examId={examId}
          paper={editPaper}
          onClose={() => setEditPaper(null)}
          refresh={refresh}
        />
      )}

      {/* Confirm Delete */}
      {confirmPaper && (
        <ConfirmDialog
          isOpen={!!confirmPaper}
          title="Delete Paper"
          message="Are you sure you want to delete this paper?"
          onClose={() => setConfirmPaper(null)}
          onConfirm={async () => {
            await removePaper(confirmPaper._id);
            setConfirmPaper(null);
            refresh();
          }}
        />
      )}
    </div>
  );
}
