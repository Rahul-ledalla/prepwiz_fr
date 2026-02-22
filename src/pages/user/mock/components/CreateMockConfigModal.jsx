import { useEffect, useState } from "react";

export default function CreateMockConfigModal({
  open,
  onClose,
  onConfirm,
  defaultTitle = "Custom Mock",
  defaultDescription = "",
  defaultDuration = 60,
  loading = false,
}) {
  const [title, setTitle] = useState(defaultTitle);
  const [description, setDescription] = useState(defaultDescription);
  const [durationMinutes, setDurationMinutes] = useState(defaultDuration);

  useEffect(() => {
    if (!open) return;
    setTitle(defaultTitle);
    setDescription(defaultDescription);
    setDurationMinutes(defaultDuration);
  }, [open, defaultTitle, defaultDescription, defaultDuration]);

  if (!open) return null;

  const handleSubmit = () => {
    const normalizedTitle = title.trim();
    const parsedDuration = Number(durationMinutes);

    if (!normalizedTitle) {
      alert("Title is required.");
      return;
    }

    if (!Number.isFinite(parsedDuration) || parsedDuration < 1) {
      alert("Duration must be at least 1 minute.");
      return;
    }

    onConfirm({
      title: normalizedTitle,
      description: description.trim(),
      durationMinutes: parsedDuration,
    });
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-md">
        <h3 className="text-lg font-semibold mb-4">Mock Details</h3>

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
          value={durationMinutes}
          min={1}
          onChange={(e) => setDurationMinutes(e.target.value)}
          className="w-full border p-2 rounded mb-3"
        />

        <textarea
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full border p-2 rounded mb-4"
        />

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            disabled={loading}
            className="px-4 py-2 border rounded"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            {loading ? "Creating..." : "Create Mock"}
          </button>
        </div>
      </div>
    </div>
  );
}
