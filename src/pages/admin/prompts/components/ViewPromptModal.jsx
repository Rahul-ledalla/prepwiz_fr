import { useEffect } from "react";

export default function ViewPromptModal({ open, onClose, prompt }) {
  // Prevent background scroll when modal is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [open]);

  if (!open || !prompt) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white w-[800px] max-w-[95%] max-h-[90vh] overflow-y-auto rounded-2xl shadow-xl p-6">
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-bold">
              {prompt.code} - v{prompt.version}
            </h3>
            <p className="text-sm text-gray-500 mt-1">
              {prompt.exam || "All Exams"}
            </p>
          </div>

          <button
            onClick={onClose}
            className="text-gray-500 hover:text-black text-xl"
          >
            ✕
          </button>
        </div>

        {/* Status */}
        <div className="mb-4">
          {prompt.isActive ? (
            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium">
              Active Version
            </span>
          ) : (
            <span className="bg-gray-200 px-3 py-1 rounded-full text-xs font-medium">
              Inactive
            </span>
          )}
        </div>

        {/* Description */}
        {prompt.description && (
          <div className="mb-4">
            <h4 className="font-semibold mb-1">Description</h4>
            <p className="text-sm text-gray-700">{prompt.description}</p>
          </div>
        )}

        {/* Content */}
        <div>
          <h4 className="font-semibold mb-2">Prompt Content</h4>
          <pre className="bg-gray-100 p-4 rounded-lg text-sm whitespace-pre-wrap font-mono">
            {prompt.content}
          </pre>
        </div>

        {/* Footer */}
        <div className="flex justify-end mt-6">
          <button
            onClick={onClose}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
