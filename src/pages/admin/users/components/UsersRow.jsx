import ToggleSwitch from "../../../../components/common/ToggleSwitch";

export default function UserRow({
  user,
  creditInputs,
  setCreditInputs,
  handleCreditChange,
  handlePermissionToggle,
  handleToggleDisable,
  openTransactions,
  setConfirmDialog,
  setExamModalUser,
}) {
  return (
    <tr className="border-t hover:bg-gray-50">
      <td className="p-3">{user.name}</td>
      <td className="p-3">{user.username}</td>

      <td className="p-3 text-center font-medium">{user.credits}</td>

      <td className="p-3 text-center">
        <button
          onClick={() => openTransactions(user)}
          className="text-blue-600 hover:text-blue-800 text-xl"
        >
          📜
        </button>
      </td>

      <td className="p-3 text-center">
        <button
          onClick={() => setExamModalUser(user)}
          className="px-3 py-1 rounded-md bg-indigo-50 text-indigo-700 hover:bg-indigo-100 text-xs font-medium"
        >
          Assign
        </button>
      </td>

      <td className="p-3 text-center">
        <ToggleSwitch
          checked={user.permissions?.canAccessPIB}
          onChange={() => handlePermissionToggle(user, "canAccessPIB")}
        />
      </td>

      <td className="p-3 text-center">
        <ToggleSwitch
          checked={user.permissions?.canAnswerWriting}
          onChange={() => handlePermissionToggle(user, "canAnswerWriting")}
        />
      </td>

      <td className="p-3 text-center">
        <span
          onClick={() =>
            setConfirmDialog({
              open: true,
              action: () => handleToggleDisable(user),
            })
          }
          className={`cursor-pointer px-3 py-1 rounded-full text-xs font-medium ${
            user.softDisabled
              ? "bg-red-100 text-red-600"
              : "bg-green-100 text-green-700"
          }`}
        >
          {user.softDisabled ? "Disabled" : "Active"}
        </span>
      </td>

      <td className="p-3">
        <div className="flex gap-2 justify-center">
          <input
            type="number"
            value={creditInputs[user._id] || ""}
            onChange={(e) =>
              setCreditInputs((prev) => ({
                ...prev,
                [user._id]: e.target.value,
              }))
            }
            className="border p-1 w-20 rounded"
          />

          <button
            onClick={() => handleCreditChange(user._id)}
            className="bg-blue-500 text-white px-2 rounded"
          >
            Apply
          </button>
        </div>
      </td>
    </tr>
  );
}
