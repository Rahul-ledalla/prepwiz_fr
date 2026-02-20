import { useEffect, useState } from "react";

export default function EditPromptModal({ open, onClose, prompt, onUpdate }) {
  const [form, setForm] = useState({
    description: "",
    content: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (prompt) {
      setForm({
        description: prompt.description || "",
        content: prompt.content || "",
      });
    }
  }, [prompt]);

  if (!open) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await onUpdate(prompt._id, form);
      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl w-[700px] max-h-[90vh] overflow-y-auto">
        <h3 className="text-lg font-semibold mb-4">
          Edit Prompt (v{prompt.version})
        </h3>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full border p-2 rounded"
          />

          <textarea
            rows="10"
            placeholder="Prompt Content"
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            className="w-full border p-2 rounded font-mono text-sm"
          />

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-200 px-4 py-2 rounded"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              {loading ? "Updating..." : "Update"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
