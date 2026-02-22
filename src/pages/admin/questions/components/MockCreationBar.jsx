import { useState } from "react";
import api from "../../../../api/axios";
import CreateMockModal from "./CreateMockModal";

export default function MockCreationBar({ selectedQuestions, clearSelection }) {
  const [showModal, setShowModal] = useState(false);

  if (!selectedQuestions || selectedQuestions.length === 0) return null;

  const totalMarks = selectedQuestions.reduce(
    (sum, q) => sum + (q.marks || 0),
    0,
  );

  return (
    <div className="fixed bottom-0 left-64 right-0 bg-white border-t shadow-lg px-6 py-4 flex justify-between items-center z-40">
      <div className="font-medium">
        {selectedQuestions.length} Questions Selected | Total Marks:{" "}
        {totalMarks}
      </div>

      <div className="flex gap-3">
        <button
          onClick={clearSelection}
          className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300"
        >
          Clear
        </button>

        <button
          onClick={() => setShowModal(true)}
          className="px-6 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
        >
          Create Mock
        </button>
      </div>
      <CreateMockModal
        open={showModal}
        onClose={() => setShowModal(false)}
        selectedQuestions={selectedQuestions}
        clearSelection={clearSelection}
      />
    </div>
  );
}
