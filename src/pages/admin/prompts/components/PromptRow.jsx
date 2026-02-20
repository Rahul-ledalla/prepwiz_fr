import { useState } from "react";
import ViewPromptModal from "./ViewPromptModal";
import EditPromptModal from "./EditPromptModal";

export default function PromptRow({ prompt, onActivate, onDelete, onUpdate }) {
  const [viewOpen, setViewOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);

  return (
    <>
      <tr className="border-t hover:bg-gray-50">
        <td className="p-2 font-medium">v{prompt.version}</td>

        <td className="p-2">{prompt.exam || "-"}</td>

        <td className="p-2 text-center">
          {prompt.isActive ? (
            <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs">
              Active
            </span>
          ) : (
            <span className="bg-gray-200 px-2 py-1 rounded text-xs">
              Inactive
            </span>
          )}
        </td>

        <td className="p-2 text-center space-x-3">
          <button onClick={() => setViewOpen(true)} className="text-blue-600">
            View
          </button>

          <button onClick={() => setEditOpen(true)} className="text-indigo-600">
            Edit
          </button>

          {!prompt.isActive && (
            <button
              onClick={() => onActivate(prompt._id)}
              className="text-green-600"
            >
              Activate
            </button>
          )}

          <button onClick={() => onDelete(prompt._id)} className="text-red-600">
            Delete
          </button>
        </td>
      </tr>

      <ViewPromptModal
        open={viewOpen}
        onClose={() => setViewOpen(false)}
        prompt={prompt}
      />

      <EditPromptModal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        prompt={prompt}
        onUpdate={onUpdate}
      />
    </>
  );
}
