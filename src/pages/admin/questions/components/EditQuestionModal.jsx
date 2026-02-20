import { useEffect, useState } from "react";

const initialForm = {
  questionText: "",
  marks: 0,
  wordLimit: 0,
  creditsRequired: 0,
};

export default function EditQuestionModal({
  open,
  onClose,
  question,
  onUpdate,
}) {
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (open && question) setForm(question);
  }, [open, question]);

  useEffect(() => {
    if (!open) setForm(initialForm);
  }, [open]);

  if (!open) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onUpdate(question._id, form);
    handleClose();
  };

  const handleClose = () => {
    setForm(initialForm);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white p-6 rounded-2xl w-full max-w-3xl shadow-xl">
        <div className="mb-5 pb-4 border-b border-gray-200">
          <h3 className="text-xl font-semibold text-gray-900">Edit Question</h3>
          <p className="text-sm text-gray-500 mt-1">
            Update the question text and scoring details.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block">
            <span className="text-sm font-medium text-gray-700">Question Text</span>
            <textarea
              rows="5"
              value={form.questionText}
              onChange={(e) =>
                setForm({ ...form, questionText: e.target.value })
              }
              className="w-full border border-gray-300 p-2.5 rounded-lg mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </label>

          <div className="grid grid-cols-3 gap-3">
            <label className="flex flex-col gap-1 text-sm text-gray-700">
              Marks
              <input
                type="number"
                value={form.marks}
                onChange={(e) => setForm({ ...form, marks: e.target.value })}
                className="border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </label>

            <label className="flex flex-col gap-1 text-sm text-gray-700">
              Word Limit
              <input
                type="number"
                value={form.wordLimit}
                onChange={(e) =>
                  setForm({ ...form, wordLimit: e.target.value })
                }
                className="border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </label>

            <label className="flex flex-col gap-1 text-sm text-gray-700">
              Credits Required
              <input
                type="number"
                value={form.creditsRequired}
                onChange={(e) =>
                  setForm({ ...form, creditsRequired: e.target.value })
                }
                className="border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={handleClose}
              className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition"
            >
              Update
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
