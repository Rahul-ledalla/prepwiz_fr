import { useState } from "react";
import {
  updateExam,
  toggleExamStatus,
  deleteExam,
} from "../../../../../api/exams.api";
import ConfirmDialog from "../../../../../components/common/ConfirmDialog";

export default function ExamRow({ exam, refresh, onEdit, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(exam.name);
  const [description, setDescription] = useState(exam.description || "");
  const [confirm, setConfirm] = useState({
    open: false,
    action: null,
  });

  // const handleUpdate = async () => {
  //   await updateExam(exam._id, {
  //     name,
  //     description,
  //   });
  //   setIsEditing(false);
  //   refresh();
  // };

  const handleToggle = async () => {
    await toggleExamStatus(exam._id, !exam.isActive);
    refresh();
  };

  // const handleDelete = async () => {
  //   await deleteExam(exam._id);
  //   refresh();
  // };

  return (
    <>
      <tr className="border-t hover:bg-gray-50 cursor-pointer">
        {/* Name */}
        <td className="p-3">
          {isEditing ? (
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border p-1 rounded w-full"
            />
          ) : (
            exam.name
          )}
        </td>

        {/* Code (read-only always) */}
        <td className="p-3 text-gray-500 font-mono">{exam.code}</td>

        {/* Description */}
        <td className="p-3">
          {isEditing ? (
            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="border p-1 rounded w-full"
            />
          ) : (
            exam.description || "-"
          )}
        </td>

        {/* Status */}
        <td className="p-3 text-center">
          <span
            onClick={() =>
              setConfirm({
                open: true,
                action: handleToggle,
              })
            }
            className={`cursor-pointer px-3 py-1 rounded-full text-xs font-medium ${
              exam.isActive
                ? "bg-green-100 text-green-700"
                : "bg-yellow-100 text-yellow-700"
            }`}
          >
            {exam.isActive ? "Active" : "Inactive"}
          </span>
        </td>

        {/* Actions */}
        <td className="p-3 text-center space-x-2">
          {isEditing ? (
            <>
              <button
                onClick={handleUpdate}
                className="bg-blue-600 text-white px-3 py-1 rounded"
              >
                Save
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="bg-gray-300 px-3 py-1 rounded"
              >
                Cancel
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setIsEditing(true)}
                className="bg-indigo-500 text-white px-3 py-1 rounded"
              >
                Edit
              </button>

              <button
                onClick={() =>
                  setConfirm({
                    open: true,
                    action: handleDelete,
                  })
                }
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
            </>
          )}
        </td>
      </tr>

      <ConfirmDialog
        isOpen={confirm.open}
        title="Confirm Action"
        message="Are you sure?"
        onClose={() => setConfirm({ open: false })}
        onConfirm={async () => {
          await confirm.action();
          setConfirm({ open: false });
        }}
      />
    </>
  );
}
