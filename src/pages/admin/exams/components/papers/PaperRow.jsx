import { useState } from "react";
import SectionsTable from "../sections/SectionsTable";

export default function PaperRow({ paper, onEdit, onDelete, onToggle }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <tr className="border-t hover:bg-gray-50">
        <td className="p-3 font-medium">{paper.name}</td>
        <td className="p-3">{paper.code}</td>

        <td className="p-3 text-center space-x-3">
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-blue-600"
          >
            {expanded ? "Hide" : "View"}
          </button>

          <button onClick={() => onEdit(paper)} className="text-yellow-600">
            ✏
          </button>

          <button onClick={() => onDelete(paper)} className="text-red-600">
            🗑
          </button>
        </td>
      </tr>

      {expanded && (
        <tr>
          <td colSpan="3">
            <SectionsTable paperId={paper._id} />
          </td>
        </tr>
      )}
    </>
  );
}
