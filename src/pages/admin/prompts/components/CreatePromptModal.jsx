import { useEffect, useState } from "react";

const initialForm = {
  code: "ANSWER_EVALUATION",
  exam: "",
  description: "",
  content: "",
};

export default function CreatePromptModal({ open, onClose, onCreate }) {
  const [form, setForm] = useState(initialForm);

  const handleClose = () => {
    setForm(initialForm);
    onClose();
  };

  useEffect(() => {
    if (!open) setForm(initialForm);
  }, [open]);

  if (!open) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onCreate({
      ...form,
      exam: form.exam || null,
    });
    handleClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl w-[600px]">
        <h3 className="text-lg font-semibold mb-4">
          Create New Prompt Version
        </h3>

        <form onSubmit={handleSubmit} className="space-y-3">
          <select
            value={form.code}
            onChange={(e) => setForm({ ...form, code: e.target.value })}
            className="w-full border p-2 rounded"
          >
            <option value="ANSWER_EVALUATION">ANSWER_EVALUATION</option>
            <option value="QUESTION_GENERATION">QUESTION_GENERATION</option>
          </select>

          <input
            type="text"
            placeholder="Exam (optional)"
            value={form.exam}
            onChange={(e) => setForm({ ...form, exam: e.target.value })}
            className="w-full border p-2 rounded"
          />

          <input
            type="text"
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full border p-2 rounded"
          />

          <textarea
            rows="8"
            placeholder="Prompt Content"
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            className="w-full border p-2 rounded"
          />

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={handleClose}
              className="bg-gray-200 px-4 py-2 rounded"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
