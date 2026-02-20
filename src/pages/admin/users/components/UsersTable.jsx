import Spinner from "../../../../components/common/Spinner";
import UserRow from "./UsersRow";

export default function UsersTable(props) {
  const { users, loading } = props;

  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
        <Spinner />
      </div>
    );
  }

  if (!users.length) {
    return (
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 text-center text-gray-500">
        No users found
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm min-w-[1100px]">
          <thead className="bg-gray-50 text-gray-600 border-b border-gray-200">
            <tr>
              <th className="p-3 text-left font-semibold">Name</th>
              <th className="p-3 text-left font-semibold">Username</th>
              <th className="p-3 text-center font-semibold">Credits</th>
              <th className="p-3 text-center font-semibold">Transactions</th>
              <th className="p-3 text-center font-semibold">Exams</th>
              <th className="p-3 text-center font-semibold">PIB</th>
              <th className="p-3 text-center font-semibold">Answer</th>
              <th className="p-3 text-center font-semibold">Status</th>
              <th className="p-3 text-center font-semibold">Credit</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <UserRow
                key={user._id}
                user={user}
                creditInputs={props.creditInputs}
                setCreditInputs={props.setCreditInputs}
                handleCreditChange={props.handleCreditChange}
                handlePermissionToggle={props.handlePermissionToggle}
                handleToggleDisable={props.handleToggleDisable}
                openTransactions={props.openTransactions}
                setConfirmDialog={props.setConfirmDialog}
                setExamModalUser={props.setExamModalUser}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
