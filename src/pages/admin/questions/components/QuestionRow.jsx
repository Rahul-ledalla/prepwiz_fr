export default function QuestionRow({
  question,
  onEdit,
  onRequestDelete,
  onToggleStatus,
  selected,
  onSelect,
}) {
  return (
    <tr className="border-t border-gray-100 hover:bg-gray-50/70 transition">
      <td className="p-3 text-center">
        <input type="checkbox" checked={selected} onChange={onSelect} />
      </td>
      <td className="p-3 max-w-md">
        <div className="font-medium line-clamp-2">{question.questionText}</div>
        <div className="text-xs text-gray-500 mt-1">
          {question.exam?.name} → {question.paper?.name} →{" "}
          {question.section?.name || "-"}
        </div>
      </td>

      <td className="p-3 text-center font-medium text-gray-700">
        {question.marks}
      </td>
      <td className="p-3 text-center font-medium text-gray-700">
        {question.creditsRequired}
      </td>

      <td className="p-3 text-center">
        <button
          type="button"
          onClick={() => onToggleStatus(question._id, !question.isActive)}
          className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
            question.isActive
              ? "bg-green-100 text-green-700 hover:bg-green-200"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          {question.isActive ? "Active" : "Inactive"}
        </button>
      </td>

      <td className="p-3 text-center">
        <div className="inline-flex gap-2">
          <button
            onClick={() => onEdit(question)}
            className="px-3 py-1.5 text-xs font-medium rounded-md bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition"
          >
            Edit
          </button>

          <button
            onClick={() => onRequestDelete(question)}
            className="px-3 py-1.5 text-xs font-medium rounded-md bg-red-50 text-red-700 hover:bg-red-100 transition"
          >
            Delete
          </button>
        </div>
      </td>
    </tr>
  );
}
