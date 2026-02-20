import { useEffect, useState } from "react";
import Modal from "../../../../../components/common/Modal";
import { createExam, updateExam } from "../../../../../api/exams.api";

export default function CreateExamModal({ open, onClose, refresh, exam = null }) {
  const [form, setForm] = useState({
    name: "",
    code: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);

  const isEditMode = !!exam;

  useEffect(() => {
    if (!open) return;

    if (isEditMode) {
      setForm({
        name: exam.name || "",
        code: exam.code || "",
        description: exam.description || "",
      });
      return;
    }

    setForm({ name: "", code: "", description: "" });
  }, [open, isEditMode, exam]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.code) {
      return alert("Name and Code are required");
    }

    try {
      setLoading(true);
      if (isEditMode) {
        await updateExam(exam._id, form);
      } else {
        await createExam(form);
      }
      setForm({ name: "", code: "", description: "" });
      refresh();
      onClose();
    } catch {
      alert(`Failed to ${isEditMode ? "update" : "create"} exam`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={open}
      onClose={onClose}
      title={isEditMode ? "Edit Exam" : "Create New Exam"}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="name"
          placeholder="Exam Name"
          value={form.name}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />

        <input
          name="code"
          placeholder="Exam Code (e.g., UPSC_CSE)"
          value={form.code}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />

        <textarea
          name="description"
          placeholder="Description (optional)"
          value={form.description}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-gray-300 rounded"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            {loading
              ? `${isEditMode ? "Updating" : "Creating"}...`
              : isEditMode
              ? "Update"
              : "Create"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
