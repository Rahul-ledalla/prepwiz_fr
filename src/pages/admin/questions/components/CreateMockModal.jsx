import { useState } from "react";
import api from "../../../../api/axios";

export default function CreateMockModal({
  open,
  onClose,
  selectedQuestions,
  clearSelection,
}) {
  const [title, setTitle] = useState("");
  const [duration, setDuration] = useState(60);
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const getEntityId = (value) => {
    if (!value) return null;
    if (typeof value === "string") return value;
    return value._id || null;
  };

  const handleCreate = async () => {
    try {
      const examIds = [
        ...new Set(selectedQuestions.map((q) => getEntityId(q.exam)).filter(Boolean)),
      ];
      const questionIds = selectedQuestions
        .map((q) => getEntityId(q))
        .filter(Boolean);
      const parsedDuration = Number(duration);
      const normalizedTitle = title.trim();
      const normalizedDescription = description.trim();

      if (examIds.length !== 1) {
        alert("All selected questions must belong to same exam.");
        return;
      }

      if (!normalizedTitle) {
        alert("Title is required.");
        return;
      }

      if (!Number.isFinite(parsedDuration) || parsedDuration < 1) {
        alert("Duration must be at least 1 minute.");
        return;
      }

      if (!questionIds.length) {
        alert("Please select at least one valid question.");
        return;
      }

      setLoading(true);

      await api.post("/mocks", {
        exam: examIds[0],
        title: normalizedTitle,
        description: normalizedDescription,
        durationMinutes: parsedDuration,
        questions: questionIds,
      });

      clearSelection();
      onClose();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create mock");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-96">
        <h2 className="text-lg font-semibold mb-4">Create Mock</h2>

        <input
          type="text"
          placeholder="Mock Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border p-2 rounded mb-3"
        />

        <input
          type="number"
          placeholder="Duration (minutes)"
          value={duration}
          onChange={(e) => setDuration(Number(e.target.value))}
          className="w-full border p-2 rounded mb-3"
        />

        <textarea
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full border p-2 rounded mb-4"
        />

        <div className="flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 bg-gray-200 rounded">
            Cancel
          </button>

          <button
            onClick={handleCreate}
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            {loading ? "Creating..." : "Create"}
          </button>
        </div>
      </div>
    </div>
  );
}
