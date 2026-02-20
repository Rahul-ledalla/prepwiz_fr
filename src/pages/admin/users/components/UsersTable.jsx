import Spinner from "../../../../components/common/Spinner";
import UserRow from "./UsersRow";

export default function UsersTable(props) {
  const { users, loading } = props;

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow p-6">
        <Spinner />
      </div>
    );
  }

  if (!users.length) {
    return (
      <div className="bg-white rounded-xl shadow p-6 text-center text-gray-500">
        No users found
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-gray-100 text-gray-600">
          <tr>
            <th className="p-3 text-left">Name</th>
            <th className="p-3 text-left">Username</th>
            <th className="p-3 text-center">Credits</th>
            <th className="p-3 text-center">Transactions</th>
            <th className="p-3 text-center">Exams</th>
            <th className="p-3 text-center">PIB</th>
            <th className="p-3 text-center">Answer</th>
            <th className="p-3 text-center">Status</th>
            <th className="p-3 text-center">Credit</th>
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
  );
}
