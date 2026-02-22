import { useState } from "react";
import QuestionRow from "./QuestionRow";
import EditQuestionModal from "./EditQuestionModal";
import ConfirmDialog from "../../../../components/common/ConfirmDialog";
import AdminPagination from "../../../../components/common/admin/AdminPagination";

export default function QuestionsTable({
  questions,
  filters,
  setFilters,
  totalPages,
  onUpdate,
  onDelete,
  onToggleStatus,
  selectedQuestions,
  toggleSelection,
}) {
  const [editQuestion, setEditQuestion] = useState(null);
  const [deleteQuestion, setDeleteQuestion] = useState(null);

  return (
    <>
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[900px]">
            <thead className="bg-gray-50 text-gray-600 border-b border-gray-200">
              <tr>
                <th className="p-3 text-center">
                  <input
                    type="checkbox"
                    onChange={(e) => {
                      if (e.target.checked) {
                        questions.forEach(toggleSelection);
                      } else {
                        questions.forEach(toggleSelection);
                      }
                    }}
                  />
                </th>
                <th className="p-3 text-left font-semibold">Question</th>
                <th className="p-3 text-center font-semibold">Marks</th>
                <th className="p-3 text-center font-semibold">Credits</th>
                <th className="p-3 text-center font-semibold">Status</th>
                <th className="p-3 text-center font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody>
              {questions.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-gray-500">
                    No questions found for current filters.
                  </td>
                </tr>
              ) : (
                questions.map((q) => (
                  <QuestionRow
                    key={q._id}
                    question={q}
                    onEdit={setEditQuestion}
                    onRequestDelete={setDeleteQuestion}
                    onToggleStatus={onToggleStatus}
                    selected={selectedQuestions.some((s) => s._id === q._id)}
                    onSelect={() => toggleSelection(q)}
                  />
                ))
              )}
            </tbody>
          </table>
        </div>

        <AdminPagination
          page={filters.page}
          totalPages={totalPages}
          onPrev={() => setFilters({ ...filters, page: filters.page - 1 })}
          onNext={() => setFilters({ ...filters, page: filters.page + 1 })}
        />
      </div>

      <EditQuestionModal
        open={!!editQuestion}
        onClose={() => setEditQuestion(null)}
        question={editQuestion}
        onUpdate={onUpdate}
      />

      <ConfirmDialog
        isOpen={!!deleteQuestion}
        title="Delete Question"
        message="Are you sure you want to delete this question?"
        onClose={() => setDeleteQuestion(null)}
        onConfirm={() => onDelete(deleteQuestion._id)}
      />
    </>
  );
}
