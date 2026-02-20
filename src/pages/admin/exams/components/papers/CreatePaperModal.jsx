import { useState, useEffect } from "react";
import { createPaper, updatePaper } from "../../../../../api/papers.api";

export default function CreatePaperModal({
  open,
  onClose,
  examId,
  paper,
  refresh,
}) {
  const [loading, setLoading] = useState(false);
  const isEdit = !!paper;

  const [form, setForm] = useState({
    name: "",
    code: "",
  });

  useEffect(() => {
    if (paper) {
      setForm({
        name: paper.name,
        code: paper.code,
      });
    } else {
      setForm({ name: "", code: "" });
    }
  }, [paper]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isEdit) {
        await updatePaper(paper._id, form);
      } else {
        await createPaper(examId, form);
      }
      console.log("Paper created/updated successfully");
      refresh();
      console.log("Closing modal");
      onClose();
      console.log("Modal closed");
    } catch (err) {
      // Error popup handled globally
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl w-96">
        <h3 className="text-lg font-semibold mb-4">
          {isEdit ? "Edit Paper" : "Create Paper"}
        </h3>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Paper Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full mb-3 p-2 border rounded"
            required
          />

          <input
            type="text"
            placeholder="Paper Code"
            value={form.code}
            onChange={(e) => setForm({ ...form, code: e.target.value })}
            className="w-full mb-4 p-2 border rounded"
            required
          />

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1 bg-gray-200 rounded"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-3 py-1 bg-blue-600 text-white rounded"
            >
              {isEdit ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
